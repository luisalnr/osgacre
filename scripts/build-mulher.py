"""
Gera `src/lib/mulher.json`, os dados da aba "Panorama e Ranking" do painel.

    uv run --with pandas --with openpyxl --with pyarrow --with pyshp \
        --with "shapely>=2.1" python scripts/build-mulher.py [pasta-dos-dados]

Lê a pasta `dados_panorama_e_ranking` (por padrão, ao lado do repositório), que
reúne as bases dos capítulos 2 e 6 do Relatório OSG 2026. Não edite o JSON à mão.

O script refaz o IQVM-AC a partir dos 19 indicadores brutos, com a padronização
e os pesos do Quadro 2 do relatório, e para com erro se algum município divergir
da planilha oficial. É a garantia de que pesos e notas da tela são do mesmo índice.

Os componentes (numerador, denominador e afins) saem das bases de origem, e cada
indicador é refeito com eles e comparado ao valor do ranking antes de gravar.
"""

import csv
import itertools
import json
import math
import sys
from pathlib import Path

import pandas as pd
import shapefile
import shapely
from shapely.geometry import shape
from shapely.ops import polylabel

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ.parent / "dados_panorama_e_ranking"
PANORAMA, RANKING = ORIGEM / "1_panorama", ORIGEM / "2_ranking"
ANO = "2025"

# Os nomes das colunas de pilar na planilha trazem percentuais de versões antigas
# do índice; os pesos em vigor são os daqui.
PILARES = [
    ("trabalho", 25, "Pilar_Trabalho_Renda_25pct"),
    ("saude", 25, "Pilar_Saude_Reprodutiva_20pct"),
    ("seguranca", 25, "Pilar_Seguranca_Protecao_20pct"),
    ("equidade", 15, "Pilar_Equidade_Cidadania_10pct"),
    ("desenvolvimento", 10, "Pilar_IFDM_Desenvolvimento_25pct"),
]
# chave, pilar, coluna, peso relativo dentro do pilar, sentido (+1 favorável)
INDICADORES = [
    ("remuneracao", "trabalho", "Remuneracao_Media_Fem_RS", 1, 1),
    ("razaoGenero", "trabalho", "Razao_Salarial_Genero_Pct", 1, 1),
    ("coberturaFormal", "trabalho", "Taxa_Cobertura_Formal_Pct", 1, 1),
    ("superior", "trabalho", "Prop_Ensino_Superior_Fem_Pct", 1, 1),
    ("creche", "trabalho", "Cobertura_Creches_2025_Pct", 1, 1),
    ("mortalidade", "saude", "Taxa_Mortalidade_Geral_por_mil", 1, -1),
    ("citopatologico", "saude", "Cobertura_Citopatologia_SISCAN_Pct", 1, 1),
    ("mamografia", "saude", "Cobertura_Mamografia_SISCAN_Pct", 1, 1),
    ("hpv", "saude", "Cobertura_Vacinal_HPV_Pct", 1, 1),
    ("gravidez", "saude", "Prop_Gravidez_Adolescencia_Pct", 1, -1),
    ("feminicidio", "seguranca", "Taxa_Feminicidio_Tentativa_2025_por_100mil", 6.3, -1),
    ("parceiro", "seguranca", "Taxa_Violencia_Parceiro_Intimo_por_mil", 5.3, -1),
    ("mariaPenha", "seguranca", "Taxa_Ocorrencias_Maria_da_Penha_2025_por_mil", 4.3, -1),
    ("fisica", "seguranca", "Taxa_Violencia_Fisica_por_mil", 3.8, -1),
    ("sexual", "seguranca", "Taxa_Violencia_Sexual_por_mil", 3.8, -1),
    ("redeApoio", "equidade", "Indice_Rede_Apoio_IRAM", 7.25, 1),
    ("razaoRacial", "equidade", "Razao_Salarial_Nao_Branca_Branca_Pct", 3.75, 1),
    ("vereadoras", "equidade", "Taxa_Representatividade_Feminina_Camara_Pct", 3.5, 1),
    ("ifdm", "desenvolvimento", "IFDM_Geral", 1, 1),
]
# Tabela 5.41a do RASEAM (p. 473): o PDF grafa "Mato grosso", e a extração para CSV
# perdeu a linha. Valores conferidos no PDF; com eles a soma fecha com o total do Brasil.
MATO_GROSSO_541A = {"casos": 44, "taxa": 2.3}

REGIONAIS = {
    "Baixo Acre": ["Rio Branco", "Acrelândia", "Bujari", "Capixaba", "Plácido de Castro",
                   "Porto Acre", "Senador Guiomard"],
    "Alto Acre": ["Assis Brasil", "Brasiléia", "Epitaciolândia", "Xapuri"],
    "Purus": ["Sena Madureira", "Manoel Urbano", "Santa Rosa do Purus"],
    "Tarauacá/Envira": ["Tarauacá", "Feijó", "Jordão"],
    "Juruá": ["Cruzeiro do Sul", "Mâncio Lima", "Rodrigues Alves", "Marechal Thaumaturgo",
              "Porto Walter"],
}


def num(s):
    """Número em notação brasileira; símbolos de ausência viram None, nunca zero."""
    s = str(s).strip()
    return None if s in ("-", "...", "..", "X", "") else float(s.replace(".", "").replace(",", "."))


def ler_csv(caminho, pular=0):
    with caminho.open(encoding="utf-8-sig", newline="") as f:
        for _ in range(pular):
            next(f)
        return list(csv.DictReader(f, delimiter=";"))


def sidra(tabela, grupos):
    v = {(r["Grupo de idade"], r["Sexo"]): num(r["Valor"])
         for r in ler_csv(PANORAMA / f"educacao/tabela_{tabela}_acre.csv")
         if r["Ano"] == ANO and not r["Variável"].startswith("Coeficiente")}
    return [{"grupo": g, "mulheres": v[g, "Mulheres"], "homens": v[g, "Homens"]} for g in grupos]


def panorama():
    # Pirâmide etária (tabela 6706), em mil pessoas
    t = pd.read_excel(PANORAMA / "demografia_domicilios/Tabela 6706.xlsx", header=None)
    piramide = []
    for g, h, m in t.iloc[:, :3].itertuples(index=False):
        if isinstance(g, str) and "ano" in g and pd.notna(m):
            piramide.append({"grupo": g, "mulheres": int(m), "homens": int(h)})
    assert len(piramide) == 17, piramide

    # Responsável pelo domicílio (tabela 6788), em mil domicílios
    t = pd.read_excel(PANORAMA / "demografia_domicilios/Tabela 6788.xlsx", header=None)
    i = next(k for k in t.index if "Homens" in list(t.loc[k]))
    anos, sexos = t.loc[i - 1].ffill(), t.loc[i]
    dados = next(t.loc[k] for k in t.index[i + 1:] if pd.notna(t.loc[k].iloc[-1]))
    serie = {}
    for c in t.columns:
        if sexos[c] in ("Homens", "Mulheres") and int(anos[c]) >= 2020:
            serie.setdefault(int(anos[c]), {})[sexos[c].lower()] = int(dados[c])
    domicilios = [{"ano": a, **v} for a, v in sorted(serie.items())]
    assert len(domicilios) == 6, domicilios

    renda = json.loads((PANORAMA / "renda_domicilios/resultados_renda.json").read_text("utf-8"))
    chave = {"Mulheres": "mulheres", "Mulheres negras": "negras",
             "Mulheres não negras": "naoNegras", "Homens": "homens"}
    pos = json.loads((PANORAMA / "educacao/resultados_pos_graduacao_agrupada.json").read_text("utf-8"))
    niveis = {r["categoria"].lower(): r["percentual"] for r in pos["resultados"]}

    oc = pd.read_excel(PANORAMA / "trabalho_formal/ocupacoes_mulheres_frequencia_renda.xlsx")
    oc = oc.sort_values("n_vinculos", ascending=False)
    sexo = pd.read_excel(PANORAMA / "trabalho_formal/resumo_renda_media_por_sexo.xlsx").set_index("sexo_label")
    guetos = pd.read_excel(PANORAMA / "trabalho_formal/segregacao_ocupacional_duncan.xlsx",
                           sheet_name="guetos_ocupacionais").set_index("cbo_2002")

    # O total de vínculos sai do corte por escolaridade: o corte por ocupação deixa
    # de fora os poucos registros sem CBO informada.
    total = pd.read_excel(PANORAMA / "trabalho_formal/segregacao_ocupacional_duncan.xlsx",
                          sheet_name="duncan_escolaridade")
    assert total["n_mulheres"].sum() == oc["n_vinculos"].sum()

    uf = ler_csv(PANORAMA / "violencia/tabela_5.37a.csv", pular=1)
    feminicidio = [{"uf": r["Unidade da Federação"], "taxa": num(r["valor_3"]), "casos": int(num(r["valor_1"]))}
                   for r in uf]
    assert len(feminicidio) == 28
    brasil = next(f for f in feminicidio if f["uf"] == "Brasil")
    chaves = {"5.37a": "feminicidio", "5.39a": "tentativa", "5.44a": "estupro", "5.45a": "vulneravel",
              "5.42a": "tentativaHomicidio", "5.41a": "homicidio", "5.70a": "ligue180"}
    resumo = {r["tabela"]: r for r in ler_csv(PANORAMA / "violencia/resumo_2025.csv")}
    ufs = ler_csv(PANORAMA / "violencia/tabela_5.41a.csv", pular=1)
    if not any(r["Unidade da Federação"].lower() == "mato grosso" for r in ufs):
        soma = sum(num(r["valor_1"]) for r in ufs[1:]) + MATO_GROSSO_541A["casos"]
        assert soma == num(ufs[0]["valor_1"]), soma
        r = resumo["5.41a"]
        acima = MATO_GROSSO_541A["taxa"] > num(r["taxa_acre_100mil"])
        r["posicao_acre"] = int(r["posicao_acre"]) + acima
        r["total_ufs"] = int(r["total_ufs"]) + 1
    return {
        "populacao": {s: sum(f[s] for f in piramide) for s in ("mulheres", "homens")},
        "domicilios": domicilios,
        "renda": [{"grupo": chave[r["grupo"]], "pct": round(r["percentual"], 3)} for r in renda["resultados"]],
        "piramide": piramide,
        "analfabetismo": sidra(7113, [f"{i} anos ou mais" for i in (15, 18, 25, 40, 60)]),
        "anosEstudo": sidra(7126, ["15 a 17 anos", "18 a 24 anos", "25 a 39 anos", "40 a 59 anos",
                                   "60 anos ou mais"]),
        "escolarizacao": sidra(7138, ["0 a 3 anos", "4 a 5 anos", "6 a 14 anos", "15 a 17 anos",
                                      "18 a 24 anos"]),
        "escolaridade": [{"nivel": k, "pct": round(niveis[n], 3)} for k, n in (
            ("semFundamental", "sem fundamental completo"), ("fundamental", "fundamental completo"),
            ("medio", "médio completo"), ("superior", "superior completo"),
            ("pos", "pós-graduação completa"))],
        "trabalho": {
            "vinculosMulheres": int(oc["n_vinculos"].sum()),
            "vinculosTotal": int(total["n_vinculos"].sum()),
            "rendaMulheres": round(sexo.loc["Mulheres", "media_reais"], 2),
            "rendaHomens": round(sexo.loc["Homens", "media_reais"], 2),
            "ocupacoes": [{"cbo": str(r.cbo_2002), "vinculos": int(r.n_vinculos),
                           "renda": round(r.media_reais, 2),
                           "mulheresPct": float(guetos.loc[r.cbo_2002, "prop_mulheres_ocup_pct"])}
                          for r in oc.head(15).itertuples()],
        },
        "feminicidioUf": sorted((f for f in feminicidio if f is not brasil), key=lambda f: -f["taxa"]),
        "feminicidioBrasil": brasil,
        "violencia": [{"indicador": k, "casosAcre": int(num(resumo[t]["casos_acre"])),
                       "acre": num(resumo[t]["taxa_acre_100mil"]),
                       "brasil": num(resumo[t]["taxa_brasil_100mil"]),
                       "posicao": int(resumo[t]["posicao_acre"]), "ufs": int(resumo[t]["total_ufs"])}
                      for t, k in chaves.items()],
    }


def ranking():
    df = pd.read_excel(RANKING / "resultado/ranking_iqvm_acre_2025.xlsx", sheet_name="Ranking_IQVM_2025")
    df = df.sort_values("Posicao").reset_index(drop=True)
    assert len(df) == 22 and sum(p for _, p, _ in PILARES) == 100

    # Refaz o índice a partir dos valores brutos e confere com a planilha.
    escore, indice, pesos = {}, 0, {}
    for pilar, peso_pilar, coluna in PILARES:
        itens = [i for i in INDICADORES if i[1] == pilar]
        soma = sum(i[3] for i in itens)
        nota = 0
        for chave, _, col, p, sentido in itens:
            v = df[col]
            e = (v - v.min()) / (v.max() - v.min()) * 100
            escore[chave] = e if sentido > 0 else 100 - e
            pesos[chave] = p / soma * peso_pilar
            nota = nota + escore[chave] * p / soma
        dif = (nota - df[coluna]).abs().max()
        assert dif < 1e-3, f"pilar {pilar}: diferença de {dif}"
        indice = indice + nota * peso_pilar / 100
    dif = (indice - df["IQVM_Geral"]).abs().max()
    assert dif < 1e-3, f"índice geral: diferença de {dif}"
    print(f"IQVM-AC refeito a partir dos 19 indicadores: diferença máxima de {dif:.1e} ponto")

    codigos, partes, servicos, estado = componentes(df)

    casos = {r["municipio"]: int(r["casos"]) for r in
             ler_csv(PANORAMA / "violencia/feminicidios_por_municipio_2025.csv")}
    regional = {m: r for r, ms in REGIONAIS.items() for m in ms}
    assert set(regional) == set(df["Municipio"]) == set(casos)
    mapa, dimensoes = malha()
    assert set(mapa) == set(regional)

    municipios = [{
        "nome": r["Municipio"], "codigo": codigos[i], "regional": regional[r["Municipio"]], "posicao": int(r["Posicao"]),
        "iqvm": round(r["IQVM_Geral"], 3),
        "pilares": {p: round(r[c], 3) for p, _, c in PILARES},
        "valores": {k: round(float(r[c]), 3) for k, _, c, _, _ in INDICADORES},
        "escores": {k: round(float(escore[k][i]), 1) for k, *_ in INDICADORES},
        "feminicidios": casos[r["Municipio"]],
        "componentes": partes[i],
        "servicos": servicos[i],
        **mapa[r["Municipio"]],
    } for i, r in df.iterrows()]
    return {
        "pilares": [{"id": p, "peso": w} for p, w, _ in PILARES],
        "indicadores": [{"id": k, "pilar": p, "peso": round(pesos[k], 2), "favoravel": s > 0,
                         "estado": estado.get(k), "formatos": FORMATOS.get(k) or ["n", "n"],
                         "classes": classes([m["valores"][k] for m in municipios])}
                        for k, p, _, _, s in INDICADORES],
        "municipios": municipios,
        "mapa": dimensoes,
        "rede": [{"bloco": b, "itens": [{"id": i, "pontos": n} for i, n in v.items()]} for b, v in REDE.items()],
    }


# Itens da MUNIC na ordem da tela, com os pontos do índice de rede de apoio.
REDE = {
    "especializada": {"deam": 15, "casa_abrigo": 15, "ceam_niam": 10, "servico_violencia_sex": 4,
                      "centro_integrado": 2, "unidade_movel": 2, "casa_de_passagem": 2},
    "institucional": {"organismo_executivo": 12, "conselho_direitos": 10, "plano_municipal": 8},
    "socioassistencial": {"creas": 15, "cras": 5},
}
# Formato dos componentes de cada indicador; os nomes ficam no i18n, na mesma ordem.
FORMATOS = {
    "remuneracao": ["n", "n"], "razaoGenero": ["moeda", "moeda"], "redeApoio": ["n"] * 3,
    "razaoRacial": ["moeda", "moeda"], "ifdm": ["indice"] * 3, "feminicidio": ["n"] * 3,
}


def componentes(df):
    """Os números por trás de cada indicador, por município e somados no estado."""
    cod = {r["municipio"]: int(r["codigo_ibge"])
           for r in ler_csv(PANORAMA / "violencia/feminicidios_por_municipio_2025.csv")}
    ordem = [cod[m] for m in df["Municipio"]]

    def base(tabela, coluna):
        """Alinha a tabela à ordem do ranking; aceita código com 6 ou 7 dígitos.

        Algumas bases trazem uma linha de total do estado, que não casa e sai aqui.
        """
        codigo = {str(k): m for m in ordem for k in (m, m // 10)}
        t = tabela.assign(mun=tabela[coluna].astype(str).map(codigo)).dropna(subset=["mun"])
        assert sorted(t["mun"]) == sorted(ordem), coluna
        return t.set_index("mun").loc[ordem]

    r = pd.read_parquet(RANKING / "pilar1_trabalho_renda/rais_ac_2025_tratado.parquet",
                        columns=["id_municipio", "sexo", "raca_cor", "grau_instrucao_apos_2005",
                                 "valor_remuneracao_media"])
    r["mun"] = r["id_municipio"].astype(int)
    salario = lambda d: d.groupby("mun")["valor_remuneracao_media"].mean().loc[ordem]
    conta = lambda d: d.groupby("mun").size().reindex(ordem, fill_value=0)
    f, h = r[r["sexo"].astype(int) == 2], r[r["sexo"].astype(int) == 1]
    vinculos = conta(f)

    lido = lambda nome, **k: pd.read_csv(RANKING / nome, encoding="utf-8-sig", **k)
    creche = base(lido("pilar1_trabalho_renda/resultado_cobertura_creches_acre.csv"), "codigo_ibge")
    sim = base(pd.read_excel(RANKING / "pilar2_saude/taxa_mortalidade_mulheres_municipio.xlsx"),
               "id_municipio_residencia")
    sis = base(lido("pilar2_saude/resultado_cobertura_preventivos_acre.csv", sep=";", decimal=","), "codigo_municipio")
    hpv = base(lido("pilar2_saude/resultado_cobertura_hpv_acre.csv", sep=";", decimal=","), "codigo_municipio")
    nasc = base(lido("pilar2_saude/resultado_sinasc_acre_2024.csv"), "codigo_municipio")
    vde = base(lido("pilar3_seguranca/feminicidio_tentativa_municipios_2023-2025.csv", sep=";", decimal=","), "codigo_ibge")
    mp = lido("pilar3_seguranca/maria_da_penha_municipios_2023-2025.csv", sep=";", decimal=",")
    mp = mp.set_index("municipio").loc[list(df["Municipio"])]
    sinan = pd.read_excel(RANKING / "pilar3_seguranca/indicadores_violencia_mulher_ac_2025.xlsx", sheet_name=None)
    tipos = base(sinan["casos_por_tipo_wide"], "ID_MN_RESI").fillna(0)
    par = base(pd.read_excel(RANKING / "pilar3_seguranca/violencia_parceiro_intimo_2025.xlsx",
                             sheet_name="por_municipio"), "ID_MN_RESI")
    rede = base(lido("pilar4_equidade_rede_apoio/rede_atendimento_acre_2023.csv", sep=";", decimal=","), "codigo_ibge")
    tse = base(lido("pilar4_equidade_rede_apoio/resultado_representatividade_feminina_camaras_acre_2024.csv"),
               "id_municipio_ibge")
    ifdm = pd.read_excel(RANKING / "pilar5_desenvolvimento_municipal/ifdm_acre_ano_base_2023.xlsx")
    ifdm = ifdm.set_index("municipio").loc[list(df["Municipio"])]
    pop = base(sinan["populacao_municipios"], "ID_MN_RESI")["pop_mulheres"]
    tem = {i: rede[i].eq("Sim") for bloco in REDE.values() for i in bloco}
    bloco = lambda b: sum(tem[i] * pts for i, pts in REDE[b].items())

    c = {
        "remuneracao": [vinculos, conta(f[f["valor_remuneracao_media"] > 0])],
        "razaoGenero": [salario(f), salario(h)],
        "coberturaFormal": [vinculos, pop],
        # Só o código 9 (superior completo), como no índice publicado: o script em R
        # compara texto ("10" >= 9 é falso), e mestrado e doutorado ficaram de fora.
        "superior": [conta(f[f["grau_instrucao_apos_2005"].astype(int) == 9]), vinculos],
        "creche": [creche["matr_creche_ate_3a_2025"], creche["pop_0_a_3_anos"]],
        "mortalidade": [sim["obitos_Geral"], sim["populacao_feminina"]],
        "citopatologico": [sis["mulheres_25_64_com_citopatologia_3_anos"], sis["pop_feminina_25_64"]],
        "mamografia": [sis["mulheres_50_69_com_mamografia_2_anos"], sis["pop_feminina_50_69"]],
        "hpv": [hpv["doses_aplicadas_hpv_fem"], hpv["pop_feminina_9_14"]],
        "gravidez": [nasc["n_nascidos_10_19"], nasc["n_nascidos_vivos"]],
        "feminicidio": [vde["feminicidio_2025"], vde["tentativa_2025"], vde["pop_mulheres"]],
        "parceiro": [par["casos_parceiro_intimo"], par["pop_mulheres"]],
        "mariaPenha": [mp["ocorrencias_2025"], mp["pop_mulheres"]],
        "fisica": [tipos["Física"], pop],
        "sexual": [tipos["Sexual"], pop],
        "redeApoio": [bloco(b) for b in REDE],
        "razaoRacial": [salario(f[f["raca_cor"].isin(["1", "4", "6", "8"])]), salario(f[f["raca_cor"] == "2"])],
        "vereadoras": [tse["vereadoras_eleitas"], tse["total_cadeiras"]],
        "ifdm": [ifdm["ifdm_educacao"], ifdm["ifdm_saude"], ifdm["ifdm_emprego_renda"]],
    }
    c = {k: [pd.Series(list(x), dtype=float) for x in v] for k, v in c.items()}

    POR = {"mortalidade": 1000, "parceiro": 1000, "mariaPenha": 1000, "fisica": 1000, "sexual": 1000}
    def refazer(k, v):
        if k == "remuneracao":
            return None
        if k == "redeApoio":
            return sum(v)
        if k == "ifdm":
            return sum(v) / 3
        if k == "feminicidio":
            return (v[0] + v[1]) / v[2] * 100_000
        return v[0] / v[1] * POR.get(k, 100)

    estado, piores = {}, {}
    for k, _, coluna, _, _ in INDICADORES:
        oficial = pd.Series(list(df[coluna]), dtype=float)
        # A remuneração é a média simples dos vínculos, e não uma razão entre contagens.
        refeito = pd.Series(list(salario(f))) if k == "remuneracao" else refazer(k, c[k])
        piores[k] = float((refeito - oficial).abs().max())
        if k not in ("remuneracao", "razaoGenero", "razaoRacial", "redeApoio", "ifdm"):
            somas = [int(x.sum()) for x in c[k]]
            estado[k] = {"valor": round(float(refazer(k, somas)), 3), "componentes": somas}
    # Nos salários o valor do estado é a média de todos os vínculos, e não a dos municípios.
    media = lambda d: round(float(d["valor_remuneracao_media"].mean()), 2)
    nao_brancas, brancas = f[f["raca_cor"].isin(["1", "4", "6", "8"])], f[f["raca_cor"] == "2"]
    estado["remuneracao"] = {"valor": media(f), "componentes": [int(x.sum()) for x in c["remuneracao"]]}
    for k, a, b in (("razaoGenero", f, h), ("razaoRacial", nao_brancas, brancas)):
        estado[k] = {"valor": round(media(a) / media(b) * 100, 3), "componentes": [media(a), media(b)]}
    # 0,06: feminicídio vem da fonte com uma casa decimal; as demais, com duas ou mais.
    assert all(v <= (0.06 if k == "feminicidio" else 0.0061) for k, v in piores.items()), piores
    print("19 indicadores refeitos pelos componentes; maior diferença:", max(piores.items(), key=lambda i: i[1]))

    casas = {"moeda": 2, "indice": 4}
    valores = [{k: [int(x[i]) if (fm := (FORMATOS.get(k) or ["n"] * 2)[j]) == "n" else round(float(x[i]), casas[fm])
                    for j, x in enumerate(v)] for k, v in c.items()} for i in range(len(df))]
    servicos = [[i for i in tem if bool(tem[i].iloc[n])] for n in range(len(df))]
    return ordem, valores, servicos, estado


def classes(valores, n=5):
    """Quebras naturais (Jenks) exatas: as faixas do mapa seguem os vãos dos dados."""
    v = sorted(valores)
    cortes = [i for i in range(1, len(v)) if v[i] != v[i - 1]]
    dentro = lambda g: sum((x - sum(g) / len(g)) ** 2 for x in g)
    melhor = min(itertools.combinations(cortes, min(n - 1, len(cortes))),
                 key=lambda q: sum(dentro(v[a:b]) for a, b in zip((0, *q), (*q, len(v)))))
    return [[round(v[a], 3), round(v[b - 1], 3)] for a, b in zip((0, *melhor), (*melhor, len(v)))]


def malha():
    """Malha do IBGE em coordenadas de SVG; simplifica sem abrir frestas nas divisas."""
    leitor = shapefile.Reader(str(ORIGEM / "3_malha_municipal/AC_Municipios_2022.shp"))
    nomes = [r["NM_MUN"] for r in leitor.records()]
    geo = shapely.coverage_simplify([shape(s.__geo_interface__) for s in leitor.shapes()], 0.008)
    x0, y0, x1, y1 = shapely.total_bounds(geo)
    achatar = math.cos(math.radians((y0 + y1) / 2))
    escala = 1000 / ((x1 - x0) * achatar)
    xy = lambda x, y: (round((x - x0) * achatar * escala, 1), round((y1 - y) * escala, 1))
    saida = {}
    for nome, g in zip(nomes, geo):
        polis = list(getattr(g, "geoms", [g]))
        d = "".join("M" + "L".join(f"{a:g} {b:g}" for a, b in (xy(*p[:2]) for p in anel.coords[:-1])) + "Z"
                    for poli in polis for anel in (poli.exterior, *poli.interiors))
        saida[nome] = {"d": d, "rotulo": xy(*polylabel(max(polis, key=lambda p: p.area), 0.001).coords[0])}
    return saida, [1000, math.ceil((y1 - y0) * escala)]


destino = RAIZ / "src" / "lib" / "mulher.json"
dados = {"panorama": panorama(), "ranking": ranking()}
destino.write_text(json.dumps(dados, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(f"{destino.relative_to(RAIZ)}: {destino.stat().st_size / 1024:.0f} KB")
