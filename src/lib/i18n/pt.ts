import type { SecaoId } from "@/components/painel/secoes";
import type { StatusIndicadorOds } from "../ods";
import type { EixoSlug } from "../referencias";
import type { TipoLei } from "../types";

/**
 * Textos do site e do painel em português — a fonte da verdade.
 *
 * `en.ts` tem o tipo deste objeto (`Dicionario`), então qualquer chave que entre
 * aqui e não entre lá quebra o `tsc`. Textos com número ou plural são funções,
 * para cada idioma montar a frase na sua própria ordem.
 *
 * Ficam fora daqui, de propósito, os dados que vêm do banco e são nome próprio
 * ou texto livre: órgãos, unidades, aplicação programada, entregas, programas
 * do PPA, ementas das leis e o nome das pessoas da equipe. Esses aparecem como
 * a fonte os escreve, nos dois idiomas.
 *
 * Fontes dos textos institucionais: Lei nº 4.168/2023, Guia Orientativo para
 * Implantação do OSG e Relatórios OSG 2024 e 2025. Revisão pela SEPLAN e pela
 * SEMULHER — os textos ficam aqui, e não espalhados no JSX, por isso.
 */

type Plural = (n: number) => string;

const plural = (um: string, varios: string): Plural => (n) => (n === 1 ? um : varios);

export const pt = {
  meta: {
    siteTitulo: "Orçamento Sensível ao Gênero — Acre",
    siteModelo: "%s · OSG Acre",
    siteDescricao:
      "Acompanhamento da execução do Orçamento Sensível ao Gênero do Estado do Acre, instituído pela Lei nº 4.168, de 6 de setembro de 2023.",
    ogDescricao:
      "Painel público de acompanhamento das dotações do Estado do Acre com entregas destinadas às mulheres.",
    ogLocale: "pt_BR",
    painelTitulo: "Painel interativo",
    painelDescricao:
      "Filtre por exercício, eixo, categoria e órgão executor as dotações do Orçamento Sensível ao Gênero do Estado do Acre.",
  },

  comum: {
    logoAlt: "SEPLAN — Secretaria de Estado de Planejamento do Acre",
    abreNovaAba: "(abre em nova aba)",
    planejado: "Planejado",
    liquidado: "Liquidado",
    execucao: "Execução",
    dotacoes: "Dotações",
    exercicio: "Exercício",
    categoria: (n: number | string) => `Categoria ${n}`,
    eixo: (romano: string) => `Eixo ${romano}`,
    mostrarMais: (n: number, restantes: number) =>
      `Mostrar mais ${n} de ${restantes} restantes`,
  },

  cabecalho: {
    navegacao: {
      sobre: "Sobre",
      eixos: "Eixos",
      baseLegal: "Base legal",
      relatorios: "Relatórios",
      noticias: "Notícias",
    },
    paginaInicial: "Página inicial",
    acessarPainel: "Acessar painel",
    abrirMenu: "Abrir menu",
    fecharMenu: "Fechar menu",
  },

  hero: {
    chapeu: "Orçamentos temáticos do Acre",
    titulo: "Orçamento Sensível ao Gênero",
    subtitulo:
      "Acompanhamento das dotações do Estado do Acre com entregas destinadas às mulheres, instituído pela Lei nº 4.168, de 6 de setembro de 2023.",
    acessarPainel: "Acessar painel interativo",
    relatoriosPublicados: "Relatórios publicados",
    emApuracao: "Em apuração",
    executado: (pct: string) => `${pct} executado`,
    ilustracaoAlt:
      "Ilustração de cinco mulheres de perfis diversos com as mãos unidas ao centro, entre folhagens",
  },

  sobre: {
    leiRotulo: "Lei nº 4.168/2023",
    leiAria: "Abrir a Lei nº 4.168/2023 no Portal da Legislação do Estado do Acre",
    titulo: "O que é o Orçamento Sensível ao Gênero?",
    paragrafos: [
      "O Orçamento Sensível ao Gênero (OSG) é uma metodologia de planejamento e execução orçamentária que incorpora a perspectiva de gênero para garantir equidade na alocação de recursos e na implementação das políticas públicas.",
      "O Acre instituiu o OSG pela Lei nº 4.168, de 6 de setembro de 2023, e a apuração é coordenada pelo Comitê de Apuração do Orçamento Sensível ao Gênero (COSG), criado pelo Decreto nº 11.394, de 5 de janeiro de 2024, que reúne a Vice-Governadoria, a Secretaria de Estado da Mulher, a Secretaria de Estado de Planejamento e outros órgãos estratégicos.",
    ],
    /** `negativo` decide o ícone (X ou visto); antes saía de `startsWith("Não")`. */
    naoE: [
      { texto: "Não é um orçamento separado para mulheres.", negativo: true },
      { texto: "Não implica aumento automático de gastos.", negativo: true },
      {
        texto: "Torna visível o impacto diferenciado das políticas sobre mulheres e homens.",
        negativo: false,
      },
    ],
    comoApuraTitulo: "Como uma dotação entra no OSG",
    comoApura:
      "Cada dotação do orçamento estadual é triada por palavras-chave, discutida com o órgão executor e enquadrada em uma das três categorias abaixo. A categoria define quanto do valor da dotação é apropriado ao OSG.",
    apropriacao: "Apropriação:",
    ilustracaoAlt:
      "Ilustração de cinco mulheres de perfis diversos caminhando juntas, uma delas com o punho erguido",
  },

  secaoEixos: {
    sobretitulo: "Art. 4º da Lei nº 4.168/2023",
    titulo: "Eixos temáticos",
    descricaoComAno: (ano: number) =>
      `Distribuição do valor planejado do OSG pelos seis eixos definidos na lei, no exercício de ${ano}.`,
    descricaoSemAno:
      "Os seis eixos definidos pela lei para organizar o Orçamento Sensível ao Gênero.",
    doTotal: (pct: string) => `${pct} do total`,
    funcoes: "Funções",
  },

  baseLegal: {
    sobretitulo: "Instrumentos legais",
    titulo: "A base legal do OSG no Acre",
    descricao:
      "Leis, decretos e instrumentos de planejamento que citam mulheres, gênero ou o próprio Orçamento Sensível ao Gênero. Clique no número para abrir o texto integral no repositório de legislação do Estado.",
    buscarPlaceholder: "Buscar por número, ementa ou órgão",
    buscarAria: "Buscar instrumento legal",
    contagemBusca: (n: number, total: number) => `${n} de ${total} registros`,
    contagemTipo: (total: number, tipo: string) =>
      `${total} registros em ${tipo.toLowerCase()}`,
    orgao: "Órgão: ",
    metas: "Metas e prioridades",
    mostrarTodos: (n: number) => `Mostrar todos os ${n}`,
    nenhum: "Nenhum instrumento encontrado para esta busca.",
    tipos: {
      lei_ordinaria: "Leis ordinárias",
      decreto: "Decretos",
      estrutura: "Estrutura da administração",
      ppa: "Plano Plurianual",
      ldo: "Lei de diretrizes orçamentárias",
      loa: "Lei orçamentária anual",
    } as Record<TipoLei, string>,
  },

  relatorios: {
    sobretitulo: "Publicações",
    titulo: "Relatórios e manuais",
    descricao:
      "Documentos publicados pela SEPLAN sobre o Orçamento Sensível ao Gênero do Estado do Acre.",
    capaAlt: (titulo: string) => `Capa do ${titulo}`,
    abrirPdf: "Abrir PDF",
    notaFutura:
      "A execução do OSG em 2026 será publicada na próxima edição do relatório, após o encerramento do exercício.",
    /**
     * Título e descrição de cada publicação, pela chave de `RELATORIOS`
     * (`conteudo.ts`). Os PDFs em si não são traduzidos: são os documentos
     * oficiais, publicados em português.
     */
    itens: {
      "osg-2026": {
        titulo: "Relatório OSG 2026",
        descricao:
          "Execução orçamentária de 2025, valor planejado para 2026 e ações previstas para 2027, com análises por categoria, eixo temático, função orçamentária e órgão executor, além do ranking municipal da mulher acreana. Anexo da PLOA 2027.",
      },
      "osg-2025": {
        titulo: "Relatório OSG 2025",
        descricao:
          "Execução orçamentária de 2024 e previsão para 2025, com análises por categoria, eixo temático, função orçamentária e unidade executora, além do recorte do eixo Segurança.",
      },
      "osg-2024": {
        titulo: "Relatório OSG 2024",
        descricao:
          "Primeiro relatório do Orçamento Sensível ao Gênero do Estado do Acre: consolidação da apuração dos gastos com políticas para as mulheres na Lei Orçamentária de 2024.",
      },
      guia: {
        titulo: "Guia Orientativo para Implantação do OSG",
        descricao:
          "Fundamentação legal, conceitos, etapas de implantação, matriz de classificação de gastos e indicadores de monitoramento — material de referência para os órgãos executores.",
      },
    },
  },

  noticias: {
    sobretitulo: "Agência de Notícias do Acre",
    titulo: "Notícias sobre o OSG",
    descricao:
      "Histórico de matérias oficiais sobre o Orçamento Sensível ao Gênero publicadas na Agência de Notícias do Acre.",
    lerMateria: "Ler matéria completa",
    foto: (autoria: string) => `Foto: ${autoria}`,
    anterior: "Notícias anteriores",
    proxima: "Próximas notícias",
  },

  rodape: {
    chamadaTitulo: "Explore os dados do OSG",
    chamadaTexto:
      "Filtre por exercício, eixo, categoria e órgão executor; veja as entregas de cada dotação e exporte o recorte em XLSX ou PDF.",
    acessarPainel: "Acessar painel interativo",
    apuracao:
      "Apuração conduzida pelo Comitê de Apuração do Orçamento Sensível ao Gênero (COSG) e sistematizada pelo Departamento de Estudos e Planejamento Orçamentário da SEPLAN.",
    linksAria: "Links institucionais",
    institucional: "Institucional",
    outrosOrcamentos: "Outros orçamentos temáticos",
    links: {
      seplan: "SEPLAN Acre",
      relatorioOsg: "Relatório OSG no site da SEPLAN",
      semulher: "Secretaria de Estado da Mulher",
      legislacao: "Legislação do Estado do Acre",
      diario: "Diário Oficial do Estado",
    },
    orcamentos: {
      ocad: "Orçamento Criança e Adolescente",
      orclima: "Orçamento Climático",
    },
    equipeSigla: "Equipe DEPPO/SEPLAN",
    equipeOrgao: "Departamento de Estudos e Planejamento Orçamentário — DEPPO/SEPLAN",
    coordenacao: "Coordenação",
    equipeTecnica: "Equipe técnica",
    /** Cargos da equipe, pela chave usada em `EQUIPE_DEPPO` (`conteudo.ts`). */
    cargos: {
      gestor: "Gestor de Políticas Públicas",
      economista: "Economista",
      especialista: "Especialista Executiva – Administração",
    },
    governo: "Governo do Estado do Acre · Secretaria de Estado de Planejamento — SEPLAN",
    endereco:
      "Av. Getúlio Vargas, 232 – Centro – Rio Branco – Acre – CEP: 69900-060 – Palácio das Secretarias – Fone",
    areaRestrita: "Área restrita",
  },

  /**
   * A nota metodológica em suas quatro ideias, cada uma com o título da pergunta
   * que responde. Vive só no rodapé do painel, abaixo da tabela que ela explica,
   * e viaja no XLSX e no PDF.
   */
  metodologia: [
    {
      titulo: "O que as colunas mostram",
      texto:
        "As colunas do painel são a parcela apropriada ao OSG, não o orçamento da dotação inteira.",
    },
    {
      titulo: "Onde ver a dotação",
      texto:
        "Ao abrir a linha na tabela detalhada aparecem a dotação inicial e a atualizada da ação orçamentária, vindas do Quadro de Detalhamento da Despesa (QDD), e quanto delas foi apropriado ao OSG.",
    },
    {
      titulo: "Como o percentual é calculado",
      texto:
        "O percentual é calculado sobre a dotação inicial da LOA, porque a apropriação do OSG é um número de planejamento; nas emendas parlamentares, que entram na lei com dotação zerada, a base é a dotação atualizada.",
    },
    {
      titulo: "Quando aparece uma anotação",
      texto:
        "Quando o planejado supera a dotação inicial, o percentual dá lugar a uma anotação que informa se a dotação foi suplementada durante o exercício ou se o registro precisa de conferência.",
    },
  ],

  /**
   * Ressalva dos exercícios cuja execução ainda não foi encerrada. Texto único
   * para o painel, o XLSX e o PDF — três versões da mesma ressalva acabariam
   * dizendo três coisas ligeiramente diferentes sobre o mesmo número.
   */
  notaEmApuracao: {
    titulo: "Execução em apuração",
    texto:
      "O valor planejado deste exercício vem da lei orçamentária e está fechado. " +
      "O liquidado, não: é um acumulado parcial do ano em curso e ainda vai subir " +
      "até o encerramento. Por isso ele não é exibido aqui — compará-lo com a " +
      "execução de exercícios já encerrados faria o ano corrente parecer pior do " +
      "que vai terminar.",
  },

  /** Classificações fixas: eixos do OSG, categorias e rótulos derivados. */
  referencias: {
    eixos: {
      "assistencia-social": {
        nome: "Assistência Social e Direitos Humanos",
        curto: "I · Assist. Social",
        funcoes: ["assistência social", "direitos da cidadania"],
        descricao:
          "Proteção social, acolhimento e garantia de direitos — inclui a rede de enfrentamento à violência doméstica e as políticas de autonomia das mulheres.",
      },
      educacao: {
        nome: "Educação",
        curto: "II · Educação",
        funcoes: ["educação", "cultura", "desporto", "lazer"],
        descricao:
          "Permanência e desempenho escolar de meninas e mulheres, formação técnica e superior, pesquisa, cultura, esporte e lazer.",
      },
      saude: {
        nome: "Saúde",
        curto: "III · Saúde",
        funcoes: ["saúde", "habitação", "saneamento"],
        descricao:
          "Saúde da mulher em todo o ciclo de vida — atenção materno-infantil, saúde sexual e reprodutiva — além de moradia e saneamento.",
      },
      seguranca: {
        nome: "Segurança",
        curto: "IV · Segurança",
        funcoes: ["prevenção", "policiamento", "informação", "inteligência"],
        descricao:
          "Prevenção e resposta à violência de gênero: Patrulha Maria da Penha, delegacias especializadas, inteligência e capacitação das forças de segurança.",
      },
      economico: {
        nome: "Econômico",
        curto: "V · Econômico",
        funcoes: [
          "relações de trabalho",
          "empregabilidade",
          "fomento ao trabalho",
          "proteção",
          "benefícios ao trabalhador",
        ],
        descricao:
          "Autonomia econômica: geração de renda, empreendedorismo, qualificação profissional e acesso ao mercado de trabalho.",
      },
      governanca: {
        nome: "Governança",
        curto: "VI · Governança",
        funcoes: ["participação", "liderança social"],
        descricao:
          "Participação social e ocupação de espaços de decisão — conselhos, conferências e fortalecimento institucional da política de gênero.",
      },
    } as Record<EixoSlug, { nome: string; curto: string; funcoes: string[]; descricao: string }>,

    categorias: {
      1: {
        titulo: "Dotações exclusivas",
        regra: "100% do valor",
        apropriacao: "100% do valor aprovado na LOA",
        descricao:
          "Dotações cujas entregas se destinam exclusivamente às mulheres. Como todo o gasto é direcionado ao público-alvo, a apropriação no OSG é integral.",
      },
      2: {
        titulo: "Dotações com entrega estratégica",
        regra: "Discriminada pelo órgão",
        apropriacao: "Discriminada pelo órgão",
        descricao:
          "Dotações genéricas, não exclusivas, que contêm entregas estratégicas para as mulheres previstas no PPA ou em outro instrumento de planejamento. O próprio órgão executor discrimina quanto do valor foi apropriado.",
      },
      3: {
        titulo: "Dotações de público misto",
        regra: "50% do valor",
        apropriacao: "50% do valor aprovado na LOA",
        descricao:
          "Dotações genéricas com entregas para mulheres em conjunto com outros grupos, sem previsão explícita. Apropria-se metade do valor, proporção equivalente à participação das mulheres na população.",
      },
    } as Record<1 | 2 | 3, { titulo: string; regra: string; apropriacao: string; descricao: string }>,

    /** Como a dotação do QDD foi encontrada (coluna "Casamento com o QDD"). */
    origemQdd: {
      "qdd-unidade": "por unidade e ação",
      "qdd-orgao": "por órgão e ação",
      "qdd-projeto": "por ação (outro órgão)",
    },

    /** Sobre o que o percentual foi calculado. */
    base: {
      emenda: "dotação atualizada (emenda)",
      inicial: "dotação inicial",
    },

    /** Anotação que substitui o percentual quando o planejado passa da base. */
    anotacao: {
      suplementada: (atualizada: string) =>
        `Planejado acima da dotação inicial da LOA — a dotação foi suplementada para ${atualizada} durante o exercício.`,
      aConferir:
        "Planejado acima da dotação inicial e também da atualizada — o registro precisa de conferência.",
      semDotacaoInicial: (atualizada: string) =>
        `A LOA não destinou dotação inicial a esta ação — o recurso entrou durante o exercício, chegando a ${atualizada}. Sem dotação inicial não há base para o percentual.`,
      indisponivel: "Não há dotação informada para esta ação orçamentária.",
    },
  },

  painel: {
    titulo: "Painel do Orçamento Sensível ao Gênero",
    carregando: "Carregando o painel…",
    semDadosTitulo: "Painel sem dados",
    semDadosTexto: "Ainda não há registros do OSG carregados. Importe a planilha em",
    gerando: "Gerando…",
    toastSemDados: "Não há dados no recorte atual para exportar.",
    toastGerado: (formato: string, dotacoes: number) =>
      `Arquivo ${formato} gerado com ${dotacoes} dotações.`,
    toastErro: "Não consegui gerar o arquivo.",
    /**
     * Aviso de quando a troca de exercício tira do filtro órgãos e unidades que
     * não existem no ano novo. `nomes` são os órgãos retirados.
     */
    toastForaDoFiltro: (nomes: string[], unidades: number, ano: number | null) => {
      const lista =
        nomes.length <= 3
          ? nomes.join(", ")
          : `${nomes.slice(0, 3).join(", ")} e mais ${nomes.length - 3}`;
      const deUnidades = `${unidades} unidade${unidades > 1 ? "s" : ""}`;
      const oQue = nomes.length ? lista : deUnidades;
      const complemento = nomes.length && unidades ? ` (e ${deUnidades})` : "";
      return `${oQue}${complemento} sem dotações em ${ano}. Saiu do filtro.`;
    },
    graficoFuncaoTitulo: "Valor planejado por função orçamentária",
    graficoFuncaoSubtitulo:
      "Classificação funcional da despesa, conforme a Portaria MOG nº 42/1999 adotada pelo MTO.",
    graficoOrgaoTitulo: "Dez maiores órgãos executores",
    graficoOrgaoSubtitulo:
      "Soma de todas as unidades de cada órgão, no recorte selecionado. O detalhe por unidade orçamentária está na tabela.",
    notaMetodologica: "Nota metodológica",
    notaExportacao:
      "A exportação em XLSX e PDF sempre reproduz o recorte que estiver aplicado nesta tela. Fonte: DEPPO/SEPLAN.",
  },

  secoes: {
    visao: {
      rotulo: "Visão Geral",
      titulo: "Visão Geral",
      descricao:
        "Totais do exercício e a distribuição do valor planejado do OSG por eixo temático, categoria, função orçamentária e unidade executora.",
    },
    tabela: {
      rotulo: "Tabela Detalhada",
      titulo: "Tabela Detalhada",
      descricao:
        "Uma linha por dotação, com a participação do OSG sobre a dotação do QDD. Abra a linha para ver as entregas apropriadas, a classificação orçamentária e as fontes de recurso. Exportável em XLSX e PDF.",
    },
    instrumentos: {
      rotulo: "Instrumentos Legais",
      titulo: "Instrumentos Legais",
      descricao:
        "Leis, decretos e instrumentos de planejamento que citam mulheres, gênero ou o próprio Orçamento Sensível ao Gênero, com link para o texto integral no legis.ac.gov.br.",
    },
    ods: {
      rotulo: "ODS",
      titulo: "Objetivos de Desenvolvimento Sustentável",
      descricao:
        "Alinhamento do Orçamento Sensível ao Gênero à Agenda 2030, com a situação nacional de cada indicador e os eixos temáticos do OSG aos quais ele se relaciona.",
    },
  } as Record<SecaoId, { rotulo: string; titulo: string; descricao: string }>,

  barraLateral: {
    navegacao: "Navegação",
    expandir: "Expandir menu",
    recolher: "Recolher menu",
    secoesAria: "Seções do painel",
    voltar: "Voltar ao site",
    fonteDados: "Fonte dos dados",
    fonteDadosValor: "COSG e DEPPO/SEPLAN",
    fonteDadosCompleta: "Fonte dos dados: COSG e DEPPO/SEPLAN",
  },

  filtros: {
    filtros: "Filtros",
    eixo: "Eixo",
    categoria: "Categoria",
    orgao: "Órgão",
    unidade: "Unidade",
    buscar: "Buscar",
    buscarPlaceholder: "Dotação, entrega ou código",
    limpar: "Limpar",
  },

  multiSelect: {
    todos: "Todos",
    umSelecionado: "1 selecionado",
    selecionados: (n: number) => `${n} selecionados`,
    selecionarTudo: "Selecionar tudo",
    limpar: "Limpar",
  },

  kpis: {
    valorPlanejado: "Valor planejado OSG",
    liquidadoOsg: "Liquidado OSG",
    orgaosExecutores: "Órgãos executores",
    sobreAno: (variacao: string, ano: number) => `${variacao} sobre ${ano}`,
    planejadoNoExercicio: "Planejado no exercício",
    executadoNoExercicio: "Executado no exercício",
    emApuracao: "Exercício em apuração",
    liquidadoSobrePlanejado: "Liquidado sobre o planejado",
    entregasApropriadas: (n: string) => `${n} entregas apropriadas`,
    unidadesOrcamentarias: (n: string) => `${n} unidades orçamentárias`,
  },

  graficos: {
    semDados: "Sem dados no recorte atual.",
    liquidadoEmApuracao: "Liquidado: exercício em apuração",
    variacaoAnual: "Variação anual",
    porEixo: {
      tituloApurando: "Valor planejado por eixo temático",
      titulo: "Execução por eixo temático",
      subtituloApurando:
        "Valor planejado do OSG em cada eixo, na ordem definida pela Lei nº 4.168/2023. O liquidado não é exibido enquanto a execução do exercício não for encerrada.",
      subtitulo:
        "Valor planejado do OSG e valor liquidado em cada eixo, na ordem definida pela Lei nº 4.168/2023.",
    },
    porCategoria: {
      titulo: "Composição por categoria",
      subtitulo:
        "A categoria define quanto de cada dotação é apropriado ao OSG: integral, discriminado pelo órgão ou metade.",
      doOsgNoRecorte: (pct: string) => `${pct} do OSG no recorte`,
    },
    evolucao: {
      titulo: "Evolução entre exercícios",
      subtitulo:
        "Ignora o filtro de exercício e mantém os demais. Cada ano tem sua própria " +
        "lei orçamentária, por isso os valores não se somam.",
      semLiquidado: (anos: string[]) =>
        ` Sem liquidado em ${anos.join(" e ")}: a execução ainda não foi encerrada.`,
      variacaoAria: "Mostrar variação percentual anual no gráfico",
      semBase: "sem base",
      tituloTrecho: (serie: string, texto: string, ano: string, anterior: string) =>
        `${serie}: ${texto} em ${ano} em relação a ${anterior}`,
    },
    dotacoesPorEixo: {
      titulo: "Dotações por eixo entre exercícios",
      subtituloIndisponivel: "Comparativo indisponível: há apenas um exercício carregado.",
      precisaMaisDeUm: "É preciso mais de um exercício para comparar.",
      subtitulo:
        "Quantas dotações cada eixo reuniu em cada exercício. Ignora o filtro de exercício e mantém os demais.",
      omitidos: (exibidos: number, omitidos: number) =>
        ` Mostra os ${exibidos} exercícios mais recentes; ${
          omitidos === 1
            ? "um exercício mais antigo ficou de fora"
            : `${omitidos} exercícios mais antigos ficaram de fora`
        }.`,
      variacaoAria: "Mostrar variação anual de dotações no gráfico",
      dotacao: plural("dotação", "dotações"),
    },
  },

  tabela: {
    nenhuma: "Nenhuma dotação corresponde aos filtros selecionados.",
    titulo: "Dotações detalhadas",
    resumo: (n: number, apurando: boolean) =>
      `${n} dotações · clique para ver as entregas apropriadas` +
      (apurando ? " · liquidado e execução ocultos enquanto o exercício não fecha" : ""),
    ordenarPor: "Ordenar por",
    ordens: {
      aprop: "Maior valor planejado",
      liq: "Maior liquidação",
      execucao: "Maior execução",
      orgao: "Órgão (A-Z)",
    },
    colunas: {
      orgao: "Órgão",
      aplicacao: "Aplicação programada",
      eixo: "Eixo",
      valorPlanejado: "Valor planejado OSG",
      liquidado: "Liquidado",
      execucao: "Execução",
    },
    emApuracao: "em apuração",
    recolherEntregas: "Recolher entregas",
    verEntregas: "Ver entregas",
    funcao: "Função: ",
    programa: "Programa: ",
    orgao: "Órgão: ",
    unidade: "Unidade: ",
    unidadeNaoIdentificada: "não identificada no QDD",
    entregaNaoDescrita: "Entrega não descrita na planilha",
    municipio: (m: string) => `Município: ${m}`,
    publico: (p: string) => `Público: ${p}`,
    rateado: "rateado",
    rateadoExplicacao:
      "O relatório informa o valor no nível da dotação; aqui ele foi dividido igualmente entre as entregas.",
    liquidadoValor: (v: string) => `liquidado ${v}`,
    semEntregas:
      "Esta dotação foi apropriada sem descrição de entregas na planilha de origem.",
    fontes: {
      titulo: "Fontes de recurso da dotação",
      nota: (n: number) =>
        `(${n === 1 ? "fonte única" : `${n} fontes`}) — valores da dotação inteira, do QDD; o OSG não é repartido por fonte.`,
      deOutroOrgao:
        "Esta ação orçamentária não tem registro próprio no QDD deste órgão. As fontes abaixo são as do órgão que executa a mesma ação.",
      naoInformada: "Fonte não informada no QDD",
      inicial: "inicial",
      atualizada: "atualizada",
      liquidado: "liquidado",
    },
    participacao: {
      rotulo: "Participação do OSG na dotação:",
      daBase: (base: string) => `da ${base}`,
      planejado: (v: string) => `Planejado: ${v}.`,
      dotacaoInicial: "Dotação inicial",
      atualizada: "atualizada",
      liquidadoDaDotacao: "liquidado da dotação",
      doOsg: "do OSG",
      origemQdd: "QDD",
      origemPlanilha: "planilha do OSG",
      /** O parágrafo da emenda tem um trecho em destaque no meio. */
      emenda: {
        antes:
          "Emenda parlamentar: entra na lei orçamentária com dotação inicial zerada e só recebe valor depois da alocação do plano de trabalho. O planejado acima é a ",
        destaque: "dotação atualizada",
        depois:
          " do QDD, não o valor informado pelo relatório do exercício — que para as emendas é sempre zero.",
      },
    },
  },

  ods: {
    resumo: {
      mapeados: "Indicadores mapeados",
      mapeadosNota: "Correspondem aos filtros",
      contemplados: "ODS contemplados",
      contempladosNota: "Com ao menos um indicador",
      produzidos: "Indicadores produzidos",
      produzidosNota: "Dados disponíveis no ODS Brasil",
      pendentes: "Em análise ou sem dados",
      pendentesNota: "Indicadores ainda não produzidos",
    },
    eixo: "Eixo",
    todos: "Todos",
    situacao: "Situação",
    todas: "Todas",
    buscarPlaceholder: "Buscar por ODS, código ou texto do indicador",
    buscarAria: "Buscar indicador ODS",
    objetivoAria: (numero: number, titulo: string, n: number) =>
      `ODS ${numero}: ${titulo}, ${n} indicadores mapeados`,
    objetivoTitulo: (numero: number, titulo: string) => `ODS ${numero}: ${titulo}`,
    objetivoCabecalho: (numero: number, titulo: string) => `ODS ${numero} · ${titulo}`,
    instrucao:
      "Selecione um ou mais objetivos para exibir os indicadores relacionados. O número no canto de cada bloco indica quantos foram vinculados ao OSG.",
    noRecorte: (n: string) => `${n} indicadores no recorte`,
    nenhum: "Nenhum indicador corresponde aos filtros selecionados.",
    criterioTitulo: "Critério do mapeamento.",
    criterioTexto:
      "Todos os 14 indicadores do ODS 5 foram vinculados. Nos demais objetivos, o recorte parte dos indicadores sensíveis a gênero definidos pela ONU, incorpora atualizações nacionais e o ODS 18 e os relaciona aos seis eixos da Lei estadual nº 4.168/2023. Um indicador pode aparecer em mais de um eixo.",
    consultadas: (data: string) => `Situação e redação consultadas em ${data} no`,
    portal: "portal ODS Brasil",
    referenciaGenero: "Referência de gênero:",
    quadroOnu: "quadro da Divisão de Estatística da ONU",
    indicador: (codigo: string) => `Indicador ${codigo}`,
    status: {
      produzido: "Produzido",
      "em-analise": "Em análise/construção",
      "sem-dados": "Sem dados",
      "sem-metodologia": "Sem metodologia global",
      "nao-se-aplica": "Não se aplica ao Brasil",
    } as Record<StatusIndicadorOds, string>,
  },

  /** XLSX e PDF exportados da Tabela Detalhada. */
  exportacao: {
    nomeArquivo: (ano: number | null, data: string, extensao: string) =>
      `osg-acre-${ano ?? "todos"}-${data}.${extensao}`,
    filtros: {
      exercicio: "Exercício",
      eixos: "Eixos",
      categorias: "Categorias",
      orgaos: "Órgãos",
      unidades: "Unidades orçamentárias",
      busca: "Busca",
      todos: "todos",
      todas: "todas",
    },
    autor: "SEPLAN/AC — Orçamento Sensível ao Gênero",
    abas: {
      dotacoes: "Dotações",
      entregas: "Entregas",
      fontes: "Fontes de recurso",
      recorte: "Recorte",
    },
    colunas: {
      ano: "Exercício",
      orgaoCodigo: "Órgão (cód.)",
      orgaoNome: "Órgão",
      unidadeCodigo: "Unidade (cód.)",
      unidadeNome: "Unidade",
      projeto: "Projeto/Atividade",
      aplicacao: "Aplicação programada",
      funcaoCodigo: "Função (cód.)",
      funcaoNome: "Função",
      programaCodigo: "Programa (cód.)",
      programaNome: "Programa",
      subfuncao: "Subfunção",
      eixo: "Eixo do OSG (Lei nº 4.168/2023)",
      eixoPpa: "Eixo do PPA",
      categoria: "Categoria",
      ponderador: "Ponderador",
      planejadoOrigem: "Origem do planejado",
      fontes: "Fontes de recurso",
      aprop: "Valor planejado OSG",
      liq: "Liquidado OSG",
      execucao: "Execução (%)",
      dotInicial: "Dotação inicial",
      dotAtualizada: "Dotação atualizada",
      dotLiquidado: "Liquidado da dotação",
      peso: "Participação do OSG na dotação (%)",
      baseRotulo: "Base do percentual",
      dotFonte: "Fonte da dotação",
      anotacao: "Anotação",
      situacao: "Situação da execução",
      entrega: "Entrega apropriada",
      descricao: "Descrição da entrega",
      origemValor: "Origem do valor",
      municipio: "Município",
      publico: "Público beneficiado",
      fonteCodigo: "Fonte (cód.)",
      fonteNome: "Fonte de recurso",
      inicialFonte: "Dotação inicial (fonte)",
      atualizadaFonte: "Dotação atualizada (fonte)",
      liquidadoFonte: "Liquidado (fonte)",
      participacaoFonte: "Participação na dotação (%)",
      casamentoQdd: "Casamento com o QDD",
      item: "Item",
      valor: "Valor",
    },
    valores: {
      origemEmenda: "dotação atualizada (emenda)",
      origemRelatorio: "relatório",
      fonteQdd: "QDD",
      fontePlanilha: "planilha do OSG",
      fonteNaoInformada: "não informada",
      fonteNaoInformadaQdd: "não informada no QDD",
      situacaoApuracao: "Execução em apuração",
      situacaoEncerrado: "Exercício encerrado",
      discriminado: "discriminado",
      rateio: "rateio da dotação",
    },
    resumo: {
      fonte: "Fonte",
      fonteValor: "DEPPO/SEPLAN — Orçamento Sensível ao Gênero",
      geradoEm: "Gerado em",
      parametros: "Parâmetros do recorte",
      totais: "Totais do recorte",
      valorPlanejado: "Valor planejado OSG",
      liquidado: "Liquidado OSG",
      execucao: "Execução",
      situacao: "Situação da execução",
      dotacoes: "Dotações",
      entregas: "Entregas apropriadas",
      orgaos: "Órgãos executores",
      unidades: "Unidades orçamentárias",
      notaMetodologica: "Nota metodológica",
      equipe: "Equipe",
      coordenacao: "Coordenação",
      equipeTecnica: "Equipe técnica",
    },
    /**
     * Ressalvas que só existem no arquivo: no painel cada dotação aparece
     * sozinha na linha aberta, e a soma da coluna nunca se apresenta ao leitor.
     * Na planilha a coluna está ali, somável, e a armadilha precisa vir escrita.
     */
    notasArquivo: [
      {
        titulo: "Sobre as fontes de recurso",
        texto:
          'Fonte de recurso descreve a ação orçamentária inteira, não a parcela apropriada ao OSG — a planilha de origem não reparte o valor do OSG por fonte, e nada aqui estima essa repartição. Uma dotação costuma ter várias fontes. Os valores por fonte estão na aba "Fontes de recurso" e são do QDD.',
      },
      {
        titulo: "Sobre os dois eixos",
        texto:
          'A coluna "Eixo do OSG" traz os seis eixos do art. 4º da Lei estadual nº 4.168/2023, que organizam o Orçamento Sensível ao Gênero e são os eixos usados no painel. A coluna "Eixo do PPA" traz o eixo temático do Plano Plurianual a que o programa pertence. São classificações diferentes, com o mesmo nome.',
      },
      {
        titulo: "Sobre as colunas de dotação",
        texto:
          "Dotação inicial, atualizada e liquidado da dotação descrevem a ação orçamentária inteira, não a parcela do OSG. Quando duas dotações do recorte pertencem à mesma ação, o valor se repete nas duas linhas — por isso essas colunas não entram na linha de total e não devem ser somadas.",
      },
      {
        titulo: 'Sobre a coluna "Origem do valor"',
        texto:
          'A partir de 2026 o relatório de origem informa o valor planejado no nível da dotação, e só discrimina por entrega nas dotações de categoria 2. Nas demais, o valor de cada entrega é a divisão do valor da dotação pelo número de entregas — marcado como "rateio da dotação". A soma das entregas devolve o valor da dotação ao centavo em qualquer dos dois casos.',
      },
      {
        titulo: 'Sobre a coluna "Origem do planejado"',
        texto:
          'Diz de onde veio o valor planejado da dotação. "Relatório" é o caso normal — o número foi apurado pelo Comitê. "Dotação atualizada (emenda)" marca as emendas parlamentares: elas entram na lei orçamentária com dotação inicial zerada e só recebem valor depois da alocação do plano de trabalho, então o relatório do exercício as reporta como zero e o valor é recuperado da dotação atualizada do QDD. Como o QDD muda ao longo do exercício, esse valor acompanha a data da última importação.',
      },
      {
        titulo: "Sobre o ponderador",
        texto:
          "É o fator de apropriação da categoria: 1 na categoria 1 e 0,5 na categoria 3. Fica vazio na categoria 2, onde não há fator — ali o próprio órgão executor discrimina quanto da dotação foi apropriado. O valor planejado já chega ponderado da origem; o ponderador está na planilha para conferência, não para ser aplicado de novo.",
      },
    ],
    pdf: {
      titulo: "Orçamento Sensível ao Gênero",
      departamento: "Departamento de Estudos e Planejamento Orçamentário - DEPPO/SEPLAN",
      metadados: (exercicio: string, data: string, pagina: number) =>
        `Detalhamento por órgão e unidade    Exercício: ${exercicio}    Exportado em: ${data}    Página ${pagina}`,
      rodape: "Secretaria de Estado de Planejamento - SEPLAN | Governo do Estado do Acre",
      parametros: "Parâmetros do relatório",
      unidadeNaoIdentificada: "Unidade orçamentária não identificada no QDD",
      colunas: [
        "Aplicação Programada",
        "Proj./Ativ.",
        "Eixo",
        "Cat.",
        "Planejado OSG",
        "Liquidado OSG",
        "Exec.",
      ],
      subtotal: (planejado: string, liquidado: string, execucao: string) =>
        ` - Planejado OSG: ${planejado}    Liquidado: ${liquidado}    Execução: ${execucao}`,
      totalGeral: "TOTAL GERAL",
      totalContagem: (orgaos: number, unidades: number) =>
        `(${orgaos} órgãos, ${unidades} unidades orçamentárias)`,
      planejadoOsg: "Planejado OSG",
      liquidado: "Liquidado",
      emApuracao: "em apuração",
      execucao: "Execução",
      contagem: (dotacoes: number, entregas: number) =>
        `${dotacoes} dotações · ${entregas} entregas apropriadas`,
      notaMetodologica: "Nota metodológica",
      credito: (coordenacao: string, tecnica: string) =>
        `Coordenação: ${coordenacao} | Equipe técnica: ${tecnica}`,
    },
  },
};

export type Dicionario = typeof pt;
