"use client";

import { memo, useMemo } from "react";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { porCategoria } from "@/lib/agregacoes";
import { corDaCategoria } from "@/lib/cores";
import { useIdioma } from "@/lib/i18n/contexto";
import { categoriasEm, type Categoria } from "@/lib/referencias";
import type { Registro } from "@/lib/types";
import { ChartCard } from "../chart-card";

/**
 * Rosca da composição por categoria. Categoria 1-2-3 é escala ordenada (do gasto
 * exclusivo ao de público misto), então a cor é uma rampa de um hue só — usar
 * três cores nominais sugeriria que são grupos independentes.
 *
 * A legenda à direita traz valor e percentual escritos: nenhuma leitura depende
 * só da cor.
 */
export const GraficoPorCategoria = memo(function GraficoPorCategoria({
  registros,
}: {
  registros: Registro[];
}) {
  // `memo` mais `useMemo`: o painel guarda estado que nada tem a ver com os
  // gráficos (barra lateral recolhida, exportação em curso), e cada mudança
  // desses refazia a agregação e a árvore do Recharts dos seis cartões.
  const { idioma, t, fmt } = useIdioma();
  const categorias = useMemo(
    () => new Map(categoriasEm(idioma).map((c) => [c.numero as number, c])),
    [idioma]
  );
  const { dados, total } = useMemo(() => {
    const fatias = porCategoria(registros, idioma);
    return {
      total: fatias.reduce((s, f) => s + f.aprop, 0),
      dados: fatias.map((f) => ({
        numero: Number(f.chave),
        rotulo: f.rotulo,
        valor: f.aprop,
        liq: f.liq,
      })),
    };
  }, [registros, idioma]);

  return (
    <ChartCard
      titulo={t.graficos.porCategoria.titulo}
      subtitulo={t.graficos.porCategoria.subtitulo}
      alturaMinima="min-h-[260px]"
    >
      <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="relative h-full min-h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={dados}
                dataKey="valor"
                nameKey="rotulo"
                innerRadius="58%"
                outerRadius="88%"
                paddingAngle={2}
                stroke="var(--superficie)"
                strokeWidth={2}
                // Sem animação de entrada: além de não acrescentar leitura, a
                // animação da rosca no Recharts 3 deixa os setores vazios em
                // renderizações sem tela (impressão, captura, pré-render).
                isAnimationActive={false}
              >
                {dados.map((d) => (
                  <Cell key={d.numero} fill={corDaCategoria(d.numero)} />
                ))}
              </Pie>
              <Tooltip content={<TooltipCategoria total={total} categorias={categorias} />} />
            </PieChart>
          </ResponsiveContainer>
          {/* z-0 explícito: esta camada é irmã do gráfico e vem depois no DOM,
              então sem ordem declarada ela pintaria sobre o balão de dados. */}
          <div className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center">
            <span className="text-[11px] uppercase tracking-wide text-texto-3">
              {t.comum.planejado}
            </span>
            <span className="tabular text-base font-semibold text-texto">
              {fmt.moedaCurta(total)}
            </span>
          </div>
        </div>

        <ul className="flex flex-col justify-center space-y-2.5">
          {dados.map((d) => {
            const cat = categorias.get(d.numero);
            const parte = total ? (d.valor / total) * 100 : 0;
            return (
              <li key={d.numero} className="flex items-start gap-2.5">
                <span
                  className="mt-1 size-2.5 shrink-0 rounded-sm"
                  style={{ background: corDaCategoria(d.numero) }}
                  aria-hidden
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-texto">
                    {t.comum.categoria(d.numero)}
                    {cat ? (
                      <span className="font-normal text-texto-3"> · {cat.regra}</span>
                    ) : null}
                  </p>
                  <p className="tabular text-xs text-texto-2">
                    {fmt.moedaCurta(d.valor)} · {fmt.percentual(parte)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </ChartCard>
  );
});

function TooltipCategoria({
  active,
  payload,
  total,
  categorias,
}: {
  active?: boolean;
  payload?: { payload?: { numero: number; valor: number; liq: number | null } }[];
  total: number;
  categorias: Map<number, Categoria>;
}) {
  const { t, fmt } = useIdioma();
  const d = payload?.[0]?.payload;
  if (!active || !d) return null;
  const cat = categorias.get(d.numero);
  return (
    <div className="max-w-xs rounded-lg border border-borda bg-superficie p-3 shadow-card-alta">
      <p className="text-xs font-semibold text-texto">
        {t.comum.categoria(d.numero)} — {cat?.titulo}
      </p>
      <p className="tabular mt-1.5 text-xs text-texto-2">
        {t.comum.planejado}: {fmt.moeda(d.valor)}
      </p>
      {d.liq !== null ? (
        <p className="tabular text-xs text-texto-2">
          {t.comum.liquidado}: {fmt.moeda(d.liq)}
        </p>
      ) : null}
      <p className="mt-1 text-xs text-texto-3">
        {t.graficos.porCategoria.doOsgNoRecorte(
          fmt.percentual(total ? (d.valor / total) * 100 : 0)
        )}
      </p>
      {cat ? (
        <p className="mt-2 border-t border-borda pt-2 text-xs leading-relaxed text-texto-3">
          {cat.descricao}
        </p>
      ) : null}
    </div>
  );
}
