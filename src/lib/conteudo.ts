/**
 * Dados institucionais que não mudam com o idioma: endereços, arquivos e
 * nomes próprios. Os textos que acompanham cada item — rótulos, títulos,
 * descrições, cargos — moram no dicionário (`src/lib/i18n/pt.ts` e `en.ts`),
 * pela mesma chave usada aqui. É lá que a SEPLAN e a SEMULHER revisam a
 * redação.
 */

export const NAVEGACAO = [
  { chave: "sobre", href: "/#sobre" },
  { chave: "eixos", href: "/#eixos" },
  { chave: "baseLegal", href: "/#base-legal" },
  { chave: "relatorios", href: "/#relatorios" },
  { chave: "noticias", href: "/#noticias" },
] as const;

export type Relatorio = {
  /** Chave do título e da descrição em `relatorios.itens` do dicionário. */
  chave: "osg-2026" | "osg-2025" | "osg-2024" | "guia";
  /**
   * O PDF publicado. É o documento oficial, em português nos dois idiomas do
   * site: traduzir o arquivo seria publicar outro documento.
   */
  arquivo: string;
  /**
   * Capa rasterizada da página 1 do PDF, em A4 (1:1.414), gerada por
   * `scripts/capas-relatorios.py`. Opcional de propósito: uma publicação pode
   * entrar aqui antes da capa existir, e o cartão cai no formato sem imagem.
   */
  capa?: string;
  ano: string;
  tipo: "Relatório" | "Guia";
};

export const RELATORIOS: Relatorio[] = [
  {
    chave: "osg-2026",
    arquivo: "/relatorios/SEPLAN-OSG-2026.pdf",
    capa: "/relatorios/capas/osg-2026.jpg",
    ano: "2026",
    tipo: "Relatório",
  },
  {
    chave: "osg-2025",
    arquivo: "/relatorios/SEPLAN-OSG-2025.pdf",
    capa: "/relatorios/capas/osg-2025.jpg",
    ano: "2025",
    tipo: "Relatório",
  },
  {
    chave: "osg-2024",
    arquivo: "/relatorios/SEPLAN-OSG-2024.pdf",
    capa: "/relatorios/capas/osg-2024.jpg",
    ano: "2024",
    tipo: "Relatório",
  },
  {
    chave: "guia",
    arquivo: "/relatorios/SEPLAN-GUIA-OSG.pdf",
    capa: "/relatorios/capas/guia-osg.jpg",
    ano: "2026",
    tipo: "Guia",
  },
];

/**
 * Composição do DEPPO, o departamento que mantém o painel. Nomes e cargos são
 * informação de crédito — conferir com a chefia antes de alterar. O cargo é a
 * chave de `rodape.cargos` no dicionário.
 */
export type Cargo = "gestor" | "economista" | "especialista";

export const EQUIPE_DEPPO: {
  coordenacao: readonly { nome: string; cargo: Cargo }[];
  tecnica: readonly { nome: string; cargo: Cargo }[];
} = {
  coordenacao: [{ nome: "Denyscley Oliveira Bandeira", cargo: "gestor" }],
  tecnica: [
    { nome: "Ícaro Lebre Gundim", cargo: "economista" },
    { nome: "Luísa Nascimento Ribeiro", cargo: "economista" },
    { nome: "Roseneide Mendonça de Sena Caldera", cargo: "especialista" },
    { nome: "Vinicius Carneiro de Farias", cargo: "economista" },
  ],
};

export const LINKS_INSTITUCIONAIS = [
  { chave: "seplan", href: "https://seplan.ac.gov.br/" },
  {
    chave: "relatorioOsg",
    href: "https://seplan.ac.gov.br/planejamento-governamental/orcamentos-tematicos/relatorio-orcamento-sensivel-ao-genero-osg/",
  },
  { chave: "semulher", href: "https://semulher.ac.gov.br/" },
  { chave: "legislacao", href: "https://legis.ac.gov.br/" },
  { chave: "diario", href: "https://diario.ac.gov.br/" },
] as const;

export const OUTROS_ORCAMENTOS = [
  { chave: "ocad", sigla: "OCAD", href: "https://ocadac.vercel.app/" },
  { chave: "orclima", sigla: "ORCLIMA", href: "https://orclima.vercel.app/" },
] as const;
