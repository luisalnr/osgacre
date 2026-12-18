"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useIdioma } from "@/lib/i18n/contexto";
import { RANKING } from "@/lib/mulher";
import { cn } from "@/lib/utils";
import { Indicadores } from "./indicadores";
import { Panorama } from "./panorama";
import { Ranking } from "./ranking";

const VISTAS = ["panorama", "ranking", "indicadores"] as const;
type Vista = (typeof VISTAS)[number];

/** Aba "Panorama e Ranking": os capítulos 2 e 6 do relatório e os dados que formam o índice. */
export function PainelMulher() {
  const { t } = useIdioma();
  const m = t.mulher;
  const parametros = useSearchParams();
  const [vista, setVista] = useState<Vista>(
    () => VISTAS.find((v) => v === parametros.get("vista")) ?? "panorama"
  );

  // Mora aqui para a escolha acompanhar a pessoa entre o ranking e os indicadores.
  const [municipio, setMunicipio] = useState(RANKING.municipios[0].nome);

  // Mesmo motivo do `trocarSecao` do painel: link compartilhável sem ida ao servidor.
  const trocar = (nova: Vista) => {
    setVista(nova);
    const novos = new URLSearchParams(window.location.search);
    novos.set("vista", nova);
    window.history.replaceState(null, "", `${window.location.pathname}?${novos.toString()}`);
  };

  return (
    <div className="space-y-6">
      <div
        role="group"
        aria-label={m.vistasAria}
        className="inline-flex max-w-full flex-wrap gap-1 rounded-lg border border-borda bg-superficie p-1"
      >
        {VISTAS.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => trocar(v)}
            aria-pressed={v === vista}
            className={cn(
              "rounded-md px-2.5 py-2 text-[13px] font-medium sm:px-4 sm:text-sm transition-colors",
              v === vista ? "bg-lilas text-texto-inverso" : "text-texto-2 hover:bg-superficie-2"
            )}
          >
            {m.vistas[v]}
          </button>
        ))}
      </div>
      {vista === "panorama" ? <Panorama /> : null}
      {vista === "ranking" ? <Ranking nome={municipio} aoEscolher={setMunicipio} /> : null}
      {vista === "indicadores" ? (
        <Indicadores nome={municipio} aoEscolher={setMunicipio} />
      ) : null}
    </div>
  );
}
