import { LayoutGrid, Scale, Table2, Target, Venus, type LucideIcon } from "lucide-react";

/**
 * As seções do painel.
 *
 * A mesma lista alimenta a barra lateral e o banner do topo, para o rótulo do
 * menu e o título da tela nunca dizerem coisas diferentes.
 */
export type SecaoId = "visao" | "tabela" | "mulher" | "instrumentos" | "ods";

export type Secao = {
  id: SecaoId;
  icone: LucideIcon;
};

/**
 * Ordem e ícone de cada seção. Rótulo do menu, título e descrição do banner
 * moram em `secoes` no dicionário de idiomas, pela mesma chave.
 */
export const SECOES: Secao[] = [
  { id: "visao", icone: LayoutGrid },
  { id: "tabela", icone: Table2 },
  { id: "mulher", icone: Venus },
  { id: "instrumentos", icone: Scale },
  { id: "ods", icone: Target },
];

export const SECAO_PADRAO: SecaoId = "visao";

export function ehSecaoId(valor: string | null): valor is SecaoId {
  return SECOES.some((secao) => secao.id === valor);
}

/** Seções que recortam dotações do OSG — e portanto mostram os filtros. */
export function usaFiltrosDeDotacao(id: SecaoId): boolean {
  return id === "visao" || id === "tabela";
}

/**
 * Seções que oferecem XLSX e PDF.
 *
 * Regra mais estreita que a dos filtros, de propósito: a Visão Geral também é
 * filtrada, mas o que os dois arquivos trazem é a tabela de dotações. Oferecer
 * a exportação ao lado dos gráficos sugeriria que sairiam os gráficos.
 */
export function permiteExportar(id: SecaoId): boolean {
  return id === "tabela";
}
