"use client";

import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Card } from "@/components/ui/primitivos";
import { useIdioma } from "@/lib/i18n/contexto";
import type { ParPorGrupo } from "@/lib/mulher";
import { cn } from "@/lib/utils";
import { Legenda } from "../chart-card";

/** Mesmo par de cores dos gráficos do relatório: roxo mulheres, verde homens. */
export const COR_MULHERES = "var(--lilas)";
export const COR_HOMENS = "var(--serie-3)";
/** Barras que só dão contexto à destacada. Misturada para aparecer nos dois temas. */
export const COR_NEUTRA = "color-mix(in srgb, var(--texto-3) 85%, var(--superficie))";

/**
 * Moldura dos gráficos desta aba. Não usa o `ChartCard` porque as barras daqui
 * são HTML e têm altura própria, e porque cada gráfico cita a sua fonte.
 */
export function Quadro({
  titulo,
  subtitulo,
  fonte,
  children,
  className,
}: {
  titulo: string;
  subtitulo?: string;
  /** Ausente quando a seção cita a fonte uma vez só, no fim. */
  fonte?: string;
  children: ReactNode;
  className?: string;
}) {
  const { t } = useIdioma();
  return (
    <Card className={cn("flex min-w-0 flex-col p-5", className)}>
      <header className="mb-4">
        <h4 className="text-sm font-semibold text-texto">{titulo}</h4>
        {subtitulo ? (
          <p className="mt-1 text-pretty text-xs leading-relaxed text-texto-2">{subtitulo}</p>
        ) : null}
      </header>
      <div className="flex-1">{children}</div>
      {fonte ? (
        <p className="mt-4 text-xs leading-relaxed text-texto-2">
          {t.mulher.fonte}: {fonte}
        </p>
      ) : null}
    </Card>
  );
}

export function Numero({
  rotulo,
  valor,
  nota,
}: {
  rotulo: string;
  valor: string;
  nota: string;
}) {
  return (
    <Card className="p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-texto-2">{rotulo}</p>
      <p className="tabular mt-1.5 text-2xl font-semibold text-texto">{valor}</p>
      <p className="mt-2 text-xs text-texto-2">{nota}</p>
    </Card>
  );
}

/** Detalhe que abre sob demanda; `<details>` já traz teclado e leitor de tela. */
export function Desdobravel({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <details className="group rounded-card border border-borda bg-superficie shadow-card">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-card px-5 py-4 text-sm font-semibold text-texto hover:bg-superficie-2 [&::-webkit-details-marker]:hidden">
        {titulo}
        <ChevronDown
          className="size-4 shrink-0 text-texto-2 transition-transform group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <div className="px-5 pb-5 pt-2">{children}</div>
    </details>
  );
}

export function Tema({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h3 className="text-lg font-semibold tracking-tight text-texto">{titulo}</h3>
      {children}
    </section>
  );
}

export function Trilho({ valor, max, cor }: { valor: number; max: number; cor: string }) {
  return (
    <span
      className="block h-3 rounded-r"
      style={{
        width: `${max ? (valor / max) * 100 : 0}%`,
        background: cor,
        // Contorno para o amarelo da faixa média não sumir no fundo claro.
        boxShadow: "inset 0 0 0 1px color-mix(in srgb, var(--texto) 22%, transparent)",
      }}
      aria-hidden
    />
  );
}

export type ItemBarra = { id: string; rotulo: string; valor: number; texto: string; cor: string };

/** Barras horizontais de uma série, com o valor sempre escrito ao lado. */
export function Barras({
  itens,
  max = Math.max(...itens.map((i) => i.valor)),
  larguraRotulo = "9.5rem",
  selecionado,
}: {
  itens: ItemBarra[];
  max?: number;
  larguraRotulo?: string;
  selecionado?: string;
}) {
  // O teto de 38% é para o celular: ali o rótulo quebra em duas linhas, em vez de
  // tomar o lugar da barra.
  const colunas = {
    gridTemplateColumns: `min(${larguraRotulo}, 38%) minmax(0, 1fr) auto`,
  };
  return (
    <ul className="space-y-0.5">
      {itens.map((i) => {
        const atual = i.id === selecionado;
        return (
          <li
            key={i.id}
            className={cn(
              "grid items-center gap-3 rounded px-1.5 py-1 text-xs",
              atual ? "bg-lilas/10 font-semibold text-texto" : "text-texto-2"
            )}
            style={colunas}
          >
            <span>{i.rotulo}</span>
            <Trilho valor={i.valor} max={max} cor={i.cor} />
            <span className="tabular min-w-12 text-right font-medium text-texto">{i.texto}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** Barras de mulheres e homens, uma dupla por faixa etária. */
export function BarrasPar({
  itens,
  formatar,
}: {
  itens: ParPorGrupo[];
  formatar: (v: number) => string;
}) {
  const { t } = useIdioma();
  const m = t.mulher;
  const max = Math.max(...itens.flatMap((i) => [i.mulheres, i.homens]));
  return (
    <>
      <LegendaSexo />
      <ul className="mt-3 space-y-3">
        {itens.map((i) => (
          <li key={i.grupo} className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-3">
            <span className="text-xs text-texto-2">{m.grupoIdade(i.grupo)}</span>
            <div className="space-y-1">
              {(["mulheres", "homens"] as const).map((sexo) => (
                <div key={sexo} className="grid grid-cols-[minmax(0,1fr)_3rem] items-center gap-2">
                  <Trilho
                    valor={i[sexo]}
                    max={max}
                    cor={sexo === "mulheres" ? COR_MULHERES : COR_HOMENS}
                  />
                  <span className="tabular text-right text-xs font-medium text-texto">
                    <span className="sr-only">{m[sexo]}: </span>
                    {formatar(i[sexo])}
                  </span>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Cartões de números: dois por linha já no celular, o ímpar ocupa a linha toda. */
export function Numeros({ children, className }: { children: ReactNode; className: string }) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-3 [&>*:last-child:nth-child(odd)]:col-span-2 xl:[&>*:last-child:nth-child(odd)]:col-span-1",
        className
      )}
    >
      {children}
    </div>
  );
}

/** Tabela larga rola de lado; o foco permite rolar pelo teclado. */
export function Rolagem({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <div role="region" aria-label={rotulo} tabIndex={0} className="overflow-x-auto">
      {children}
    </div>
  );
}

export function LegendaSexo() {
  const { t } = useIdioma();
  return (
    <Legenda
      itens={[
        { cor: COR_MULHERES, rotulo: t.mulher.mulheres },
        { cor: COR_HOMENS, rotulo: t.mulher.homens },
      ]}
    />
  );
}
