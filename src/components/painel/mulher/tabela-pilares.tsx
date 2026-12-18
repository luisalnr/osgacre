"use client";

import { useState } from "react";
import { ArrowDown, ChevronsUpDown } from "lucide-react";
import { useIdioma } from "@/lib/i18n/contexto";
import { faixaDe, RANKING, type PilarId } from "@/lib/mulher";
import { cn } from "@/lib/utils";
import { Rolagem } from "./pecas";

const TH = "px-3 py-2.5 text-xs font-semibold text-texto-2";
const FUNDO_ATIVO = "color-mix(in srgb, var(--lilas) 10%, var(--superficie))";

/** Tabela 5 do relatório: as cinco notas dos 22 municípios, ordenável por coluna. */
export function TabelaPilares({ selecionado }: { selecionado: string }) {
  const { t, fmt } = useIdioma();
  const r = t.mulher.ranking;
  const { municipios, pilares } = RANKING;
  const [ordem, setOrdem] = useState<"iqvm" | PilarId>("iqvm");
  const linhas =
    ordem === "iqvm"
      ? municipios
      : [...municipios].sort((a, b) => b.pilares[ordem] - a.pilares[ordem]);

  return (
    <Rolagem rotulo={r.tabela.nome}>
      <table className="w-full min-w-[54rem] border-collapse">
        <thead className="border-b border-borda-forte">
          <tr>
            <th scope="col" className={cn(TH, "text-right")}>{r.tabela.posicao}</th>
            <th scope="col" className={cn(TH, "sticky left-0 z-10 bg-superficie text-left")}>
              {r.tabela.municipio}
            </th>
            {(["iqvm", ...pilares.map((p) => p.id)] as const).map((c) => (
              <th
                key={c}
                scope="col"
                aria-sort={ordem === c ? "descending" : "none"}
                className={cn(TH, "text-right")}
              >
                <button
                  type="button"
                  onClick={() => setOrdem(c)}
                  className={cn(
                    "inline-flex items-center gap-1 rounded hover:text-texto",
                    ordem === c && "text-lilas"
                  )}
                >
                  {ordem === c ? (
                    <ArrowDown className="size-3" aria-hidden />
                  ) : (
                    <ChevronsUpDown className="size-3 opacity-60" aria-hidden />
                  )}
                  {c === "iqvm" ? "IQVM-AC" : r.pilares[c].curto}
                </button>
              </th>
            ))}
            <th scope="col" className={cn(TH, "text-left")}>{r.tabela.faixa}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-borda text-sm text-texto-2">
          {linhas.map((m) => {
            const faixa = faixaDe(m.iqvm);
            const fundo = m.nome === selecionado ? FUNDO_ATIVO : "var(--superficie)";
            return (
              <tr key={m.nome} style={{ background: fundo }}>
                <td className="tabular px-3 py-2.5 text-right">{m.posicao}</td>
                {/* Fixo na rolagem lateral, por isso o fundo opaco. */}
                <th
                  scope="row"
                  className="sticky left-0 z-10 px-3 py-2.5 text-left font-medium text-texto"
                  style={{ background: fundo }}
                >
                  {m.nome}
                </th>
                <td className="tabular px-3 py-2.5 text-right font-semibold text-texto">
                  {fmt.decimal(m.iqvm)}
                </td>
                {pilares.map((p) => (
                  <td key={p.id} className="tabular px-3 py-2.5 text-right">
                    {fmt.decimal(m.pilares[p.id])}
                  </td>
                ))}
                <td className="whitespace-nowrap px-3 py-2.5">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="size-2.5 rounded-sm"
                      style={{ background: faixa.cor }}
                      aria-hidden
                    />
                    {r.faixasCurtas[faixa.id]}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Rolagem>
  );
}
