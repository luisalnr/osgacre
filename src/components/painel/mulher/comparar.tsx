"use client";

import { useMemo, useState } from "react";
import { ArrowUp, Info } from "lucide-react";
import { Campo, Card } from "@/components/ui/primitivos";
import { useIdioma } from "@/lib/i18n/contexto";
import {
  faixaDe,
  RANKING,
  type Indicador,
  type IndicadorId,
  type Municipio,
  type PilarId,
} from "@/lib/mulher";
import { cn } from "@/lib/utils";
import { formatarIndicador, SELETOR } from "./formatar";
import { Trilho } from "./pecas";

const SUAVE = "color-mix(in srgb, var(--lilas) 45%, var(--superficie))";

/**
 * Uma lista dos 22 municípios que troca de medida: índice geral, nota de um
 * pilar ou um dos seus indicadores. A ordem vai sempre do melhor ao pior, que em
 * mortalidade e violência é o menor valor.
 */
export function Comparar({
  municipio,
  aoEscolher,
  ancoraPerfil,
}: {
  municipio: Municipio;
  aoEscolher: (nome: string) => void;
  ancoraPerfil: string;
}) {
  const { t, fmt } = useIdioma();
  const r = t.mulher.ranking;
  const c = r.comparar;
  const { municipios, pilares, indicadores } = RANKING;
  const [pilar, setPilar] = useState<PilarId | null>(null);
  const [indicadorId, setIndicadorId] = useState<IndicadorId | null>(null);
  const indicador: Indicador | null = indicadores.find((i) => i.id === indicadorId) ?? null;

  const linhas = useMemo(() => {
    const valor = (m: Municipio) =>
      indicador ? m.valores[indicador.id] : pilar ? m.pilares[pilar] : m.iqvm;
    const sentido = indicador && !indicador.favoravel ? -1 : 1;
    return municipios
      .map((m) => ({
        m,
        valor: valor(m),
        // Empate divide a posição: conta só quem está estritamente à frente.
        posicao: 1 + municipios.filter((x) => (valor(x) - valor(m)) * sentido > 0).length,
      }))
      .sort((a, b) => a.posicao - b.posicao || a.m.posicao - b.m.posicao);
  }, [municipios, pilar, indicador]);

  const max = indicador ? Math.max(...linhas.map((l) => l.valor)) : 100;
  const texto = (v: number) =>
    indicador ? formatarIndicador(indicador.id, v, fmt) : fmt.decimal(v);
  const atual = linhas.find((l) => l.m.nome === municipio.nome) ?? linhas[0];
  const temEmpate = linhas.some((l, i) => i > 0 && l.posicao === linhas[i - 1].posicao);
  const aviso = indicador ? r.avisos[indicador.id] : undefined;

  // Largura fixa para o valor: com `auto`, cada linha teria um trilho de tamanho
  // diferente, e as barras deixariam de ser comparáveis entre si.
  const colunas = {
    gridTemplateColumns: `1.5rem min(9.5rem, 36%) minmax(0, 1fr) ${
      indicadorId === "remuneracao" ? "5.5rem" : "3.5rem"
    }`,
  };

  return (
    <Card className="p-5 sm:p-6">
      <div role="group" aria-label={c.medidaAria} className="flex flex-wrap gap-2">
        {[null, ...pilares.map((p) => p.id)].map((id) => (
          <button
            key={id ?? "geral"}
            type="button"
            aria-pressed={pilar === id}
            onClick={() => {
              setPilar(id);
              setIndicadorId(null);
            }}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              pilar === id
                ? "border-lilas bg-lilas text-texto-inverso"
                : "border-borda-forte text-texto-2 hover:bg-superficie-2"
            )}
          >
            {id ? r.pilares[id].curto : c.geral}
          </button>
        ))}
      </div>

      {pilar ? (
        <Campo rotulo={c.indicador} className="mt-5 max-w-md">
          <select
            value={indicadorId ?? ""}
            onChange={(e) => setIndicadorId((e.target.value || null) as IndicadorId | null)}
            className={SELETOR}
          >
            <option value="">{c.notaPilar}</option>
            {indicadores
              .filter((i) => i.pilar === pilar)
              .map((i) => (
                <option key={i.id} value={i.id}>
                  {r.indicadores[i.id]}
                </option>
              ))}
          </select>
        </Campo>
      ) : null}

      <div className="mt-5 max-w-3xl space-y-1 text-sm leading-relaxed text-texto-2">
        {indicador ? (
          <>
            <p className="text-pretty">{r.construcao[indicador.id]}</p>
            <p>
              {indicador.favoravel ? r.maiorMelhor : r.menorMelhor}{" "}
              {indicador.estado !== null ? r.noEstado(texto(indicador.estado.valor)) : null}
            </p>
          </>
        ) : (
          <p>{pilar ? c.descricaoPilar : c.descricaoGeral}</p>
        )}
      </div>
      {aviso ? (
        <p className="mt-3 flex max-w-3xl items-start gap-2 rounded-lg border border-alerta/40 bg-alerta/10 px-3 py-2 text-xs leading-relaxed text-texto-2">
          <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          <span className="text-pretty">{aviso}</span>
        </p>
      ) : null}

      <p
        className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm font-semibold text-texto"
        aria-live="polite"
      >
        {c.selecionado(municipio.nome, atual.posicao, texto(atual.valor))}
        <a
          href={`#${ancoraPerfil}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-lilas hover:underline"
        >
          <ArrowUp className="size-3" aria-hidden />
          {c.verPerfil}
        </a>
      </p>

      {/* Duas colunas de onze, lidas de cima para baixo. */}
      <ol className="mt-3 grid gap-x-12 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-11">
        {linhas.map(({ m, valor, posicao }) => {
          const ativo = m.nome === municipio.nome;
          return (
            <li key={m.nome}>
              <button
                type="button"
                onClick={() => aoEscolher(m.nome)}
                aria-pressed={ativo}
                style={colunas}
                className={cn(
                  "grid w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm",
                  ativo
                    ? "bg-lilas/10 font-semibold text-texto"
                    : "text-texto-2 hover:bg-superficie-2"
                )}
              >
                <span className="tabular text-right text-xs">{posicao}</span>
                <span>{m.nome}</span>
                <Trilho
                  valor={valor}
                  max={max}
                  cor={pilar ? (ativo ? "var(--lilas)" : SUAVE) : faixaDe(m.iqvm).cor}
                />
                <span className="tabular whitespace-nowrap text-right font-medium text-texto">
                  {texto(valor)}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      {temEmpate || indicador ? (
        <p className="mt-4 text-xs leading-relaxed text-texto-2">
          {temEmpate ? `${c.empate} ` : null}
          {indicador ? `${t.mulher.fonte}: ${r.fonteIndicador[indicador.id]}` : null}
        </p>
      ) : null}
    </Card>
  );
}
