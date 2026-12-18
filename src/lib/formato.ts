import { LOCALE, type Idioma } from "./i18n/tipos";

/**
 * Formatação de números por idioma.
 *
 * A moeda é sempre o real, nos dois idiomas: é orçamento do Estado do Acre, e
 * converter o valor para outra moeda seria outro número. O que muda é a
 * notação — `R$ 1.234,56` em português, `R$1,234.56` no padrão britânico.
 */
export type Formato = {
  moeda: (v: number) => string;
  /** Versão compacta para eixos de gráfico e KPIs: R$ 171,1 mi / R$171.1m. */
  moedaCurta: (v: number) => string;
  inteiro: (v: number) => string;
  percentual: (v: number, casas?: number) => string;
  /** Número puro com casas fixas: taxas, notas e médias. */
  decimal: (v: number, casas?: number) => string;
  /** Diferença entre dois percentuais: é ponto percentual, não porcentagem. */
  pontosPercentuais: (v: number, casas?: number) => string;
  /** Data curta, DD/MM/AAAA nos dois idiomas. */
  data: (d: Date) => string;
  /** 29 de abr. de 2026 / 29 Apr 2026. Para datas sem hora (AAAA-MM-DD). */
  dataAbreviada: (d: Date) => string;
  dataHora: (d: Date) => string;
};

/** Sufixos da forma compacta: milhar, milhão, bilhão. */
const ESCALA: Record<Idioma, { mil: string; mi: string; bi: string; espaco: string }> = {
  pt: { mil: " mil", mi: " mi", bi: " bi", espaco: " " },
  en: { mil: "k", mi: "m", bi: "bn", espaco: "" },
};

const PONTOS: Record<Idioma, string> = { pt: " p.p.", en: " pp" };

export const sinal = (v: number) => (v > 0 ? "+" : "");

function montar(idioma: Idioma): Formato {
  const locale = LOCALE[idioma];
  const MOEDA = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const MOEDA_CURTA = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const INTEIRO = new Intl.NumberFormat(locale);
  const escala = ESCALA[idioma];

  const moeda = (v: number) => MOEDA.format(Number.isFinite(v) ? v : 0);

  const casasDecimais = (v: number, casas: number) =>
    v.toLocaleString(locale, {
      minimumFractionDigits: casas,
      maximumFractionDigits: casas,
    });

  return {
    moeda,
    moedaCurta(v) {
      const n = Number.isFinite(v) ? v : 0;
      const abs = Math.abs(n);
      const r = `R$${escala.espaco}`;
      if (abs >= 1_000_000_000) return `${r}${MOEDA_CURTA.format(n / 1_000_000_000)}${escala.bi}`;
      if (abs >= 1_000_000) return `${r}${MOEDA_CURTA.format(n / 1_000_000)}${escala.mi}`;
      if (abs >= 1_000) return `${r}${MOEDA_CURTA.format(n / 1_000)}${escala.mil}`;
      return moeda(n);
    },
    inteiro: (v) => INTEIRO.format(Number.isFinite(v) ? v : 0),
    percentual(v, casas = 1) {
      if (!Number.isFinite(v)) return "—";
      return `${casasDecimais(v, casas)}%`;
    },
    decimal: (v, casas = 1) => (Number.isFinite(v) ? casasDecimais(v, casas) : "—"),
    pontosPercentuais(v, casas = 1) {
      if (!Number.isFinite(v)) return "—";
      return `${sinal(v)}${casasDecimais(v, casas)}${PONTOS[idioma]}`;
    },
    data: (d) => d.toLocaleDateString(locale),
    // UTC porque `new Date("2026-04-29")` é meia-noite UTC, e no fuso do Acre
    // isso ainda é dia 28.
    dataAbreviada: (d) =>
      d.toLocaleDateString(locale, {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }),
    dataHora: (d) => d.toLocaleString(locale),
  };
}

const CACHE = new Map<Idioma, Formato>();

/** Os `Intl.NumberFormat` são caros de criar; cada idioma monta os seus uma vez. */
export function criarFormato(idioma: Idioma): Formato {
  let f = CACHE.get(idioma);
  if (!f) {
    f = montar(idioma);
    CACHE.set(idioma, f);
  }
  return f;
}

/*
  Atalhos em português, para o /admin, os parsers e os scripts, que não têm
  idioma — falam a língua das planilhas de origem.
*/
const PT = criarFormato("pt");

export const moeda = PT.moeda;
export const moedaCurta = PT.moedaCurta;
export const inteiro = PT.inteiro;
export const percentual = PT.percentual;
export const pontosPercentuais = PT.pontosPercentuais;

/** Razão a/b em porcentagem, protegida contra divisão por zero. */
export function razao(a: number, b: number): number | null {
  if (!b) return null;
  return (a / b) * 100;
}

/** Variação percentual de `anterior` para `atual`. */
export function variacao(atual: number, anterior: number): number | null {
  if (!anterior) return null;
  return ((atual - anterior) / Math.abs(anterior)) * 100;
}
