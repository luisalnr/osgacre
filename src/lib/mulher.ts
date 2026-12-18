import dados from "./mulher.json";

/**
 * Dados da aba "Panorama e Ranking" (capítulos 2 e 6 do Relatório OSG 2026).
 *
 * Gerados por `scripts/build-mulher.py`; não edite o JSON à mão. Ficam no
 * repositório, e não no Neon, porque são o retrato de um relatório publicado.
 */
export type PilarId = "trabalho" | "saude" | "seguranca" | "equidade" | "desenvolvimento";

export type IndicadorId =
  | "remuneracao" | "razaoGenero" | "coberturaFormal" | "superior" | "creche"
  | "mortalidade" | "citopatologico" | "mamografia" | "hpv" | "gravidez"
  | "feminicidio" | "parceiro" | "mariaPenha" | "fisica" | "sexual"
  | "redeApoio" | "razaoRacial" | "vereadoras" | "ifdm";

export type GrupoRenda = "mulheres" | "negras" | "naoNegras" | "homens";
export type NivelEnsino = "semFundamental" | "fundamental" | "medio" | "superior" | "pos";
export type IndicadorViolencia =
  | "feminicidio" | "tentativa" | "estupro" | "vulneravel"
  | "tentativaHomicidio" | "homicidio" | "ligue180";

export type ParPorGrupo = { grupo: string; mulheres: number; homens: number };

export type FormatoComponente = "n" | "moeda" | "indice";
export type BlocoRede = "especializada" | "institucional" | "socioassistencial";
export type ServicoId =
  | "deam" | "casa_abrigo" | "ceam_niam" | "servico_violencia_sex" | "centro_integrado"
  | "unidade_movel" | "casa_de_passagem" | "organismo_executivo" | "conselho_direitos"
  | "plano_municipal" | "creas" | "cras";

export type Indicador = {
  id: IndicadorId;
  pilar: PilarId;
  /** Peso no índice geral, em %. */
  peso: number;
  /** Falso quando o valor alto é desfavorável (mortalidade, violência). */
  favoravel: boolean;
  /** Resultado do estado; nulo onde não há total possível (rede de apoio e IFDM). */
  estado: { valor: number; componentes: number[] } | null;
  /** Como escrever cada componente; os nomes ficam no i18n, na mesma ordem. */
  formatos: FormatoComponente[];
  /** Cinco faixas de valores para o mapa, [menor, maior], da mais baixa à mais alta. */
  classes: [number, number][];
};

export type Municipio = {
  nome: string;
  /** Código do IBGE com sete dígitos. */
  codigo: number;
  regional: string;
  posicao: number;
  iqvm: number;
  pilares: Record<PilarId, number>;
  valores: Record<IndicadorId, number>;
  escores: Record<IndicadorId, number>;
  /** Os números de origem de cada indicador (numerador, denominador e afins). */
  componentes: Record<IndicadorId, number[]>;
  /** Estruturas de atendimento declaradas na MUNIC 2023. */
  servicos: ServicoId[];
  /** Distribuição do Mapa 1 do relatório; soma 15, e não os 14 do RASEAM. */
  feminicidios: number;
  d: string;
  rotulo: [number, number];
};

type Dados = {
  panorama: {
    populacao: { mulheres: number; homens: number };
    domicilios: { ano: number; mulheres: number; homens: number }[];
    renda: { grupo: GrupoRenda; pct: number }[];
    piramide: ParPorGrupo[];
    analfabetismo: ParPorGrupo[];
    anosEstudo: ParPorGrupo[];
    escolarizacao: ParPorGrupo[];
    escolaridade: { nivel: NivelEnsino; pct: number }[];
    trabalho: {
      vinculosMulheres: number;
      vinculosTotal: number;
      rendaMulheres: number;
      rendaHomens: number;
      ocupacoes: { cbo: string; vinculos: number; renda: number; mulheresPct: number }[];
    };
    feminicidioUf: { uf: string; taxa: number; casos: number }[];
    feminicidioBrasil: { taxa: number; casos: number };
    violencia: {
      indicador: IndicadorViolencia;
      casosAcre: number;
      acre: number;
      brasil: number;
      posicao: number;
      ufs: number;
    }[];
  };
  ranking: {
    pilares: { id: PilarId; peso: number }[];
    indicadores: Indicador[];
    municipios: Municipio[];
    mapa: [number, number];
    rede: { bloco: BlocoRede; itens: { id: ServicoId; pontos: number }[] }[];
  };
};

const { panorama, ranking } = dados as unknown as Dados;
export const PANORAMA = panorama;
export const RANKING = ranking;

/** Faixas de desempenho da seção 6.4 do relatório, da mais alta à crítica. */
export type FaixaId = "alto" | "medioAlto" | "medio" | "medioBaixo" | "critico";

export const FAIXAS: { id: FaixaId; piso: number; cor: string }[] = [
  { id: "alto", piso: 60, cor: "var(--faixa-5)" },
  { id: "medioAlto", piso: 53, cor: "var(--faixa-4)" },
  { id: "medio", piso: 47, cor: "var(--faixa-3)" },
  { id: "medioBaixo", piso: 42, cor: "var(--faixa-2)" },
  { id: "critico", piso: -Infinity, cor: "var(--faixa-1)" },
];

export const faixaDe = (iqvm: number) =>
  FAIXAS.find((f) => iqvm >= f.piso) ?? FAIXAS[FAIXAS.length - 1];

/** Média simples dos escores municipais por regional, da maior para a menor. */
export const REGIONAIS = [...new Set(RANKING.municipios.map((m) => m.regional))]
  .map((nome) => {
    const municipios = RANKING.municipios.filter((m) => m.regional === nome);
    return {
      nome,
      municipios: municipios.length,
      media: municipios.reduce((s, m) => s + m.iqvm, 0) / municipios.length,
    };
  })
  .sort((a, b) => b.media - a.media);
