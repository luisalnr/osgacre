"use client";

import { useIdioma } from "@/lib/i18n/contexto";
import { FAIXAS, faixaDe, RANKING, REGIONAIS } from "@/lib/mulher";
import { Legenda } from "../chart-card";
import { Comparar } from "./comparar";
import { Mapa } from "./mapa";
import { Barras, Desdobravel, Quadro, Tema } from "./pecas";
import { PerfilMunicipio } from "./perfil";
import { TabelaPilares } from "./tabela-pilares";

/** Âncora do perfil: quem escolhe na lista está longe dele na página. */
const ID_PERFIL = "perfil-municipio";

/**
 * Ranking municipal, em três passos: onde (mapa e perfil lado a lado), quanto
 * (uma lista só, que troca de medida) e como (método).
 *
 * A tabela completa, os pesos e os indicadores de cada pilar abrem sob demanda.
 * Abertos todos de uma vez, eles repetiam os mesmos 22 municípios em quatro
 * blocos seguidos. A fonte geral aparece uma vez, no fim.
 */
export function Ranking({
  nome,
  aoEscolher,
}: {
  nome: string;
  aoEscolher: (nome: string) => void;
}) {
  const { t, fmt } = useIdioma();
  const r = t.mulher.ranking;
  const { municipios, pilares, indicadores } = RANKING;

  const municipio = municipios.find((m) => m.nome === nome) ?? municipios[0];
  const media = municipios.reduce((s, m) => s + m.iqvm, 0) / municipios.length;

  return (
    <div className="space-y-10">
      <Tema titulo={r.temas.geral}>
        <div className="grid gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <Quadro titulo={r.mapa.titulo} subtitulo={r.mapa.subtitulo(fmt.decimal(media))}>
            <Mapa
              descricao={r.mapa.descricao}
              cor={(m) => faixaDe(m.iqvm).cor}
              rotulo={(m) => String(m.posicao)}
              dica={(m) => `${m.posicao}. ${m.nome}: ${r.pontos(fmt.decimal(m.iqvm))}`}
              selecionado={municipio.nome}
              aoSelecionar={aoEscolher}
            />
            <div className="mt-4">
              <Legenda itens={FAIXAS.map((f) => ({ cor: f.cor, rotulo: r.faixas[f.id] }))} />
            </div>
            <h5 className="mb-2 mt-8 text-sm font-semibold text-texto">{r.regionais}</h5>
            <Barras
              max={100}
              itens={REGIONAIS.map((g) => ({
                id: g.nome,
                rotulo: g.nome,
                valor: g.media,
                texto: fmt.decimal(g.media),
                cor: faixaDe(g.media).cor,
              }))}
            />
          </Quadro>

          <div id={ID_PERFIL} className="grid min-w-0 scroll-mt-4">
            <PerfilMunicipio municipio={municipio} aoEscolher={aoEscolher} />
          </div>
        </div>
      </Tema>

      <Tema titulo={r.temas.comparar}>
        <Comparar municipio={municipio} aoEscolher={aoEscolher} ancoraPerfil={ID_PERFIL} />
        <Desdobravel titulo={r.tabela.titulo}>
          <TabelaPilares selecionado={municipio.nome} />
        </Desdobravel>
      </Tema>

      <Tema titulo={r.temas.metodologia}>
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
          {r.leitura.itens.map((i) => (
            <div key={i.titulo} className="border-t border-borda pt-3">
              <dt className="text-sm font-semibold text-texto">{i.titulo}</dt>
              <dd className="mt-1.5 text-pretty text-sm leading-relaxed text-texto-2">{i.texto}</dd>
            </div>
          ))}
        </dl>
        <Desdobravel titulo={r.pesos.titulo}>
          <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
            {pilares.map((p) => (
              <li key={p.id}>
                <p className="flex justify-between gap-3 text-sm font-semibold text-texto">
                  {r.pilares[p.id].nome}
                  <span className="tabular">{fmt.percentual(p.peso, 0)}</span>
                </p>
                <ul className="mt-2 space-y-1.5">
                  {indicadores
                    .filter((i) => i.pilar === p.id)
                    .map((i) => (
                      <li key={i.id} className="flex justify-between gap-3 text-xs text-texto-2">
                        {r.indicadores[i.id]}
                        <span className="tabular">{fmt.percentual(i.peso, 2)}</span>
                      </li>
                    ))}
                </ul>
              </li>
            ))}
          </ul>
        </Desdobravel>
        <p className="text-pretty text-xs leading-relaxed text-texto-2">
          {t.mulher.fonte}: {r.fontes}
        </p>
      </Tema>
    </div>
  );
}
