"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Download, Info, X } from "lucide-react";
import { Barra, Botao, Campo, Card } from "@/components/ui/primitivos";
import { useIdioma } from "@/lib/i18n/contexto";
import type { Formato } from "@/lib/formato";
import { RANKING, type FormatoComponente, type Indicador, type Municipio } from "@/lib/mulher";
import { cn } from "@/lib/utils";
import { Legenda } from "../chart-card";
import { formatarIndicador, SELETOR } from "./formatar";
import { Mapa } from "./mapa";
import { Quadro, Rolagem } from "./pecas";

/** Do valor mais baixo ao mais alto. Uma cor só: aqui o mapa mostra o dado, não julga. */
const CORES = [16, 36, 56, 78, 100].map(
  (p) => `color-mix(in srgb, var(--lilas) ${p}%, var(--superficie))`
);

const formatarComponente = (v: number, formato: FormatoComponente, fmt: Formato) =>
  formato === "moeda" ? fmt.moeda(v) : formato === "indice" ? fmt.decimal(v, 3) : fmt.inteiro(v);

/** Número no mapa: sem a unidade, que já está no título, porque o leste do estado é apertado. */
const rotuloMapa = (i: Indicador, v: number, fmt: Formato) =>
  i.id === "remuneracao"
    ? fmt.inteiro(Math.round(v))
    : formatarIndicador(i.id, v, fmt).replace("%", "").trim();

/** Última faixa cujo piso o valor alcança; a folga cobre o arredondamento do JSON. */
const faixaDoValor = (i: Indicador, v: number) =>
  i.classes.reduce((atual, [piso], n) => (v >= piso - 0.001 ? n : atual), 0);

/** Posição no indicador; municípios com o mesmo valor dividem a posição. */
function posicaoEm(i: Indicador, m: Municipio) {
  const sentido = i.favoravel ? 1 : -1;
  return (
    1 +
    RANKING.municipios.filter((x) => (x.valores[i.id] - m.valores[i.id]) * sentido > 0).length
  );
}

/**
 * Dados desagregados do índice: um indicador por vez, no mapa e na tabela, com os
 * números que o formam. Tudo o que está aqui sai também na planilha.
 */
export function Indicadores({
  nome,
  aoEscolher,
}: {
  nome: string;
  aoEscolher: (nome: string) => void;
}) {
  const { t, fmt, idioma } = useIdioma();
  const r = t.mulher.ranking;
  const d = r.dados;
  const { municipios, pilares, indicadores } = RANKING;
  const parametros = useSearchParams();
  const [id, setId] = useState(
    () => indicadores.find((i) => i.id === parametros.get("indicador"))?.id ?? indicadores[0].id
  );
  const indicador = indicadores.find((i) => i.id === id) ?? indicadores[0];
  const municipio = municipios.find((m) => m.nome === nome) ?? municipios[0];
  const valor = (v: number) => formatarIndicador(indicador.id, v, fmt);
  const aviso = r.avisos[indicador.id];

  // Como em `trocar`, no index: o link leva ao indicador que está na tela.
  const escolher = (novo: Indicador) => {
    setId(novo.id);
    const novos = new URLSearchParams(window.location.search);
    novos.set("indicador", novo.id);
    window.history.replaceState(null, "", `${window.location.pathname}?${novos.toString()}`);
  };

  return (
    <section className="space-y-5" aria-label={d.escolha}>
      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Card className="min-w-0 p-4 sm:p-5">
          <Campo rotulo={d.escolha}>
            <select
              className={cn(SELETOR, "font-semibold text-texto")}
              value={id}
              onChange={(event) => {
                const novo = indicadores.find((i) => i.id === event.target.value);
                if (novo) escolher(novo);
              }}
            >
              {pilares.map((p) => (
                <optgroup key={p.id} label={r.pilares[p.id].curto}>
                  {indicadores.filter((i) => i.pilar === p.id).map((i) => (
                    <option key={i.id} value={i.id}>{r.indicadores[i.id]}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Campo>
          <div className="mt-5">
            <Mapa
              descricao={d.mapaDescricao(r.indicadores[indicador.id])}
              cor={(m) => CORES[faixaDoValor(indicador, m.valores[indicador.id])]}
              rotulo={(m) => rotuloMapa(indicador, m.valores[indicador.id], fmt)}
              // No celular os números se encavalariam; o toque mostra o valor logo abaixo.
              classeRotulo={cn(
                "hidden sm:block",
                indicador.id === "remuneracao" ? "text-[16px]" : "text-[18px]"
              )}
              dica={(m) => `${m.nome}: ${valor(m.valores[indicador.id])}`}
              selecionado={municipio.nome}
              aoSelecionar={aoEscolher}
            />
            <div className="mt-4">
              <Legenda
                itens={indicador.classes.map(([de, ate], n) => ({
                  cor: CORES[n],
                  rotulo: valor(de) === valor(ate) ? valor(de) : d.faixa(valor(de), valor(ate)),
                }))}
              />
            </div>
            <p className="mt-3 text-xs text-texto-2">{d.legenda}</p>
          </div>
          <details key={id} className="mt-4 border-t border-borda pt-3">
            <summary className="cursor-pointer text-sm font-medium text-lilas">
              {idioma === "pt" ? "Sobre o indicador" : "About this indicator"}
              {aviso && <Info className="ml-2 inline size-4 text-texto-2" aria-hidden />}
            </summary>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-texto-2">
              <p>{r.construcao[id]} {indicador.favoravel ? r.maiorMelhor : r.menorMelhor}</p>
              <p>{d.peso(r.pilares[indicador.pilar].curto, fmt.percentual(indicador.peso, 2))}</p>
              {aviso && <p className="rounded-lg bg-alerta/10 p-3">{aviso}</p>}
            </div>
          </details>
        </Card>
        <Detalhe indicador={indicador} municipio={municipio} aoEscolher={aoEscolher} />
      </div>
      {indicador.id === "redeApoio" ? <Estruturas municipio={municipio} /> : null}
      <div className="flex justify-end">
        <Baixar />
      </div>
      <Tabela indicador={indicador} selecionado={municipio.nome} aoEscolher={aoEscolher} />
    </section>
  );
}

/** O município escolhido: resultado, escore e de onde eles vêm. */
function Detalhe({
  indicador,
  municipio,
  aoEscolher,
}: {
  indicador: Indicador;
  municipio: Municipio;
  aoEscolher: (nome: string) => void;
}) {
  const { t, fmt } = useIdioma();
  const r = t.mulher.ranking;
  const d = r.dados;
  const { municipios } = RANKING;
  const escore = municipio.escores[indicador.id];
  return (
    <Card className="min-w-0 p-5">
      <Campo rotulo={d.municipio}>
        <select
          value={municipio.nome}
          onChange={(e) => aoEscolher(e.target.value)}
          className={SELETOR}
        >
          {[...municipios]
            .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"))
            .map((m) => (
              <option key={m.nome}>{m.nome}</option>
            ))}
        </select>
      </Campo>

      <div className="mt-5" aria-live="polite">
        <p className="mb-2 text-sm font-medium text-texto-2">{r.indicadores[indicador.id]}</p>
        <p className="tabular text-4xl font-semibold leading-none text-texto">
          <span className="sr-only">{municipio.nome}: </span>
          {formatarIndicador(indicador.id, municipio.valores[indicador.id], fmt)}
        </p>
        <p className="mt-2 text-sm text-texto-2">
          {d.posicao(posicaoEm(indicador, municipio), municipios.length)}
        </p>
      </div>
      {indicador.estado && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-lg bg-lilas/10 px-3 py-2.5 text-sm font-semibold text-lilas">
          <span>{d.estado}</span>
          <span className="tabular">{formatarIndicador(indicador.id, indicador.estado.valor, fmt)}</span>
        </div>
      )}
      <p className="mb-2 mt-5 text-xs text-texto-2">{d.escoreLongo(fmt.decimal(escore))}</p>
      <Barra valor={escore} cor="var(--lilas)" />

      <details className="mt-5 border-t border-borda pt-3">
        <summary className="cursor-pointer text-sm font-medium text-lilas">{d.origem}</summary>
        <dl className="mt-2 divide-y divide-borda border-y border-borda">
          {d.componentes[indicador.id].map((rotulo, n) => (
            <div key={rotulo} className="flex items-baseline justify-between gap-4 py-2.5 text-sm">
              <dt className="text-texto-2">{rotulo}</dt>
              <dd className="tabular whitespace-nowrap font-medium text-texto">
                {formatarComponente(
                  municipio.componentes[indicador.id][n],
                  indicador.formatos[n],
                  fmt
                )}
              </dd>
            </div>
          ))}
        </dl>
      </details>
    </Card>
  );
}

/** Rede de apoio: o que a prefeitura declarou ter, com os pontos de cada item. */
function Estruturas({ municipio }: { municipio: Municipio }) {
  const { t } = useIdioma();
  const d = t.mulher.ranking.dados;
  return (
    <Quadro titulo={d.servicos(municipio.nome)}>
      <div className="grid gap-x-10 gap-y-6 md:grid-cols-3">
        {RANKING.rede.map((b) => (
          <div key={b.bloco}>
            <p className="text-xs font-medium text-texto-2">{d.blocos[b.bloco]}</p>
            <ul className="mt-2 space-y-2">
              {b.itens.map((i) => {
                const tem = municipio.servicos.includes(i.id);
                const Icone = tem ? Check : X;
                return (
                  <li
                    key={i.id}
                    className={cn(
                      "flex items-start gap-2 text-sm",
                      tem ? "text-texto" : "text-texto-2"
                    )}
                  >
                    <Icone
                      className={cn("mt-0.5 size-4 shrink-0", tem && "text-lilas")}
                      aria-hidden
                    />
                    <span className="flex-1">
                      <span className="sr-only">{tem ? d.tem : d.naoTem}: </span>
                      {d.estruturas[i.id]}
                    </span>
                    <span className="tabular whitespace-nowrap text-xs text-texto-2">
                      {d.pontos(i.pontos)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Quadro>
  );
}

const TH = "px-3 py-2.5 align-bottom text-xs font-semibold text-texto-2";
const FUNDO_ATIVO = "color-mix(in srgb, var(--lilas) 10%, var(--superficie))";

function Tabela({
  indicador,
  selecionado,
  aoEscolher,
}: {
  indicador: Indicador;
  selecionado: string;
  aoEscolher: (nome: string) => void;
}) {
  const { t, fmt } = useIdioma();
  const r = t.mulher.ranking;
  const d = r.dados;
  const linhas = RANKING.municipios
    .map((m) => ({ m, posicao: posicaoEm(indicador, m) }))
    .sort((a, b) => a.posicao - b.posicao || a.m.posicao - b.m.posicao);
  const numeros = (valores: number[]) =>
    valores.map((v, n) => (
      <td key={n} className="tabular px-3 py-2 text-right">
        {formatarComponente(v, indicador.formatos[n], fmt)}
      </td>
    ));

  return (
    <Quadro titulo={d.tabela} subtitulo={d.tabelaNota} fonte={r.fonteIndicador[indicador.id]}>
      <Rolagem rotulo={d.tabela}>
        <table className="w-full min-w-[40rem] border-collapse">
          {/* O resultado vem antes da origem para aparecer no celular sem rolar. */}
          <thead className="border-b border-borda-forte">
            <tr>
              <th scope="col" className={cn(TH, "sticky left-0 z-10 bg-superficie text-left max-sm:w-40")}>
                {d.municipio}
              </th>
              <th scope="col" className={cn(TH, "text-right")}>{d.valor}</th>
              {d.componentes[indicador.id].map((c) => (
                <th key={c} scope="col" className={cn(TH, "text-right")}>
                  {c}
                </th>
              ))}
              <th scope="col" className={cn(TH, "text-right")}>{d.escore}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borda text-sm text-texto-2">
            {linhas.map(({ m, posicao }) => {
              const ativo = m.nome === selecionado;
              const fundo = ativo ? FUNDO_ATIVO : "var(--superficie)";
              return (
                <tr key={m.nome} style={{ background: fundo }}>
                  {/* Fixo na rolagem lateral, por isso o fundo opaco. */}
                  <th
                    scope="row"
                    className="sticky left-0 z-10 px-3 py-2 text-left font-medium text-texto"
                    style={{ background: fundo }}
                  >
                    <button
                      type="button"
                      aria-pressed={ativo}
                      onClick={() => aoEscolher(m.nome)}
                      className="flex gap-2 rounded py-0.5 text-left hover:underline"
                    >
                      <span className="tabular w-5 text-right font-normal text-texto-2">
                        {posicao}
                      </span>
                      {m.nome}
                    </button>
                  </th>
                  <td className="tabular px-3 py-2 text-right font-semibold text-texto">
                    {formatarIndicador(indicador.id, m.valores[indicador.id], fmt)}
                  </td>
                  {numeros(m.componentes[indicador.id])}
                  <td className="tabular px-3 py-2 text-right">
                    {fmt.decimal(m.escores[indicador.id])}
                  </td>
                </tr>
              );
            })}
          </tbody>
          {indicador.estado ? (
            <tfoot className="border-t border-borda-forte text-sm font-semibold text-texto">
              <tr>
                <th scope="row" className="sticky left-0 z-10 bg-superficie px-3 py-2.5 text-left">
                  <span className="pl-7">{d.estado}</span>
                </th>
                <td className="tabular px-3 py-2.5 text-right">
                  {formatarIndicador(indicador.id, indicador.estado.valor, fmt)}
                </td>
                {numeros(indicador.estado.componentes)}
                <td />
              </tr>
            </tfoot>
          ) : null}
        </table>
      </Rolagem>
    </Quadro>
  );
}

function Baixar() {
  const { t, idioma } = useIdioma();
  const d = t.mulher.ranking.dados;
  const [estado, setEstado] = useState<"pronto" | "gerando" | "erro">("pronto");
  const baixar = async () => {
    setEstado("gerando");
    try {
      const { exportarIndicadores } = await import("./planilha");
      await exportarIndicadores(idioma);
      setEstado("pronto");
    } catch {
      setEstado("erro");
    }
  };
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Botao variante="secundario" onClick={baixar} disabled={estado === "gerando"}>
        <Download className="size-4" aria-hidden />
        {estado === "gerando" ? d.baixando : d.baixar}
      </Botao>
      <p role="status" className="text-sm text-texto-2 empty:hidden">
        {estado === "erro" ? d.erroBaixar : null}
      </p>
    </div>
  );
}
