"use client";

import { Languages } from "lucide-react";
import { useIdioma } from "@/lib/i18n/contexto";
import type { Idioma } from "@/lib/i18n/tipos";
import { cn } from "@/lib/utils";

/**
 * Cada opção se apresenta na própria língua, e o rótulo do grupo vem nas duas:
 * quem não lê português precisa achar o seletor sem ler português.
 */
const OPCOES: { idioma: Idioma; sigla: string; nome: string; lang: string }[] = [
  { idioma: "pt", sigla: "PT", nome: "Português (Brasil)", lang: "pt-BR" },
  { idioma: "en", sigla: "EN", nome: "English (UK)", lang: "en-GB" },
];

/**
 * Alternância PT | EN.
 *
 * Fica sempre sobre a faixa verde-escura — no cabeçalho do site e no do painel
 * —, que é verde nos dois temas; por isso a paleta é fixa, sem variante clara.
 */
export function SeletorIdioma({ className }: { className?: string }) {
  const { idioma, trocar } = useIdioma();

  return (
    <div
      role="group"
      aria-label="Idioma / Language"
      className={cn(
        "inline-flex items-center gap-0.5 rounded-lg border border-white/25 p-0.5",
        className
      )}
    >
      <Languages className="mx-1.5 size-4 shrink-0 text-white/70" aria-hidden />
      {OPCOES.map((o) => {
        const ativo = o.idioma === idioma;
        return (
          <button
            key={o.idioma}
            type="button"
            onClick={() => trocar(o.idioma)}
            aria-pressed={ativo}
            aria-label={o.nome}
            title={o.nome}
            lang={o.lang}
            className={cn(
              "rounded-md px-2 py-1 text-xs font-semibold transition-colors",
              ativo
                ? "bg-white text-verde-escuro"
                : "text-white/85 hover:bg-white/10 hover:text-white"
            )}
          >
            {o.sigla}
          </button>
        );
      })}
    </div>
  );
}
