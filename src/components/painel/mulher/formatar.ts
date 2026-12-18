import type { Formato } from "@/lib/formato";
import type { IndicadorId } from "@/lib/mulher";

const POR_MIL: IndicadorId[] = ["mortalidade", "parceiro", "mariaPenha", "fisica", "sexual"];

/** Cada indicador na sua unidade; as taxas trazem a base no próprio nome. */
export function formatarIndicador(id: IndicadorId, v: number, fmt: Formato): string {
  if (id === "remuneracao") return fmt.moeda(v);
  if (id === "ifdm") return fmt.decimal(v, 3);
  if (id === "redeApoio") return fmt.inteiro(v);
  if (POR_MIL.includes(id)) return fmt.decimal(v, 2);
  return id === "feminicidio" ? fmt.decimal(v) : fmt.percentual(v);
}

export const SELETOR =
  "h-10 w-full rounded-lg border border-borda-forte bg-superficie px-3 text-sm text-texto";
