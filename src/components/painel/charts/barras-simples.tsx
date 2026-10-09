"use client";

import { memo } from "react";

import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Fatia } from "@/lib/agregacoes";
import { COR_UNICA } from "@/lib/cores";
import { useIdioma } from "@/lib/i18n/contexto";
import { ChartCard } from "../chart-card";

/**
 * Barras horizontais de série única — magnitude pura, um hue só e sem legenda
 * (o título já nomeia a série). Usado para função orçamentária e para os
 * órgãos executores.
 */
// `memo` porque este cartão aparece duas vezes na Visão Geral e recebe uma
// lista já memoizada pelo painel: sem ele, recolher a barra lateral remontava
// as duas árvores do Recharts.
export const BarrasSimples = memo(function BarrasSimples({
  titulo,
  subtitulo,
  fatias,
  alturaMinima = "min-h-[360px]",
  larguraRotulo = 150,
}: {
  titulo: string;
  subtitulo?: string;
  fatias: Fatia[];
  alturaMinima?: string;
  larguraRotulo?: number;
}) {
  const { t, fmt } = useIdioma();
  if (!fatias.length) {
    return (
      <ChartCard titulo={titulo} subtitulo={subtitulo} alturaMinima={alturaMinima}>
        <p className="flex h-full items-center justify-center text-sm text-texto-3">
          {t.graficos.semDados}
        </p>
      </ChartCard>
    );
  }

  return (
    <ChartCard titulo={titulo} subtitulo={subtitulo} alturaMinima={alturaMinima}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={fatias}
          layout="vertical"
          margin={{ top: 4, right: 96, bottom: 4, left: 4 }}
        >
          <CartesianGrid horizontal={false} strokeDasharray="2 4" />
          <XAxis type="number" tickFormatter={fmt.moedaCurta} tickLine={false} fontSize={11} />
          <YAxis
            type="category"
            dataKey="rotulo"
            width={larguraRotulo}
            tickLine={false}
            axisLine={false}
            fontSize={11}
            interval={0}
          />
          <Tooltip cursor={{ fill: "var(--superficie-2)" }} content={<TooltipFatia />} />
          {/* Sem animação: o Recharts anima 1,5 s a cada montagem e a cada troca
              de dados, e é ela que faz o painel parecer lento ao trocar de
              seção ou de filtro. O valor final já está no rótulo da barra. */}
          <Bar
            dataKey="aprop"
            name={t.comum.planejado}
            fill={COR_UNICA}
            radius={[0, 4, 4, 0]}
            barSize={13}
            isAnimationActive={false}
          >
            <LabelList
              dataKey="aprop"
              position="right"
              formatter={(v) => (Number(v) ? fmt.moedaCurta(Number(v)) : "")}
              className="tabular"
              fill="var(--texto-2)"
              fontSize={11}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
});

function TooltipFatia({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { payload?: Fatia }[];
}) {
  const { t, fmt } = useIdioma();
  const d = payload?.[0]?.payload;
  if (!active || !d) return null;
  return (
    <div className="max-w-xs rounded-lg border border-borda bg-superficie p-3 shadow-card-alta">
      <p className="text-xs font-semibold text-texto">{d.rotulo}</p>
      <p className="tabular mt-1.5 text-xs text-texto-2">
        {t.comum.planejado}: {fmt.moeda(d.aprop)}
      </p>
      {d.liq !== null ? (
        <p className="tabular text-xs text-texto-2">
          {t.comum.liquidado}: {fmt.moeda(d.liq)}
        </p>
      ) : (
        <p className="text-xs text-texto-3">{t.graficos.liquidadoEmApuracao}</p>
      )}
      {d.execucao !== null ? (
        <p className="mt-1 text-xs text-texto-3">
          {t.comum.execucao}: {fmt.percentual(d.execucao)}
        </p>
      ) : null}
    </div>
  );
}
