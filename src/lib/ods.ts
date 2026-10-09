import dados from "../../public/data/seed-ods.json";
import { INDICADORES_ODS_EN, OBJETIVOS_ODS_EN } from "./i18n/ods-en";
import type { Idioma } from "./i18n/tipos";
import type { EixoSlug } from "./referencias";

export type StatusIndicadorOds =
  | "produzido"
  | "em-analise"
  | "sem-dados"
  | "sem-metodologia"
  | "nao-se-aplica";

export type IndicadorOds = {
  codigo: string;
  nome: string;
  status: StatusIndicadorOds;
  eixos: EixoSlug[];
  /** Ficha de resultados no ODS Brasil — só existe para indicadores produzidos. */
  url?: string;
};

export type ObjetivoOds = {
  numero: number;
  titulo: string;
  cor: string;
  indicadores: IndicadorOds[];
};

export type DadosOds = {
  consultadoEm: string;
  fontes: {
    brasil: string;
    onuGenero: string;
  };
  objetivos: ObjetivoOds[];
};

export const DADOS_ODS = dados as DadosOds;

/**
 * Os mesmos dados com título do objetivo e nome do indicador no idioma pedido.
 * O que faltar na tradução fica em português. Os rótulos de situação estão no
 * dicionário (`ods.status`).
 */
const DADOS_ODS_EN: DadosOds = {
  ...DADOS_ODS,
  objetivos: DADOS_ODS.objetivos.map((o) => ({
    ...o,
    titulo: OBJETIVOS_ODS_EN[o.numero] ?? o.titulo,
    indicadores: o.indicadores.map((i) => ({
      ...i,
      nome: INDICADORES_ODS_EN[i.codigo] ?? i.nome,
    })),
  })),
};

export const dadosOdsEm = (idioma: Idioma): DadosOds =>
  idioma === "en" ? DADOS_ODS_EN : DADOS_ODS;

export const ORDEM_STATUS_ODS: StatusIndicadorOds[] = [
  "produzido",
  "em-analise",
  "sem-dados",
  "sem-metodologia",
  "nao-se-aplica",
];

