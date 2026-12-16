import type { Dicionario } from "./pt";

/**
 * Site and dashboard texts in formal British English.
 *
 * Same shape as `pt` (the source of truth): `tsc` fails if a key is missing.
 * Texts with a count are functions so that English plural rules apply.
 *
 * Terminology, kept consistent across the dashboard, the XLSX and the PDF:
 * dotação = budget appropriation; liquidado = verified expenditure (the stage
 * after commitment and before payment); em apuração = still being compiled;
 * recorte = current selection; apropriar = attribute; exercício = financial year;
 * rateio = equal split (the report gives one figure per appropriation and the
 * importer divides it equally among the outputs; "pro rata" would suggest a
 * proportional division, which it is not).
 */

const plural = (um: string, varios: string) => (n: number) => (n === 1 ? um : varios);

/** "1 record" / "2 records". */
const conta = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;

export const en: Dicionario = {
  meta: {
    siteTitulo: "Gender-Responsive Budget — Acre",
    siteModelo: "%s · OSG Acre",
    siteDescricao:
      "Monitoring of the execution of the Gender-Responsive Budget of the State of Acre, established by State Law No. 4,168 of 6 September 2023.",
    ogDescricao:
      "Public dashboard monitoring the budget appropriations of the State of Acre with outputs intended for women.",
    ogLocale: "en_GB",
    painelTitulo: "Interactive dashboard",
    painelDescricao:
      "Filter the Gender-Responsive Budget appropriations of the State of Acre by financial year, axis, category and implementing agency.",
  },

  comum: {
    logoAlt: "SEPLAN — State Secretariat for Planning of Acre",
    abreNovaAba: "(opens in a new tab)",
    planejado: "Planned",
    liquidado: "Verified",
    execucao: "Execution rate",
    dotacoes: "Appropriations",
    exercicio: "Financial year",
    categoria: (n: number | string) => `Category ${n}`,
    eixo: (romano: string) => `Axis ${romano}`,
    mostrarMais: (n: number, restantes: number) => `Show ${n} more of ${restantes} remaining`,
  },

  cabecalho: {
    navegacao: {
      sobre: "About",
      eixos: "Axes",
      baseLegal: "Legal basis",
      relatorios: "Reports",
      noticias: "News",
    },
    paginaInicial: "Home page",
    acessarPainel: "Open dashboard",
    abrirMenu: "Open menu",
    fecharMenu: "Close menu",
  },

  hero: {
    chapeu: "Thematic budgets of Acre",
    titulo: "Gender-Responsive Budget",
    subtitulo:
      "Monitoring of the budget appropriations of the State of Acre with outputs intended for women, established by State Law No. 4,168 of 6 September 2023.",
    acessarPainel: "Open the interactive dashboard",
    relatoriosPublicados: "Published reports",
    emApuracao: "Still being compiled",
    executado: (pct: string) => `${pct} executed`,
    ilustracaoAlt:
      "Illustration of five women of diverse backgrounds with their hands joined at the centre, among foliage",
  },

  sobre: {
    leiRotulo: "Law No. 4,168/2023",
    leiAria: "Open Law No. 4,168/2023 on the Acre State Legislation Portal",
    titulo: "What is the Gender-Responsive Budget?",
    paragrafos: [
      "The Gender-Responsive Budget (OSG) is a budget planning and execution methodology that incorporates a gender perspective to ensure equity in the allocation of resources and in the implementation of public policies.",
      "Acre established the OSG through State Law No. 4,168 of 6 September 2023, and its assessment is coordinated by the Gender-Responsive Budget Assessment Committee (COSG), created by Decree No. 11,394 of 5 January 2024, which brings together the Office of the Vice-Governor, the State Secretariat for Women, the State Secretariat for Planning and other strategic bodies.",
    ],
    naoE: [
      { texto: "It is not a separate budget for women.", negativo: true },
      { texto: "It does not imply an automatic increase in spending.", negativo: true },
      {
        texto: "It makes visible the differential impact of policies on women and men.",
        negativo: false,
      },
    ],
    comoApuraTitulo: "How an appropriation enters the OSG",
    comoApura:
      "Each appropriation in the state budget is screened by keywords, discussed with the implementing agency and classified into one of the three categories below. The category defines how much of the appropriation is attributed to the OSG.",
    apropriacao: "Attribution:",
    ilustracaoAlt:
      "Illustration of five women of diverse backgrounds walking together, one of them with a raised fist",
  },

  secaoEixos: {
    sobretitulo: "Art. 4 of Law No. 4,168/2023",
    titulo: "Thematic axes",
    descricaoComAno: (ano: number) =>
      `Distribution of the OSG planned amount across the six axes defined in the law, in financial year ${ano}.`,
    descricaoSemAno:
      "The six axes defined by the law to organise the Gender-Responsive Budget.",
    doTotal: (pct: string) => `${pct} of the total`,
    funcoes: "Functions",
  },

  baseLegal: {
    sobretitulo: "Legal instruments",
    titulo: "The legal basis of the OSG in Acre",
    descricao:
      "Laws, decrees and planning instruments that mention women, gender or the Gender-Responsive Budget itself. Click the number to open the full text in the State legislation repository.",
    buscarPlaceholder: "Search by number, summary or agency",
    buscarAria: "Search legal instruments",
    contagemBusca: (n: number, total: number) =>
      `${n} of ${conta(total, "record", "records")}`,
    contagemTipo: (total: number, tipo: string) =>
      `${conta(total, "record", "records")} in ${/^[A-Z][^A-Z]*$/.test(tipo) ? tipo.toLowerCase() : tipo}`,
    orgao: "Agency: ",
    metas: "Targets and priorities",
    mostrarTodos: (n: number) => `Show all ${n}`,
    nenhum: "No legal instrument found for this search.",
    tipos: {
      lei_ordinaria: "Ordinary laws",
      decreto: "Decrees",
      estrutura: "Administrative structure",
      ppa: "Multi-Year Plan (PPA)",
      ldo: "Budget Guidelines Law (LDO)",
      loa: "Annual Budget Law (LOA)",
    },
  },

  relatorios: {
    sobretitulo: "Publications",
    titulo: "Reports and manuals",
    descricao:
      "Documents published by SEPLAN on the Gender-Responsive Budget of the State of Acre.",
    capaAlt: (titulo: string) => `Cover of ${titulo}`,
    abrirPdf: "Open PDF (in Portuguese)",
    notaFutura:
      "OSG execution in 2026 will be published in the next edition of the report, after the financial year closes.",
    itens: {
      "osg-2026": {
        titulo: "OSG Report 2026",
        descricao:
          "Budget execution in 2025, planned amount for 2026 and actions proposed for 2027, with analyses by category, thematic axis, budget function and implementing agency, plus the municipal ranking on the situation of women in Acre. Annex to the 2027 Annual Budget Bill (PLOA).",
      },
      "osg-2025": {
        titulo: "OSG Report 2025",
        descricao:
          "Budget execution in 2024 and forecast for 2025, with analyses by category, thematic axis, budget function and implementing unit, plus a closer look at the Security axis.",
      },
      "osg-2024": {
        titulo: "OSG Report 2024",
        descricao:
          "First Gender-Responsive Budget report of the State of Acre: consolidated assessment of spending on policies for women in the 2024 Annual Budget Law.",
      },
      guia: {
        titulo: "OSG Implementation Guidance",
        descricao:
          "Legal foundations, concepts, implementation stages, spending classification matrix and monitoring indicators — reference material for implementing agencies.",
      },
    },
  },

  noticias: {
    sobretitulo: "Acre News Agency",
    titulo: "News about the OSG",
    descricao:
      "Official news stories on the Gender-Responsive Budget published by the Acre News Agency (Agência de Notícias do Acre), in Portuguese.",
    lerMateria: "Read the full story (in Portuguese)",
    foto: (autoria: string) => `Photo: ${autoria}`,
    anterior: "Previous stories",
    proxima: "Next stories",
  },

  rodape: {
    chamadaTitulo: "Explore the OSG data",
    chamadaTexto:
      "Filter by financial year, axis, category and implementing agency; see the outputs of each appropriation and export the current selection to XLSX or PDF.",
    acessarPainel: "Open the interactive dashboard",
    apuracao:
      "Assessment conducted by the Gender-Responsive Budget Assessment Committee (COSG) and systematised by the Department of Budget Studies and Planning (DEPPO) of SEPLAN.",
    linksAria: "Institutional links",
    institucional: "Institutional",
    outrosOrcamentos: "Other thematic budgets",
    links: {
      seplan: "SEPLAN Acre",
      relatorioOsg: "OSG Report on the SEPLAN website",
      semulher: "State Secretariat for Women",
      legislacao: "Acre State Legislation",
      diario: "State Official Gazette",
    },
    orcamentos: {
      ocad: "Child and Adolescent Budget",
      orclima: "Climate Budget",
    },
    equipeSigla: "DEPPO/SEPLAN Team",
    equipeOrgao: "Department of Budget Studies and Planning — DEPPO/SEPLAN",
    coordenacao: "Coordination",
    equipeTecnica: "Technical team",
    cargos: {
      gestor: "Public Policy Manager",
      economista: "Economist",
      especialista: "Executive Specialist – Administration",
    },
    governo:
      "Government of the State of Acre · State Secretariat for Planning — SEPLAN",
    endereco:
      "Av. Getúlio Vargas, 232 – Centro – Rio Branco – Acre – CEP (postcode): 69900-060 – Palácio das Secretarias – Tel.",
    areaRestrita: "Restricted area",
  },

  metodologia: [
    {
      titulo: "What the columns show",
      texto:
        "The dashboard columns show the portion attributed to the OSG, not the budget of the whole appropriation.",
    },
    {
      titulo: "Where to see the appropriation",
      texto:
        "Opening a row in the detailed table shows the initial and revised appropriation of the budget action, taken from the Detailed Expenditure Schedule (QDD), and how much of it was attributed to the OSG.",
    },
    {
      titulo: "How the percentage is calculated",
      texto:
        "The percentage is calculated on the initial appropriation in the Annual Budget Law (LOA), because OSG attribution is a planning figure; for parliamentary amendments, which enter the law with a zero appropriation, the base is the revised appropriation.",
    },
    {
      titulo: "When a note appears",
      texto:
        "When the planned amount exceeds the initial appropriation, the percentage gives way to a note stating whether the appropriation was supplemented during the financial year or whether the record needs checking.",
    },
  ],

  notaEmApuracao: {
    titulo: "Execution still being compiled",
    texto:
      "The planned amount for this financial year comes from the budget law and is fixed. " +
      "The verified expenditure is not: it is a partial cumulative figure for the current year and will " +
      "keep rising until the year closes. For that reason it is not shown here — comparing it " +
      "with the execution of financial years already closed would make the current year look " +
      "worse than it will end up.",
  },

  referencias: {
    eixos: {
      "assistencia-social": {
        nome: "Social Assistance and Human Rights",
        curto: "I · Social Assist.",
        funcoes: ["social assistance", "citizenship rights"],
        descricao:
          "Social protection, shelter and the guarantee of rights — includes the network for tackling domestic violence and policies for women's autonomy.",
      },
      educacao: {
        nome: "Education",
        curto: "II · Education",
        funcoes: ["education", "culture", "sport", "leisure"],
        descricao:
          "School retention and performance of girls and women, technical and higher education, research, culture, sport and leisure.",
      },
      saude: {
        nome: "Health",
        curto: "III · Health",
        funcoes: ["health", "housing", "sanitation"],
        descricao:
          "Women's health across the whole life cycle — maternal and child care, sexual and reproductive health — as well as housing and sanitation.",
      },
      seguranca: {
        nome: "Security",
        curto: "IV · Security",
        funcoes: ["prevention", "policing", "information", "intelligence"],
        descricao:
          "Prevention of and response to gender-based violence: Patrulha Maria da Penha, specialised police stations, intelligence and training of the security forces.",
      },
      economico: {
        nome: "Economic",
        curto: "V · Economic",
        funcoes: [
          "labour relations",
          "employability",
          "employment promotion",
          "protection",
          "worker benefits",
        ],
        descricao:
          "Economic autonomy: income generation, entrepreneurship, vocational training and access to the labour market.",
      },
      governanca: {
        nome: "Governance",
        curto: "VI · Governance",
        funcoes: ["participation", "social leadership"],
        descricao:
          "Social participation and presence in decision-making spaces — councils, conferences and institutional strengthening of gender policy.",
      },
    },

    categorias: {
      1: {
        titulo: "Exclusive appropriations",
        regra: "100% of the amount",
        apropriacao: "100% of the amount approved in the LOA",
        descricao:
          "Appropriations whose outputs are intended exclusively for women. As all the spending is directed at the target group, the whole amount is attributed to the OSG.",
      },
      2: {
        titulo: "Appropriations with strategic outputs",
        regra: "Specified by the agency",
        apropriacao: "Specified by the agency",
        descricao:
          "Generic, non-exclusive appropriations that contain strategic outputs for women provided for in the PPA or another planning instrument. The implementing agency itself specifies how much of the amount was attributed.",
      },
      3: {
        titulo: "Mixed-group appropriations",
        regra: "50% of the amount",
        apropriacao: "50% of the amount approved in the LOA",
        descricao:
          "Generic appropriations with outputs for women together with other groups, without an explicit forecast of the split. Half of the amount is attributed, a proportion equivalent to women's share of the population.",
      },
    },

    origemQdd: {
      "qdd-unidade": "by unit and action",
      "qdd-orgao": "by agency and action",
      "qdd-projeto": "by action (other agency)",
    },

    base: {
      emenda: "revised appropriation (parliamentary amendment)",
      inicial: "initial appropriation",
    },

    anotacao: {
      suplementada: (atualizada: string) =>
        `Planned amount above the initial LOA appropriation — the appropriation was supplemented to ${atualizada} during the financial year.`,
      aConferir:
        "Planned amount above both the initial and the revised appropriation — the record needs checking.",
      semDotacaoInicial: (atualizada: string) =>
        `The LOA allocated no initial appropriation to this action — the funds were added during the financial year, reaching ${atualizada}. Without an initial appropriation there is no base for the percentage.`,
      indisponivel: "No appropriation is recorded for this budget action.",
    },
  },

  painel: {
    titulo: "Gender-Responsive Budget Dashboard",
    carregando: "Loading the dashboard…",
    semDadosTitulo: "Dashboard without data",
    semDadosTexto: "No OSG records have been loaded yet. Import the spreadsheet at",
    gerando: "Generating…",
    toastSemDados: "There is no data in the current selection to export.",
    toastGerado: (formato: string, dotacoes: number) =>
      `${formato} file generated with ${conta(dotacoes, "appropriation", "appropriations")}.`,
    toastErro: "Could not generate the file.",
    toastForaDoFiltro: (nomes: string[], unidades: number, ano: number | null) => {
      const lista =
        nomes.length <= 3
          ? nomes.join(", ")
          : `${nomes.slice(0, 3).join(", ")} and ${nomes.length - 3} more`;
      const deUnidades = conta(unidades, "budget unit", "budget units");
      const oQue = nomes.length ? lista : deUnidades;
      const complemento = nomes.length && unidades ? ` (and ${deUnidades})` : "";
      return `${oQue}${complemento}: no appropriations in ${ano}. Removed from the filter.`;
    },
    graficoFuncaoTitulo: "Planned amount by budget function",
    graficoFuncaoSubtitulo:
      "Functional classification of expenditure, in accordance with Ordinance No. 42/1999 of the Ministry of Budget and Management (MOG), as adopted by the Technical Budget Manual (MTO).",
    graficoOrgaoTitulo: "Ten largest implementing agencies",
    graficoOrgaoSubtitulo:
      "Sum of all units of each agency, in the current selection. The breakdown by budget unit is in the table.",
    notaMetodologica: "Methodological note",
    notaExportacao:
      "The XLSX and PDF export always reproduces the selection currently applied on this screen. Source: DEPPO/SEPLAN.",
  },

  secoes: {
    visao: {
      rotulo: "Overview",
      titulo: "Overview",
      descricao:
        "Financial-year totals and the distribution of the OSG planned amount by thematic axis, category, budget function and implementing unit.",
    },
    tabela: {
      rotulo: "Detailed Table",
      titulo: "Detailed Table",
      descricao:
        "One row per appropriation, with the OSG share of the QDD appropriation. Open a row to see the attributed outputs, the budget classification and the funding sources. Exportable to XLSX and PDF.",
    },
    instrumentos: {
      rotulo: "Legal Instruments",
      titulo: "Legal Instruments",
      descricao:
        "Laws, decrees and planning instruments that mention women, gender or the Gender-Responsive Budget itself, with a link to the full text on legis.ac.gov.br.",
    },
    ods: {
      rotulo: "SDGs",
      titulo: "Sustainable Development Goals",
      descricao:
        "Alignment of the Gender-Responsive Budget with the 2030 Agenda, with the national status of each indicator and the OSG thematic axes to which it relates.",
    },
  },

  barraLateral: {
    navegacao: "Navigation",
    expandir: "Expand menu",
    recolher: "Collapse menu",
    secoesAria: "Dashboard sections",
    voltar: "Back to the site",
    fonteDados: "Data source",
    fonteDadosValor: "COSG and DEPPO/SEPLAN",
    fonteDadosCompleta: "Data source: COSG and DEPPO/SEPLAN",
  },

  filtros: {
    filtros: "Filters",
    eixo: "Axis",
    categoria: "Category",
    orgao: "Agency",
    unidade: "Unit",
    buscar: "Search",
    buscarPlaceholder: "Appropriation, output or code",
    limpar: "Clear",
  },

  multiSelect: {
    todos: "All",
    umSelecionado: "1 selected",
    selecionados: (n: number) => `${n} selected`,
    selecionarTudo: "Select all",
    limpar: "Clear",
  },

  kpis: {
    valorPlanejado: "OSG planned amount",
    liquidadoOsg: "OSG verified",
    orgaosExecutores: "Implementing agencies",
    sobreAno: (variacao: string, ano: number) => `${variacao} vs ${ano}`,
    planejadoNoExercicio: "Planned in the financial year",
    executadoNoExercicio: "Executed in the financial year",
    emApuracao: "Year still being compiled",
    liquidadoSobrePlanejado: "Verified against planned",
    entregasApropriadas: (n: string) =>
      `${n} attributed ${n === "1" ? "output" : "outputs"}`,
    unidadesOrcamentarias: (n: string) => `${n} budget ${n === "1" ? "unit" : "units"}`,
  },

  graficos: {
    semDados: "No data in the current selection.",
    liquidadoEmApuracao: "Verified expenditure: financial year still being compiled",
    variacaoAnual: "Annual change",
    porEixo: {
      tituloApurando: "Planned amount by thematic axis",
      titulo: "Execution by thematic axis",
      subtituloApurando:
        "OSG planned amount in each axis, in the order set by Law No. 4,168/2023. Verified expenditure is not shown while the execution of the financial year has not closed.",
      subtitulo:
        "OSG planned amount and verified expenditure in each axis, in the order set by Law No. 4,168/2023.",
    },
    porCategoria: {
      titulo: "Composition by category",
      subtitulo:
        "The category defines how much of each appropriation is attributed to the OSG: in full, as specified by the agency, or half.",
      doOsgNoRecorte: (pct: string) => `${pct} of the OSG in the current selection`,
    },
    evolucao: {
      titulo: "Trend across financial years",
      subtitulo:
        "Ignores the financial year filter and keeps the others. Each year has its own " +
        "budget law, so the amounts cannot be added together.",
      semLiquidado: (anos: string[]) =>
        ` No verified expenditure for ${anos.join(" and ")}: execution has not yet closed.`,
      variacaoAria: "Show annual percentage change on the chart",
      semBase: "no base",
      tituloTrecho: (serie: string, texto: string, ano: string, anterior: string) =>
        `${serie}: ${texto} in ${ano} compared with ${anterior}`,
    },
    dotacoesPorEixo: {
      titulo: "Appropriations by axis across financial years",
      subtituloIndisponivel: "Comparison unavailable: only one financial year is loaded.",
      precisaMaisDeUm: "More than one financial year is needed to make a comparison.",
      subtitulo:
        "How many appropriations each axis comprised in each financial year. Ignores the financial year filter and keeps the others.",
      omitidos: (exibidos: number, omitidos: number) =>
        ` Shows the ${exibidos} most recent financial years; ${
          omitidos === 1
            ? "one older financial year was left out"
            : `${omitidos} older financial years were left out`
        }.`,
      variacaoAria: "Show annual change in appropriations on the chart",
      dotacao: plural("appropriation", "appropriations"),
    },
  },

  tabela: {
    nenhuma: "No appropriation matches the selected filters.",
    titulo: "Detailed appropriations",
    resumo: (n: number, apurando: boolean) =>
      `${conta(n, "appropriation", "appropriations")} · click to see the attributed outputs` +
      (apurando
        ? " · verified expenditure and execution hidden until the financial year closes"
        : ""),
    ordenarPor: "Sort by",
    ordens: {
      aprop: "Highest planned amount",
      liq: "Highest verified expenditure",
      execucao: "Highest execution rate",
      orgao: "Agency (A-Z)",
    },
    colunas: {
      orgao: "Agency",
      aplicacao: "Programmed use",
      eixo: "Axis",
      valorPlanejado: "OSG planned amount",
      liquidado: "Verified",
      execucao: "Execution rate",
    },
    emApuracao: "being compiled",
    recolherEntregas: "Hide outputs",
    verEntregas: "View outputs",
    funcao: "Function: ",
    programa: "Programme: ",
    orgao: "Agency: ",
    unidade: "Unit: ",
    unidadeNaoIdentificada: "not identified in the QDD",
    entregaNaoDescrita: "Output not described in the spreadsheet",
    municipio: (m: string) => `Municipality: ${m}`,
    publico: (p: string) => `Target group: ${p}`,
    rateado: "split equally",
    rateadoExplicacao:
      "The report gives the amount at appropriation level; here it has been divided equally among the outputs.",
    liquidadoValor: (v: string) => `verified ${v}`,
    semEntregas:
      "This appropriation was attributed without a description of outputs in the source spreadsheet.",
    fontes: {
      titulo: "Funding sources of the appropriation",
      nota: (n: number) =>
        `(${n === 1 ? "single source" : `${n} sources`}) — amounts for the whole appropriation, from the QDD; the OSG amount is not split by source.`,
      deOutroOrgao:
        "This budget action has no record of its own in this agency's QDD. The sources below are those of the agency that implements the same action.",
      naoInformada: "Source not stated in the QDD",
      inicial: "initial",
      atualizada: "revised",
      liquidado: "verified",
    },
    participacao: {
      rotulo: "OSG share of the appropriation:",
      daBase: (base: string) => `of the ${base}`,
      planejado: (v: string) => `Planned: ${v}.`,
      dotacaoInicial: "Initial appropriation",
      atualizada: "revised",
      liquidadoDaDotacao: "verified expenditure of the appropriation",
      doOsg: "of the OSG",
      origemQdd: "QDD",
      origemPlanilha: "OSG spreadsheet",
      emenda: {
        antes:
          "Parliamentary amendment: enters the budget law with a zero initial appropriation and only receives funds after the work plan is allocated. The planned amount above is the ",
        destaque: "revised appropriation",
        depois:
          " in the QDD, not the amount stated in the financial year's report — which is always zero for amendments.",
      },
    },
  },

  ods: {
    resumo: {
      mapeados: "Mapped indicators",
      mapeadosNota: "Matching the filters",
      contemplados: "SDGs covered",
      contempladosNota: "With at least one indicator",
      produzidos: "Indicators produced",
      produzidosNota: "Data available on ODS Brasil",
      pendentes: "Under review or no data",
      pendentesNota: "Indicators not yet produced",
    },
    eixo: "Axis",
    todos: "All",
    situacao: "Status",
    todas: "All",
    buscarPlaceholder: "Search by SDG, code or indicator text",
    buscarAria: "Search SDG indicators",
    objetivoAria: (numero: number, titulo: string, n: number) =>
      `SDG ${numero}: ${titulo}, ${conta(n, "mapped indicator", "mapped indicators")}`,
    objetivoTitulo: (numero: number, titulo: string) => `SDG ${numero}: ${titulo}`,
    objetivoCabecalho: (numero: number, titulo: string) => `SDG ${numero} · ${titulo}`,
    instrucao:
      "Select one or more goals to display the related indicators. The number in the corner of each block shows how many were linked to the OSG.",
    noRecorte: (n: string) => `${n} ${n === "1" ? "indicator" : "indicators"} in the current selection`,
    nenhum: "No indicator matches the selected filters.",
    criterioTitulo: "Mapping criterion.",
    criterioTexto:
      "All 14 indicators of SDG 5 were linked. For the other goals, the selection starts from the gender-sensitive indicators defined by the UN, incorporates national updates and SDG 18, and relates them to the six axes of State Law No. 4,168/2023. An indicator may appear in more than one axis.",
    consultadas: (data: string) => `Status and wording consulted on ${data} via the`,
    portal: "ODS Brasil portal",
    referenciaGenero: "Gender reference:",
    quadroOnu: "UN Statistics Division framework",
    indicador: (codigo: string) => `Indicator ${codigo}`,
    status: {
      produzido: "Produced",
      "em-analise": "Under review/development",
      "sem-dados": "No data",
      "sem-metodologia": "No global methodology",
      "nao-se-aplica": "Not applicable to Brazil",
    },
  },

  exportacao: {
    nomeArquivo: (ano: number | null, data: string, extensao: string) =>
      `osg-acre-${ano ?? "all"}-${data}-en.${extensao}`,
    filtros: {
      exercicio: "Financial year",
      eixos: "Axes",
      categorias: "Categories",
      orgaos: "Agencies",
      unidades: "Budget units",
      busca: "Search",
      todos: "all",
      todas: "all",
    },
    autor: "SEPLAN/AC — Gender-Responsive Budget",
    abas: {
      dotacoes: "Appropriations",
      entregas: "Outputs",
      fontes: "Funding sources",
      recorte: "Current selection",
    },
    colunas: {
      ano: "Financial year",
      orgaoCodigo: "Agency (code)",
      orgaoNome: "Agency",
      unidadeCodigo: "Unit (code)",
      unidadeNome: "Unit",
      projeto: "Project/Activity",
      aplicacao: "Programmed use",
      funcaoCodigo: "Function (code)",
      funcaoNome: "Function",
      programaCodigo: "Programme (code)",
      programaNome: "Programme",
      subfuncao: "Sub-function",
      eixo: "OSG axis (Law No. 4,168/2023)",
      eixoPpa: "PPA axis",
      categoria: "Category",
      ponderador: "Weighting factor",
      planejadoOrigem: "Origin of planned amount",
      fontes: "Funding sources",
      aprop: "OSG planned amount",
      liq: "OSG verified expenditure",
      execucao: "Execution rate (%)",
      dotInicial: "Initial appropriation",
      dotAtualizada: "Revised appropriation",
      dotLiquidado: "Verified expenditure of the appropriation",
      peso: "OSG share of the appropriation (%)",
      baseRotulo: "Basis of the percentage",
      dotFonte: "Source of the appropriation data",
      anotacao: "Note",
      situacao: "Execution status",
      entrega: "Attributed output",
      descricao: "Output description",
      origemValor: "Origin of the amount",
      municipio: "Municipality",
      publico: "Beneficiary group",
      fonteCodigo: "Funding source (code)",
      fonteNome: "Funding source",
      inicialFonte: "Initial appropriation (source)",
      atualizadaFonte: "Revised appropriation (source)",
      liquidadoFonte: "Verified expenditure (source)",
      participacaoFonte: "Share of the appropriation (%)",
      casamentoQdd: "QDD match",
      item: "Item",
      valor: "Value",
    },
    valores: {
      origemEmenda: "revised appropriation (parliamentary amendment)",
      origemRelatorio: "report",
      fonteQdd: "QDD",
      fontePlanilha: "OSG spreadsheet",
      fonteNaoInformada: "not stated",
      fonteNaoInformadaQdd: "not stated in the QDD",
      situacaoApuracao: "Execution still being compiled",
      situacaoEncerrado: "Financial year closed",
      discriminado: "itemised",
      rateio: "equal split of the appropriation",
    },
    resumo: {
      fonte: "Source",
      fonteValor: "DEPPO/SEPLAN — Gender-Responsive Budget",
      geradoEm: "Generated on",
      parametros: "Selection parameters",
      totais: "Selection totals",
      valorPlanejado: "OSG planned amount",
      liquidado: "OSG verified expenditure",
      execucao: "Execution rate",
      situacao: "Execution status",
      dotacoes: "Appropriations",
      entregas: "Attributed outputs",
      orgaos: "Implementing agencies",
      unidades: "Budget units",
      notaMetodologica: "Methodological note",
      equipe: "Team",
      coordenacao: "Coordination",
      equipeTecnica: "Technical team",
    },
    notasArquivo: [
      {
        titulo: "About the funding sources",
        texto:
          'Funding source describes the whole budget action, not the portion attributed to the OSG — the source spreadsheet does not split the OSG amount by source, and nothing here estimates such a split. An appropriation usually has several sources. The amounts by source are in the "Funding sources" sheet and come from the QDD.',
      },
      {
        titulo: "About the two axes",
        texto:
          'The "OSG axis" column shows the six axes in Art. 4 of State Law No. 4,168/2023, which organise the Gender-Responsive Budget and are the axes used in the dashboard. The "PPA axis" column shows the thematic axis of the Multi-Year Plan to which the programme belongs. They are different classifications that share the same name.',
      },
      {
        titulo: "About the appropriation columns",
        texto:
          "Initial appropriation, revised appropriation and verified expenditure of the appropriation describe the whole budget action, not the OSG portion. When two appropriations in the selection belong to the same action, the value is repeated on both rows — so these columns are left out of the total row and must not be summed.",
      },
      {
        titulo: 'About the "Origin of the amount" column',
        texto:
          'From 2026 the source report gives the planned amount at appropriation level, and itemises it by output only for category 2 appropriations. For the others, the amount of each output is the appropriation amount divided by the number of outputs — marked as "equal split of the appropriation". The sum of the outputs returns the appropriation amount to the cent in either case.',
      },
      {
        titulo: 'About the "Origin of planned amount" column',
        texto:
          'Shows where the planned amount of the appropriation came from. "Report" is the normal case — the figure was assessed by the Committee. "Revised appropriation (parliamentary amendment)" marks parliamentary amendments: they enter the budget law with a zero initial appropriation and only receive funds once the work plan is allocated, so the financial year\'s report records them as zero and the amount is recovered from the revised appropriation in the QDD. Because the QDD changes during the financial year, this amount follows the date of the latest import.',
      },
      {
        titulo: "About the weighting factor",
        texto:
          "This is the attribution factor of the category: 1 for category 1 and 0.5 for category 3. It is blank for category 2, where there is no factor — there the implementing agency itself specifies how much of the appropriation was attributed. The planned amount already arrives weighted from the source; the weighting factor is in the spreadsheet for checking, not to be applied again.",
      },
    ],
    pdf: {
      titulo: "Gender-Responsive Budget",
      departamento: "Department of Budget Studies and Planning - DEPPO/SEPLAN",
      metadados: (exercicio: string, data: string, pagina: number) =>
        `Breakdown by agency and unit    Financial year: ${exercicio}    Exported on: ${data}    Page ${pagina}`,
      rodape: "State Secretariat for Planning - SEPLAN | Government of the State of Acre",
      parametros: "Report parameters",
      unidadeNaoIdentificada: "Budget unit not identified in the QDD",
      colunas: [
        "Programmed Use",
        "Proj./Act.",
        "Axis",
        "Cat.",
        "OSG planned",
        "OSG verified",
        "Exec.",
      ],
      subtotal: (planejado: string, liquidado: string, execucao: string) =>
        ` - OSG planned: ${planejado}    Verified: ${liquidado}    Execution rate: ${execucao}`,
      totalGeral: "GRAND TOTAL",
      totalContagem: (orgaos: number, unidades: number) =>
        `(${conta(orgaos, "agency", "agencies")}, ${conta(unidades, "budget unit", "budget units")})`,
      planejadoOsg: "OSG planned",
      liquidado: "Verified",
      emApuracao: "being compiled",
      execucao: "Execution rate",
      contagem: (dotacoes: number, entregas: number) =>
        `${conta(dotacoes, "appropriation", "appropriations")} · ${conta(entregas, "attributed output", "attributed outputs")}`,
      notaMetodologica: "Methodological note",
      credito: (coordenacao: string, tecnica: string) =>
        `Coordination: ${coordenacao} | Technical team: ${tecnica}`,
    },
  },
};
