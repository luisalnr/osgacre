"""
Atualiza o carrossel `#noticias` com as matérias da Agência de Notícias do Acre.

    python -m pip install pillow
    python scripts/noticias-osg.py

Consulta a API pública da Agência (WordPress), grava `src/lib/noticias.json` e uma
foto por matéria em `public/noticias/`. Título, data, resumo e endereço são os da
Agência, sem edição. Rode de novo quando sair matéria nova, confira o `git diff` e
faça o commit: o site lê só esses arquivos, então não depende de a Agência estar no
ar nem publica nada sem alguém olhar antes.

Entra a matéria que cita o Orçamento Sensível ao Gênero **no título**. A busca da
Agência devolve também dezenas que só o mencionam de passagem (LDO, LOA, PPA,
balanços da SEPLAN). Exceções nos dois sentidos vão em `INCLUIR` e `EXCLUIR`, pelo
número da matéria, que o script imprime.
"""

import html
import io
import json
import os
import re
import sys
import urllib.parse
import urllib.request

try:
    from PIL import Image
except ImportError:
    sys.exit("Falta o Pillow. Rode: python -m pip install pillow")

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DADOS = os.path.join(RAIZ, "src", "lib", "noticias.json")
FOTOS = os.path.join(RAIZ, "public", "noticias")

API = "https://agencia.ac.gov.br/wp-json/wp/v2/"
BUSCAS = ["Orçamento Sensível ao Gênero", "Orçamento Sensível a Gênero", "OSG", "COSG"]
NO_TITULO = re.compile(r"orçamentos? sensíve(l|is) (ao|a|de) gênero|\bC?OSG\b", re.I)

# 808180: reunião da então vice-governadora com a equipe sobre o OSG e o combate
# ao feminicídio (26/02/2025). O título diz "orçamentos de gênero".
INCLUIR = {808180}
EXCLUIR: set[int] = set()

# Ponto da altura em que o corte se apoia: 0 no topo, 0.5 no meio (padrão), 1 no pé.
# 678754: a arte é um convite, e o corte no meio deixava o texto do topo pela metade.
FOCO = {678754: 1.0}

# O cartão tem no máximo ~560 px de largura; 1120 px cobrem telas 2x. A foto é
# cortada em 16:10, a proporção do cartão, para não guardar o que não aparece.
LARGURA, ALTURA = 1120, 700


def baixar(url: str) -> bytes:
    url = urllib.parse.quote(url, safe=":/?&=%")
    pedido = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(pedido, timeout=60) as resposta:
        return resposta.read()


def consultar(rota: str, **filtros) -> list[dict]:
    return json.loads(baixar(API + rota + "?" + urllib.parse.urlencode(filtros)))


def texto(marcacao: str) -> str:
    limpo = html.unescape(re.sub(r"<[^>]+>", " ", marcacao))
    return re.sub(r"\s+", " ", limpo).strip()


def gravar_foto(dados: bytes, destino: str, foco: float) -> None:
    foto = Image.open(io.BytesIO(dados)).convert("RGBA")
    fundo = Image.new("RGBA", foto.size, "white")
    foto = Image.alpha_composite(fundo, foto).convert("RGB")

    escala = max(LARGURA / foto.width, ALTURA / foto.height)
    largura, altura = LARGURA, ALTURA
    if escala > 1:  # foto pequena: corta na proporção, sem ampliar
        largura, altura = int(LARGURA / escala), int(ALTURA / escala)
        escala = 1
    foto = foto.resize(
        (max(largura, round(foto.width * escala)), max(altura, round(foto.height * escala))),
        Image.Resampling.LANCZOS,
    )
    x, y = (foto.width - largura) // 2, int((foto.height - altura) * foco)
    foto.crop((x, y, x + largura, y + altura)).save(destino, quality=85, optimize=True)


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    campos = "id,date,link,title,excerpt,featured_media"
    achadas = {
        p["id"]: p
        for busca in BUSCAS
        for p in consultar("posts", search=busca, per_page=100, _fields=campos)
    }
    faltam = INCLUIR - achadas.keys()
    if faltam:
        ids = ",".join(map(str, faltam))
        achadas |= {p["id"]: p for p in consultar("posts", include=ids, _fields=campos)}

    escolhidas = [
        p
        for p in achadas.values()
        if p["id"] not in EXCLUIR
        and (p["id"] in INCLUIR or NO_TITULO.search(texto(p["title"]["rendered"])))
    ]
    if not escolhidas:
        sys.exit("Nenhuma matéria encontrada. Nada foi alterado.")
    escolhidas.sort(key=lambda p: p["date"], reverse=True)

    ids = ",".join(str(p["featured_media"]) for p in escolhidas if p["featured_media"])
    midias = {
        m["id"]: m
        for m in consultar("media", include=ids, per_page=100, _fields="id,caption,source_url")
    }

    os.makedirs(FOTOS, exist_ok=True)
    noticias = []
    for p in escolhidas:
        # A Agência corta o resumo em 55 palavras e marca com "[…]". Se o corte caiu no
        # fim de uma frase, o ponto basta.
        resumo = re.sub(r"\s*\[(…|\.\.\.)\]$", "…", texto(p["excerpt"]["rendered"]))
        noticia = {
            "id": p["id"],
            "data": p["date"][:10],
            "titulo": texto(p["title"]["rendered"]),
            "resumo": re.sub(r"([.!?])…$", r"\1", resumo),
            "url": p["link"],
        }
        midia = midias.get(p["featured_media"])
        if midia:
            destino = os.path.join(FOTOS, f"{p['id']}.jpg")
            gravar_foto(baixar(midia["source_url"]), destino, FOCO.get(p["id"], 0.5))
            noticia["foto"] = f"/noticias/{p['id']}.jpg"
            credito = re.search(r"Foto:\s*(.+)$", texto(midia["caption"]["rendered"]))
            if credito:
                noticia["credito"] = credito[1].strip(" .")
        noticias.append(noticia)
        print(p["id"], noticia["data"], "foto" if midia else "SEM FOTO", noticia["titulo"])

    usadas = {f"{n['id']}.jpg" for n in noticias}
    for arquivo in set(os.listdir(FOTOS)) - usadas:
        os.remove(os.path.join(FOTOS, arquivo))

    with open(DADOS, "w", encoding="utf-8", newline="\n") as f:
        json.dump(noticias, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(f"{len(noticias)} matérias em src/lib/noticias.json")


if __name__ == "__main__":
    main()
