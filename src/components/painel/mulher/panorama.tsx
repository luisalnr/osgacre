"use client";

import {
  CartesianGrid,
  LabelList,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import { useIdioma } from "@/lib/i18n/contexto";
import { PANORAMA, RANKING } from "@/lib/mulher";
import { Mapa } from "./mapa";
import {
  Barras,
  BarrasPar,
  COR_HOMENS,
  COR_MULHERES,
  COR_NEUTRA,
  LegendaSexo,
  Numero,
  Numeros,
  Quadro,
  Rolagem,
  Tema,
} from "./pecas";

const TH = "px-3 py-2 text-left text-xs font-semibold text-texto-2";
const TD = "px-3 py-2 text-xs text-texto-2";
const DIREITA = "tabular text-right whitespace-nowrap";

/** Tons do mapa de casos: zero fica neutro, para não ler como intensidade. */
const corDosCasos = (casos: number) =>
  casos === 0
    ? "var(--superficie-2)"
    : `color-mix(in srgb, var(--lilas) ${casos >= 4 ? 100 : casos * 35}%, var(--superficie))`;

export function Panorama() {
  const { t, fmt } = useIdioma();
  const m = t.mulher;
  const p = m.panorama;
  const { percentual, decimal, inteiro } = fmt;
  const d = PANORAMA;
  const atual = d.domicilios[d.domicilios.length - 1];
  const rendaMulheres = d.renda.find((r) => r.grupo === "mulheres")!.pct;
  const acre = d.violencia.find((v) => v.indicador === "feminicidio")!;

  return (
    <div className="space-y-8">
      <Numeros className="xl:grid-cols-5">
        <Numero
          rotulo={p.kpis.populacao}
          valor={p.mil(inteiro(d.populacao.mulheres))}
          nota={p.kpis.populacaoNota(
            percentual((d.populacao.mulheres / (d.populacao.mulheres + d.populacao.homens)) * 100)
          )}
        />
        <Numero
          rotulo={p.kpis.domicilios}
          valor={p.mil(inteiro(atual.mulheres))}
          nota={p.kpis.domiciliosNota(p.mil(inteiro(atual.homens)))}
        />
        <Numero rotulo={p.kpis.renda} valor={percentual(rendaMulheres)} nota={p.kpis.rendaNota} />
        <Numero
          rotulo={p.kpis.emprego}
          valor={percentual((d.trabalho.vinculosMulheres / d.trabalho.vinculosTotal) * 100)}
          nota={p.kpis.empregoNota(
            inteiro(d.trabalho.vinculosMulheres),
            inteiro(d.trabalho.vinculosTotal)
          )}
        />
        <Numero
          rotulo={p.kpis.feminicidio}
          valor={decimal(acre.acre)}
          nota={p.kpis.feminicidioNota(decimal(acre.brasil))}
        />
      </Numeros>

      <Tema titulo={p.temas.perfil}>
        <div className="grid gap-4 lg:grid-cols-2">
          <Quadro titulo={p.domicilios.titulo} subtitulo={p.domicilios.subtitulo} fonte={p.fontes.pnad}>
            <LegendaSexo />
            {/* O gráfico é SVG sem texto estruturado: a série vai por escrito. */}
            <ul className="sr-only">
              {d.domicilios.map((x) => (
                <li key={x.ano}>
                  {x.ano}: {m.mulheres} {p.mil(inteiro(x.mulheres))}, {m.homens}{" "}
                  {p.mil(inteiro(x.homens))}
                </li>
              ))}
            </ul>
            <div className="mt-3 h-[280px]" aria-hidden>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart accessibilityLayer={false} data={d.domicilios} margin={{ top: 20, right: 20, bottom: 4, left: 20 }}>
                  <CartesianGrid vertical={false} strokeDasharray="2 4" />
                  <XAxis dataKey="ano" tickLine={false} fontSize={11} padding={{ left: 12, right: 12 }} />
                  <YAxis hide domain={[100, 170]} />
                  {(["mulheres", "homens"] as const).map((sexo) => (
                    <Line
                      key={sexo}
                      dataKey={sexo}
                      stroke={sexo === "mulheres" ? COR_MULHERES : COR_HOMENS}
                      strokeWidth={2.5}
                      dot={{ r: 3.5 }}
                      isAnimationActive={false}
                    >
                      {/* O rótulo vai para o lado de fora do par: as linhas se
                          cruzam entre 2021 e 2022, e fixo ele ficaria no meio. */}
                      <LabelList
                        dataKey={sexo}
                        content={({ x, y, value, index }) => {
                          const ponto = d.domicilios[index ?? 0];
                          const outro = sexo === "mulheres" ? ponto.homens : ponto.mulheres;
                          return (
                            <text
                              x={Number(x)}
                              y={Number(y) + (Number(value) >= outro ? -10 : 18)}
                              textAnchor="middle"
                              fontSize={11}
                              fontWeight={600}
                              fill="var(--texto)"
                            >
                              {String(value)}
                            </text>
                          );
                        }}
                      />
                    </Line>
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Quadro>

          <Quadro titulo={p.renda.titulo} subtitulo={p.renda.subtitulo} fonte={p.fontes.pnadMicro}>
            <Barras
              max={100}
              larguraRotulo="11rem"
              itens={d.renda.map((r) => ({
                id: r.grupo,
                rotulo: p.renda.grupos[r.grupo],
                valor: r.pct,
                texto: percentual(r.pct),
                cor: r.grupo === "homens" ? COR_HOMENS : COR_MULHERES,
              }))}
            />
            <p className="mt-4 text-pretty text-xs leading-relaxed text-texto-2">{p.renda.nota}</p>
          </Quadro>

          <Quadro
            titulo={p.piramide.titulo}
            subtitulo={p.piramide.subtitulo}
            fonte={p.fontes.pnad}
            className="lg:col-span-2"
          >
            <Piramide />
          </Quadro>
        </div>
      </Tema>

      <Tema titulo={p.temas.educacao}>
        <div className="grid gap-4 lg:grid-cols-2">
          <Quadro titulo={p.escolaridade.titulo} subtitulo={p.escolaridade.subtitulo} fonte={p.fontes.pnadMicro}>
            <Barras
              larguraRotulo="13rem"
              itens={d.escolaridade.map((e) => ({
                id: e.nivel,
                rotulo: p.escolaridade.niveis[e.nivel],
                valor: e.pct,
                texto: percentual(e.pct),
                cor: COR_MULHERES,
              }))}
            />
            <p className="mt-4 text-pretty text-xs leading-relaxed text-texto-2">
              {p.escolaridade.nota}
            </p>
          </Quadro>
          <Quadro titulo={p.analfabetismo.titulo} subtitulo={p.analfabetismo.subtitulo} fonte={p.fontes.pnad}>
            <BarrasPar itens={d.analfabetismo} formatar={(v) => percentual(v)} />
          </Quadro>
          <Quadro titulo={p.anosEstudo.titulo} subtitulo={p.anosEstudo.subtitulo} fonte={p.fontes.pnad}>
            <BarrasPar itens={d.anosEstudo} formatar={(v) => decimal(v)} />
          </Quadro>
          <Quadro titulo={p.escolarizacao.titulo} subtitulo={p.escolarizacao.subtitulo} fonte={p.fontes.pnad}>
            <BarrasPar itens={d.escolarizacao} formatar={(v) => percentual(v)} />
          </Quadro>
        </div>
      </Tema>

      <Tema titulo={p.temas.trabalho}>
        <Quadro titulo={p.ocupacoes.titulo} subtitulo={p.ocupacoes.subtitulo} fonte={p.fontes.rais}>
          <Rolagem rotulo={p.ocupacoes.titulo}>
            <table className="w-full min-w-[40rem] border-collapse">
              <thead className="border-b border-borda-forte">
                <tr>
                  <th scope="col" className={TH}>{p.ocupacoes.ocupacao}</th>
                  <th scope="col" className={`${TH} text-right`}>{p.ocupacoes.vinculos}</th>
                  <th scope="col" className={`${TH} text-right`}>{p.ocupacoes.participacao}</th>
                  <th scope="col" className={`${TH} text-right`}>{p.ocupacoes.mulheresPct}</th>
                  <th scope="col" className={`${TH} text-right`}>{p.ocupacoes.remuneracao}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borda">
                {d.trabalho.ocupacoes.map((o) => (
                  <tr key={o.cbo}>
                    <th scope="row" className={`${TD} text-left font-normal text-texto`}>
                      {p.ocupacoes.nomes[o.cbo] ?? o.cbo}
                    </th>
                    <td className={`${TD} ${DIREITA}`}>{inteiro(o.vinculos)}</td>
                    <td className={`${TD} ${DIREITA}`}>
                      {percentual((o.vinculos / d.trabalho.vinculosMulheres) * 100)}
                    </td>
                    <td className={`${TD} ${DIREITA}`}>{percentual(o.mulheresPct)}</td>
                    <td className={`${TD} ${DIREITA}`}>{fmt.moeda(o.renda)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Rolagem>
          <p className="mt-4 text-pretty text-xs leading-relaxed text-texto-2">
            {p.ocupacoes.nota(fmt.moeda(d.trabalho.rendaMulheres), fmt.moeda(d.trabalho.rendaHomens))}
          </p>
        </Quadro>
      </Tema>

      <Tema titulo={p.temas.violencia}>
        <div className="grid gap-4 lg:grid-cols-2">
          <Quadro
            titulo={p.feminicidioUf.titulo}
            subtitulo={p.feminicidioUf.subtitulo(decimal(d.feminicidioBrasil.taxa))}
            fonte={p.fontes.raseam}
          >
            <Barras
              itens={d.feminicidioUf.map((f) => ({
                id: f.uf,
                rotulo: f.uf,
                valor: f.taxa,
                texto: decimal(f.taxa),
                cor: f.uf === "Acre" ? COR_MULHERES : COR_NEUTRA,
              }))}
              selecionado="Acre"
            />
          </Quadro>

          <div className="grid content-start gap-4">
            <Quadro titulo={p.violencia.titulo} subtitulo={p.violencia.subtitulo} fonte={p.fontes.raseam}>
              <Rolagem rotulo={p.violencia.titulo}>
                <table className="w-full min-w-[26rem] border-collapse">
                  <thead className="border-b border-borda-forte">
                    <tr>
                      <th scope="col" className={TH}>{p.violencia.indicador}</th>
                      <th scope="col" className={`${TH} text-right`}>Acre</th>
                      <th scope="col" className={`${TH} text-right`}>{p.violencia.brasil}</th>
                      <th scope="col" className={`${TH} text-right`}>{p.violencia.posicao}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-borda">
                    {d.violencia.map((v) => (
                      <tr key={v.indicador}>
                        <th scope="row" className={`${TD} text-left font-normal text-texto`}>
                          {p.violencia.nomes[v.indicador]}
                        </th>
                        <td className={`${TD} ${DIREITA} font-semibold text-texto`}>{decimal(v.acre)}</td>
                        <td className={`${TD} ${DIREITA}`}>{decimal(v.brasil)}</td>
                        <td className={`${TD} ${DIREITA}`}>{p.violencia.de(v.posicao, v.ufs)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Rolagem>
              <p className="mt-4 text-pretty text-xs leading-relaxed text-texto-2">{p.violencia.nota}</p>
            </Quadro>

            <Quadro titulo={p.mapa.titulo} subtitulo={p.mapa.subtitulo} fonte={p.fontes.mapa}>
              <Mapa
                descricao={p.mapa.descricao}
                cor={(x) => corDosCasos(x.feminicidios)}
                rotulo={(x) => (x.feminicidios ? String(x.feminicidios) : "")}
                dica={(x) => `${x.nome}: ${p.mapa.casos(x.feminicidios)}`}
              />
              <p className="sr-only">
                {RANKING.municipios
                  .filter((x) => x.feminicidios)
                  .map((x) => `${x.nome}: ${p.mapa.casos(x.feminicidios)}`)
                  .join("; ")}
              </p>
              <p className="mt-4 text-pretty text-xs leading-relaxed text-texto-2">{p.mapa.nota}</p>
            </Quadro>
          </div>
        </div>
      </Tema>
    </div>
  );
}

function Piramide() {
  const { t, fmt } = useIdioma();
  const m = t.mulher;
  const itens = [...PANORAMA.piramide].reverse();
  const max = Math.max(...itens.flatMap((i) => [i.mulheres, i.homens]));
  const largura = (v: number) => `${(v / max) * 100}%`;
  return (
    <>
      <LegendaSexo />
      <ul className="mt-3 space-y-1">
        {itens.map((i) => (
          <li
            key={i.grupo}
            className="grid grid-cols-[minmax(0,1fr)_6.5rem_minmax(0,1fr)] items-center gap-2 text-xs"
          >
            <span className="flex items-center justify-end gap-2">
              <span className="tabular font-medium text-texto">
                <span className="sr-only">{m.mulheres}: </span>
                {fmt.inteiro(i.mulheres)}
              </span>
              <span className="flex w-[85%] justify-end" aria-hidden>
                <span className="h-3.5 rounded-l" style={{ width: largura(i.mulheres), background: COR_MULHERES }} />
              </span>
            </span>
            <span className="text-center text-texto-2">{m.grupoIdade(i.grupo)}</span>
            <span className="flex items-center gap-2">
              <span className="flex w-[85%]" aria-hidden>
                <span className="h-3.5 rounded-r" style={{ width: largura(i.homens), background: COR_HOMENS }} />
              </span>
              <span className="tabular font-medium text-texto">
                <span className="sr-only">{m.homens}: </span>
                {fmt.inteiro(i.homens)}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
