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
    mulher: {
      rotulo: "Women in Acre",
      titulo: "Women in Acre: state profile and municipal ranking",
      descricao:
        "Indicators on population, income, education, employment and violence in Acre, and the Quality of Life Index for Women in Acre (IQVM-AC) for the 22 municipalities, as published in the 2026 OSG Report.",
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

  mulher: {
    vistasAria: "Choose between state profile, ranking and indicators",
    vistas: { panorama: "State profile", ranking: "Municipal ranking", indicadores: "Indicators" },
    fonte: "Source",
    mulheres: "Women",
    homens: "Men",
    grupoIdade: (g: string) =>
      g.replace(/ anos ou mais$/, " and over").replace(/^(\d+) a (\d+) anos$/, "$1 to $2"),
    panorama: {
      mil: (n: string) => `${n},000`,
      temas: {
        perfil: "Demographic profile and households",
        educacao: "Education",
        trabalho: "Formal employment",
        violencia: "Violence against women",
      },
      fontes: {
        pnad: "IBGE, Annual Continuous PNAD household survey.",
        pnadMicro: "IBGE, Annual Continuous PNAD household survey 2025. Own calculations from microdata.",
        rais: "Ministry of Labour and Employment, RAIS 2025. Own calculations from microdata.",
        raseam: "Ministry of Women, RASEAM 2026.",
        mapa: "Municipal distribution published by the local press (2026). Municipal boundaries: IBGE (2022).",
      },
      kpis: {
        populacao: "Women in Acre",
        populacaoNota: (pct: string) => `${pct} of the population in 2025`,
        domicilios: "Households headed by women",
        domiciliosNota: (homens: string) => `${homens} are headed by men`,
        renda: "Income of up to one minimum wage",
        rendaNota: "Per capita income, households headed by women",
        emprego: "Share of formal employment",
        empregoNota: (n: string, total: string) => `${n} of ${total} employment contracts in 2025`,
        feminicidio: "Femicides per 100,000 women",
        feminicidioNota: (brasil: string) => `Highest rate in the country in 2025; Brazil: ${brasil}`,
      },
      domicilios: {
        titulo: "Head of household by sex, 2020 to 2025",
        subtitulo: "Thousands of households. The vertical scale does not start at zero.",
      },
      renda: {
        titulo: "Households with per capita income of up to one minimum wage, 2025",
        subtitulo: "Percentage of households, by sex and colour or race of the head of household.",
        grupos: {
          mulheres: "Women",
          negras: "Black women",
          naoNegras: "Non-Black women",
          homens: "Men",
        },
        nota: "Black: preta and parda in the IBGE classification. Non-Black: White, Asian and Indigenous.",
      },
      piramide: {
        titulo: "Population by sex and age group, 2025",
        subtitulo: "Thousands of people.",
      },
      escolaridade: {
        titulo: "Women by highest level of education completed, 2025",
        subtitulo: "Percentage of women aged 14 and over.",
        niveis: {
          semFundamental: "Primary education not completed",
          fundamental: "Primary education",
          medio: "Secondary education",
          superior: "Higher education",
          pos: "Postgraduate education",
        },
        nota: "The postgraduate figure is a minimum estimate: the survey does not record the previous degrees of women who are still studying.",
      },
      analfabetismo: {
        titulo: "Illiteracy rate, 2025",
        subtitulo: "Percentage by age group. The groups are cumulative.",
      },
      anosEstudo: {
        titulo: "Average years of schooling, 2025",
        subtitulo: "By age group.",
      },
      escolarizacao: {
        titulo: "School attendance rate, 2025",
        subtitulo: "Percentage attending school, at any level of education, by age group.",
      },
      ocupacoes: {
        titulo: "Occupations with the most formal employment contracts held by women, 2025",
        subtitulo: "The fifteen most frequent occupations among women.",
        ocupacao: "Occupation",
        vinculos: "Contracts held by women",
        participacao: "Share of women's contracts",
        mulheresPct: "Women in the occupation",
        remuneracao: "Average pay",
        nota: (mulheres: string, homens: string) =>
          `Average pay in formal employment is ${mulheres} for women and ${homens} for men. Averages cover only contracts with pay on record. RAIS counts contracts, not people, whether or not active on 31 December.`,
        nomes: {
          "232115": "Teacher of pedagogical subjects, secondary education",
          "411010": "Administrative assistant",
          "514320": "Cleaner",
          "521110": "Retail sales assistant",
          "411005": "Office clerk",
          "513205": "Cook",
          "142105": "Administrative manager",
          "421125": "Cashier",
          "331205": "Primary school teacher with secondary-level teaching qualification",
          "410105": "Administrative supervisor",
          "514225": "Public area cleaning and maintenance worker",
          "231305": "Science and mathematics teacher, primary education",
          "231210": "Primary school teacher with higher education (years one to four)",
          "422105": "Receptionist",
          "422310": "Telemarketing operator",
        },
      },
      feminicidioUf: {
        titulo: "Femicide rate by state, 2025",
        subtitulo: (brasil: string) => `Per 100,000 women. Brazil: ${brasil}.`,
      },
      violencia: {
        titulo: "Violence indicators, Acre and Brazil, 2025",
        subtitulo: "Rates per 100,000 women and the position of Acre among the Brazilian states.",
        indicador: "Indicator",
        brasil: "Brazil",
        posicao: "Position",
        de: (posicao: number, total: number) => `${posicao} of ${total}`,
        nomes: {
          feminicidio: "Femicide",
          tentativa: "Attempted femicide",
          estupro: "Rape",
          vulneravel: "Rape of a vulnerable person",
          tentativaHomicidio: "Attempted intentional homicide",
          homicidio: "Intentional homicide",
          ligue180: "Calls to the Ligue 180 helpline",
        },
        nota: "Ligue 180 measures demand for support, not the occurrence of violence. Rape of a vulnerable person has 26 positions because Rio de Janeiro had no published figure.",
      },
      mapa: {
        titulo: "Femicides by municipality, 2025",
        subtitulo: "Number of cases. Municipalities without a number recorded none.",
        descricao: "Map of Acre showing the number of femicides in each municipality in 2025",
        casos: (n: number) => conta(n, "case", "cases"),
        nota: "The municipal distribution adds up to 15 cases, one more than the state total of 14 in RASEAM 2026. The two counts are separate and the source does not reconcile the difference. The ranking uses Ministry of Justice data, which add up to 14 and record no case in Epitaciolândia.",
      },
    },
    ranking: {
      pontos: (n: string) => `${n} points`,
      fontes:
        "own calculations from RAIS (2025), SIM and SINASC (2024), SISCAN (2023-2025), SI-PNI/RNDS, SINAN, SINESP VDE and SEJUSP/AC (2025), School Census (2025), TSE (2024), MUNIC (2023) and IFDM (base year 2023).",
      temas: {
        geral: "Where each municipality stands",
        comparar: "Compare municipalities",
        metodologia: "How to read the index",
      },
      faixas: {
        alto: "High (60 or more)",
        medioAlto: "Medium-high (53 to 59.9)",
        medio: "Medium (47 to 52.9)",
        medioBaixo: "Medium-low (42 to 46.9)",
        critico: "Critical (below 42)",
      },
      faixasCurtas: {
        alto: "High",
        medioAlto: "Medium-high",
        medio: "Medium",
        medioBaixo: "Medium-low",
        critico: "Critical",
      },
      mapa: {
        titulo: "Position in the ranking",
        subtitulo: (media: string) =>
          `The number is the position. The average of the 22 municipalities is ${media} points, on a scale of 0 to 100.`,
        descricao: "Map of Acre showing the position and performance band of each municipality in the IQVM-AC",
      },
      regionais: "Average by region",
      perfil: {
        titulo: "Municipality profile",
        escolher: "Choose from the list or click the map",
        posicao: (n: number, total: number) => `${n} of ${total}`,
        regional: (nome: string) => `${nome} region`,
        ajuda: "Open a pillar to see its indicators. For each indicator, the score runs from 0, the worst result among the 22 municipalities, to 100, the best. The pillar score is the weighted average of these scores.",
      },
      escore: (n: string) => `score ${n}`,
      comparar: {
        medidaAria: "Measure used in the comparison",
        geral: "Overall index",
        indicador: "Break down by indicator",
        notaPilar: "Pillar score",
        descricaoGeral: "IQVM-AC, from 0 to 100 points. Colours follow the bands on the map.",
        descricaoPilar: "Pillar score, from 0 to 100 points.",
        selecionado: (nome: string, posicao: number, valor: string) =>
          `${nome}: position ${posicao}, with ${valor}`,
        verPerfil: "See profile",
        empate: "Municipalities with the same value share a position.",
      },
      tabela: {
        titulo: "See the table with the scores for all pillars",
        nome: "IQVM-AC and scores by pillar",
        posicao: "Position",
        municipio: "Municipality",
        faixa: "Band",
      },
      maiorMelhor: "Higher values are favourable.",
      menorMelhor: "Lower values are favourable.",
      noEstado: (v: string) => `For the state as a whole: ${v}.`,
      pilares: {
        trabalho: { nome: "Work, income and economic autonomy", curto: "Work" },
        saude: { nome: "Health, survival and reproductive care", curto: "Health" },
        seguranca: { nome: "Safety and protection from violence", curto: "Safety" },
        equidade: {
          nome: "Racial equity, political representation and support network",
          curto: "Equity",
        },
        desenvolvimento: { nome: "Municipal development", curto: "Development" },
      },
      indicadores: {
        remuneracao: "Average pay of women",
        razaoGenero: "Pay ratio between women and men",
        coberturaFormal: "Formal employment coverage",
        superior: "Higher education",
        creche: "Childcare coverage",
        mortalidade: "Female mortality (per 1,000)",
        citopatologico: "Cervical screening coverage",
        mamografia: "Mammography coverage",
        hpv: "HPV vaccination",
        gravidez: "Teenage pregnancy",
        feminicidio: "Femicide, completed and attempted (per 100,000)",
        parceiro: "Intimate partner violence (per 1,000)",
        mariaPenha: "Maria da Penha Law police reports (per 1,000)",
        fisica: "Physical violence (per 1,000)",
        sexual: "Sexual violence (per 1,000)",
        redeApoio: "Support network for women (0 to 100)",
        razaoRacial: "Racial pay ratio",
        vereadoras: "Women on the municipal council",
        ifdm: "General IFDM (0 to 1)",
      },
      construcao: {
        remuneracao: "Average pay across contracts held by women, including those with no pay on record.",
        razaoGenero: "Average pay of women as a percentage of that of men. Above 100%, women earn more on average.",
        coberturaFormal: "Formal contracts held by women relative to the female population.",
        superior: "Percentage of contracts held by women who completed an undergraduate degree. Master's degrees and doctorates are not counted.",
        creche: "Childcare enrolments of children aged 0 to 3 relative to the population of that age.",
        mortalidade: "Deaths of women by place of residence, per 1,000 women.",
        citopatologico: "Women aged 25 to 64 screened between 2023 and 2025, relative to the female population of that age.",
        mamografia: "Women aged 50 to 69 screened in 2024 and 2025, relative to the female population of that age.",
        hpv: "Doses given to girls aged 9 to 14 relative to the female population of that age.",
        gravidez: "Live births to mothers aged 10 to 19 relative to all live births.",
        feminicidio: "Victims of femicide and attempted femicide per 100,000 women.",
        parceiro: "Notifications in which the perpetrator was a current or former spouse or boyfriend, per 1,000 women.",
        mariaPenha: "Police reports under Federal Law No. 11,340/2006, per 1,000 women.",
        fisica: "Notifications involving physical violence, per 1,000 women.",
        sexual: "Notifications involving sexual violence, per 1,000 women.",
        redeApoio: "Sum of points: specialised support services (50), institutional structure (30) and social assistance network (20).",
        razaoRacial: "Average pay of non-White women as a percentage of that of White women. Above 100%, non-White women earn more on average.",
        vereadoras: "Women councillors elected in 2024 relative to all seats on the municipal council.",
        ifdm: "FIRJAN Municipal Development Index, covering education, health, and employment and income.",
      },
      avisos: {
        remuneracao: "Averages include contracts with no pay on record. In Epitaciolândia they are almost half of the contracts held by women, so the figure is underestimated. For the same reason, the state average is lower than in the state profile, which counts only contracts with pay on record.",
        razaoGenero: "Averages include contracts with no pay on record, which lowers the ratio in Epitaciolândia. Ratios above 100% occur in small formal labour markets and do not in themselves indicate equal pay.",
        razaoRacial: "Averages include contracts with no pay on record, which lowers the ratio in Epitaciolândia.",
        mortalidade: "Crude rate, not standardised by age. In small municipalities a few deaths change the result considerably.",
        feminicidio: "The state recorded 14 femicides and 49 attempts in 2025. With so few cases, a single one changes the rate of the smaller municipalities considerably.",
        mariaPenha: "Measures recorded reports. A low rate may reflect less access to police reporting, not less violence.",
        parceiro: "Measures notifications by health services. A low rate may reflect under-reporting, not less violence.",
        fisica: "Measures notifications by health services. A low rate may reflect under-reporting, not less violence.",
        sexual: "Measures notifications by health services. A low rate may reflect under-reporting, not less violence.",
        redeApoio: "Records structures declared by the municipal government, not their capacity or operation.",
      },
      fonteIndicador: {
        remuneracao: "RAIS 2025.",
        razaoGenero: "RAIS 2025.",
        coberturaFormal: "RAIS 2025 and 2022 Population Census.",
        superior: "RAIS 2025.",
        creche: "2025 School Census (INEP) and DATASUS population estimates.",
        mortalidade: "SIM 2024 and 2022 Population Census.",
        citopatologico: "SISCAN 2023-2025 and DATASUS population estimates.",
        mamografia: "SISCAN 2024-2025 and DATASUS population estimates.",
        hpv: "SI-PNI/RNDS 2025 and DATASUS population estimates.",
        gravidez: "SINASC 2024.",
        feminicidio: "SINESP VDE 2025 (MJSP) and 2022 Population Census.",
        parceiro: "SINAN 2025, preliminary data, and 2022 Population Census.",
        mariaPenha: "SEJUSP/AC 2025 and 2022 Population Census.",
        fisica: "SINAN 2025, preliminary data, and 2022 Population Census.",
        sexual: "SINAN 2025, preliminary data, and 2022 Population Census.",
        redeApoio: "MUNIC 2023 (IBGE).",
        razaoRacial: "RAIS 2025.",
        vereadoras: "TSE, 2024 Municipal Elections.",
        ifdm: "FIRJAN, base year 2023.",
      },
      dados: {
        escolha: "Choose the indicator",
        pilarAria: "Index pillar",
        indicadorAria: "Pillar indicator",
        peso: (pilar: string, peso: string) => `${pilar} pillar. Weight in the index: ${peso}.`,
        mapaDescricao: (nome: string) => `Map of Acre showing the result of each municipality for: ${nome}`,
        legenda: "The stronger the colour, the higher the value.",
        faixa: (de: string, ate: string) => `${de} to ${ate}`,
        municipio: "Municipality",
        estado: "Acre",
        posicao: (n: number, total: number) => `Position ${n} of ${total}, from best to worst`,
        escoreLongo: (n: string) => `Score in the index: ${n} out of 100`,
        origem: "Source figures",
        servicos: (nome: string) => `Structures declared by the municipal government: ${nome}`,
        tem: "Available",
        naoTem: "Not available",
        pontos: (n: number) => `${n} points`,
        tabela: "Data for the 22 municipalities",
        tabelaNota: "From best to worst result. Click a municipality to see it on the map.",
        valor: "Result",
        escore: "Score",
        baixar: "Download all data (Excel)",
        baixando: "Generating file…",
        erroBaixar: "The file could not be generated. Please try again.",
        componentes: {
          remuneracao: ["Contracts held by women", "Contracts with pay on record"],
          razaoGenero: ["Average pay of women", "Average pay of men"],
          coberturaFormal: ["Contracts held by women", "Female population"],
          superior: ["Contracts held by women with an undergraduate degree", "Contracts held by women"],
          creche: ["Childcare enrolments, up to age 3", "Children aged 0 to 3"],
          mortalidade: ["Deaths of women", "Female population"],
          citopatologico: ["Women screened", "Women aged 25 to 64"],
          mamografia: ["Women screened", "Women aged 50 to 69"],
          hpv: ["Doses given", "Girls aged 9 to 14"],
          gravidez: ["Live births to mothers aged 10 to 19", "All live births"],
          feminicidio: ["Femicides", "Attempted femicides", "Female population"],
          parceiro: ["Notifications", "Female population"],
          mariaPenha: ["Police reports", "Female population"],
          fisica: ["Notifications", "Female population"],
          sexual: ["Notifications", "Female population"],
          redeApoio: ["Specialised services (up to 50)", "Institutional structure (up to 30)", "Social assistance (up to 20)"],
          razaoRacial: ["Average pay of non-White women", "Average pay of White women"],
          vereadoras: ["Women councillors elected", "Council seats"],
          ifdm: ["Education", "Health", "Employment and income"],
        },
        blocos: {
          especializada: "Specialised services",
          institucional: "Institutional structure",
          socioassistencial: "Social assistance network",
        },
        estruturas: {
          deam: "Women's police station",
          casa_abrigo: "Shelter",
          ceam_niam: "Women's support centre",
          servico_violencia_sex: "Sexual violence support service",
          centro_integrado: "Integrated support centre",
          unidade_movel: "Mobile unit",
          casa_de_passagem: "Transitional housing",
          organismo_executivo: "Municipal body for women's policies",
          conselho_direitos: "Women's rights council",
          plano_municipal: "Municipal plan for women's policies",
          creas: "CREAS (specialised social assistance centre)",
          cras: "CRAS (social assistance centre)",
        },
        planilha: {
          arquivo: "iqvm-ac-2025-indicators.xlsx",
          abas: { resultados: "Results", escores: "Scores", origem: "Source figures", rede: "Support network", dicionario: "Dictionary" },
          codigo: "IBGE code",
          regional: "Region",
          posicao: "Position in the ranking",
          pilar: "Pillar",
          indicador: "Indicator",
          componente: "Source figure",
          valor: "Value",
          peso: "Weight in the index (%)",
          construcao: "How it is calculated",
          sentido: "Direction",
          fonte: "Source",
          aviso: "Note",
        },
      },
      pesos: { titulo: "See the pillars, the 19 indicators and the weights" },
      leitura: {
        itens: [
          {
            titulo: "Scores are relative",
            texto:
              "They compare the 22 municipalities with one another and do not measure the distance to a target. Zero in an indicator means the worst result in Acre, not the absence of public policy.",
          },
          {
            titulo: "Reference years vary",
            texto:
              "The data range from 2022 to 2025, according to the latest release of each source. The 2025 SINAN data are preliminary.",
          },
          {
            titulo: "Records are not occurrences",
            texto:
              "The violence data measure the cases that reach health services and the police. A low rate may reflect under-reporting.",
          },
          {
            titulo: "Small municipalities fluctuate more",
            texto:
              "With only a few thousand women, a handful of cases changes the rate considerably from one year to the next.",
          },
          {
            titulo: "Pay in municipalities with incomplete records",
            texto:
              "Average pay includes contracts with no amount on record, which lowers it. In Epitaciolândia they are almost half of the contracts held by women.",
          },
        ],
      },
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
