import { CandidateCaseData, FindingItem, PaymentAlert, PaymentItem, RadarPoint } from "../types";

const payments: PaymentItem[] = [
  { document: "CR-grafmix-comunicacao-e-serv", name: "Grafmix Comunicacao E Serv", count: 4, total: 39150, type: "PJ" },
  { document: "CR-arthur-cardoso-advogados", name: "Arthur Cardoso Advogados", count: 3, total: 20000, type: "PJ" },
  { document: "CR-grafica-hp-infor", name: "Grafica Hp Infor", count: 2, total: 17250, type: "PJ" },
  { document: "CR-matheus-lessa-de-azevedo-l", name: "Matheus Lessa De Azevedo L", count: 3, total: 16000, type: "PF" },
  { document: "30332556000146", name: "Laise Santos de Moura / Moura Print", count: 2, total: 15800, type: "PJ" },
  { document: "CR-neto-fogos", name: "Neto Fogos", count: 3, total: 9200, type: "PJ" },
  { document: "CR-tecserv-comercio-e-servi", name: "Tecserv Comercio E Servi", count: 1, total: 9000, type: "PJ" },
  { document: "CR-tjm-eventos", name: "Tjm Eventos", count: 2, total: 8600, type: "PJ" },
  { document: "CR-whatch-publicidade", name: "Whatch Publicidade", count: 2, total: 7000, type: "PJ" },
  { document: "CR-mercio-abel-do-nascimento", name: "Mercio Abel Do Nascimento", count: 1, total: 5175, type: "PF" },
  { document: "CR-victor-alexander-cavalcant", name: "Victor Alexander Cavalcant", count: 1, total: 5175, type: "PF" },
  { document: "CR-humberto-tenorio-de-araujo", name: "Humberto Tenorio De Araujo", count: 1, total: 4000, type: "PF" },
  { document: "CR-francisco-pereira-melo", name: "Francisco Pereira Melo 937", count: 1, total: 4000, type: "PF" },
  { document: "CR-total-giro", name: "Total Giro", count: 3, total: 2666.75, type: "PJ" },
  { document: "CR-ims-brasil", name: "Ims Brasil", count: 1, total: 1780, type: "PJ" },
  { document: "CR-vanessa-cristina-santos-ca", name: "Vanessa Cristina Santos Ca", count: 1, total: 1500, type: "PF" },
  { document: "CR-viviann-marcelly-mateus-ro", name: "Viviann Marcelly Mateus Ro", count: 1, total: 1500, type: "PF" },
  { document: "CR-samara-clara-dos-santos-si", name: "Samara Clara Dos Santos Si", count: 1, total: 1500, type: "PF" },
  { document: "CR-rayza-richam-santos-ferrei", name: "Rayza Richam Santos Ferrei", count: 1, total: 1500, type: "PF" },
  { document: "CR-lucas-lima-oliveira-rocha", name: "Lucas Lima Oliveira Rocha", count: 1, total: 1500, type: "PF" },
  { document: "CR-grafica-nogueira-servicos", name: "Grafica Nogueira Servicos", count: 1, total: 1000, type: "PJ" },
  { document: "CR-marcio-matheus-candido-de", name: "Marcio Matheus Candido De", count: 5, total: 800, type: "PF" },
  { document: "CR-victoria-leticia-da-concei", name: "Victoria Leticia Da Concei", count: 5, total: 800, type: "PF" },
  { document: "CR-izabele-dos-santos-ramos", name: "Izabele Dos Santos Ramos", count: 5, total: 800, type: "PF" },
  { document: "CR-andreza-franca-da-silva", name: "Andreza Franca Da Silva", count: 5, total: 800, type: "PF" },
  { document: "CR-iara-andressa-oliveira-das", name: "Iara Andressa Oliveira Das", count: 5, total: 800, type: "PF" },
  { document: "CR-jesiane-oliveira-correia", name: "Jesiane Oliveira Correia", count: 5, total: 800, type: "PF" },
  { document: "CR-ivoneide-pereira-da-silva", name: "Ivoneide Pereira Da Silva", count: 5, total: 800, type: "PF" },
  { document: "CR-crislane-alves-correia", name: "Crislane Alves Correia", count: 5, total: 800, type: "PF" },
  { document: "CR-amanda-da-conceicao-souza", name: "Amanda Da Conceicao Souza", count: 5, total: 800, type: "PF" },
  { document: "CR-carlos-eduardo-ferreira-am", name: "Carlos Eduardo Ferreira Am", count: 5, total: 800, type: "PF" },
  { document: "CR-jucilene-maria-nascimento", name: "Jucilene Maria Nascimento", count: 5, total: 800, type: "PF" },
  { document: "CR-samuel-candido-dos-santos", name: "Samuel Candido Dos Santos", count: 5, total: 800, type: "PF" },
  { document: "CR-ana-paula-pereira-da-silva", name: "Ana Paula Pereira Da Silva", count: 5, total: 750, type: "PF" },
  { document: "CR-geovana-andressa-oliveira", name: "Geovana Andressa Oliveira", count: 5, total: 750, type: "PF" },
  { document: "CR-ana-carla-alves-neves", name: "Ana Carla Alves Neves", count: 4, total: 550, type: "PF" },
  { document: "CR-roberta-francisca-da-silva", name: "Roberta Francisca Da Silva", count: 3, total: 450, type: "PF" },
  { document: "CR-carla-nascimento", name: "Carla Nascimento", count: 3, total: 450, type: "PF" },
  { document: "CR-estefany-mikaele-conceicao", name: "Estefany Mikaele Conceicao", count: 3, total: 450, type: "PF" },
  { document: "CR-kassio-bruno-bernardo-da-s", name: "Kassio Bruno Bernardo Da S", count: 2, total: 350, type: "PF" },
  { document: "CR-jescica-priscila-silva", name: "Jescica Priscila Silva", count: 2, total: 350, type: "PF" },
  { document: "CR-amarelinha", name: "Amarelinha", count: 1, total: 305.6, type: "PJ" },
  { document: "CR-nortcom", name: "Nortcom", count: 2, total: 100, type: "PJ" },
  { document: "CR-tesouro-nacional", name: "Tesouro Nacional", count: 1, total: 48.41, type: "PJ" }
];

const directPaymentAlerts: Record<string, PaymentAlert[]> = {
  "CR-grafmix-comunicacao-e-serv": [
    {
      title: "Maior concentracao de gasto visivel",
      detail: "A Grafmix recebeu R$ 39.150,00 em 4 pagamentos e sozinha concentra a maior fatia do extrato visivel do Correia.",
      level: "medio",
      source: "inferencia"
    }
  ],
  "CR-arthur-cardoso-advogados": [
    {
      title: "Honorarios no centro do litigio",
      detail: "O extrato mostra R$ 20.000,00 para Arthur Cardoso Advogados. A glosa inicial de R$ 10.000,00 para advocacia foi afastada no recurso, mas esse gasto permaneceu no centro do contencioso judicial.",
      level: "medio",
      source: "decisao"
    }
  ],
  "CR-grafica-hp-infor": [
    {
      title: "Fornecedor de grande porte no extrato",
      detail: "A Grafica Hp Infor recebeu R$ 17.250,00 em 2 pagamentos e integra o nucleo de maior concentracao financeira da campanha.",
      level: "medio",
      source: "inferencia"
    }
  ],
  "CR-matheus-lessa-de-azevedo-l": [
    {
      title: "Pessoa fisica com volume alto",
      detail: "Matheus Lessa De Azevedo L recebeu R$ 16.000,00 em 3 Pixs, inclusive na conta de outubro abastecida por entradas de pessoas fisicas.",
      level: "medio",
      source: "inferencia"
    }
  ],
  "30332556000146": [
    {
      title: "Mesmo CNPJ aparece por razao social e nome fantasia",
      detail:
        "O extrato do Correia traz pagamentos de R$ 10.000,00 para `Laise Santos de Moura 0571` e de R$ 5.800,00 para `Moura Print`. Os dois foram consolidados como a mesma PJ, CNPJ 30.332.556/0001-46.",
      level: "baixo",
      source: "decisao"
    }
  ],
  "CR-neto-fogos": [
    {
      title: "Fogos pagos nas duas frentes de conta",
      detail: "Neto Fogos recebeu R$ 9.200,00 em 3 Pixs, incluindo pagamentos na conta de outubro que foi alimentada por entradas de pessoas fisicas.",
      level: "medio",
      source: "inferencia"
    }
  ],
  "CR-tesouro-nacional": [
    {
      title: "Restituicao efetivamente debitada",
      detail: "No extrato de 04/11/2024 aparece um Pix de R$ 48,41 para o Tesouro Nacional, zerando o saldo remanescente da conta.",
      level: "baixo",
      source: "decisao"
    }
  ]
};

const majorFindings: FindingItem[] = [
  {
    id: "omissao-combustivel",
    title: "338 notas fiscais de combustivel omitidas",
    amount: 71203.77,
    severity: "alto",
    category: "Omissao de despesa",
    summary: "A decisao final manteve a desaprovacao das contas do Correia porque 338 notas fiscais de combustivel nao foram declaradas na prestacao de contas.",
    evidence: "A decisao do TSE manteve o recolhimento de R$ 71.203,77 ao erario por omissao de despesas detectadas na circularizacao fiscal."
  },
  {
    id: "top4",
    title: "Quatro fornecedores concentram quase metade do fluxo",
    amount: 92400,
    severity: "medio",
    category: "Concentracao de gasto",
    summary: "Grafmix, Arthur Cardoso Advogados, Grafica Hp Infor e Matheus Lessa somam R$ 92.400,00, o equivalente a 49,3% dos pagamentos visiveis nos extratos do Correia.",
    evidence: "Concentracao calculada a partir dos dois extratos bancarios anexados."
  },
  {
    id: "micropix",
    title: "Bloco de 90 micro-PIXs para 22 pessoas fisicas",
    amount: 13848.41,
    severity: "medio",
    category: "Pulverizacao de pagamentos",
    summary: "Os extratos do Correia mostram 90 pagamentos de ate R$ 200,00 para 22 pessoas fisicas, padrao compativel com mobilizacao pulverizada de campanha.",
    evidence: "Leitura do extrato consolidado: repeticoes sucessivas de Pixs de R$ 100,00, R$ 150,00 e R$ 200,00 entre setembro e outubro."
  },
  {
    id: "conta-outubro",
    title: "Conta de outubro recebe R$ 23 mil e e drenada em 7 saídas",
    amount: 23000,
    severity: "medio",
    category: "Fluxo financeiro",
    summary: "O extrato `correia_1.pdf` mostra uma conta separada que recebeu R$ 23.000,00 em Pixs de pessoas fisicas e foi esvaziada com pagamentos a fogos, eventos, advocacia e Matheus Lessa.",
    evidence: "Entradas visiveis de Geraldo Gusmao, Alexsandro Amo e Luciana Paula entre 04/10/2024 e 29/10/2024."
  },
  {
    id: "advocacia",
    title: "Glosa de R$ 10 mil para advocacia foi afastada no recurso",
    amount: 10000,
    severity: "baixo",
    category: "Ponto revertido",
    summary: "A sentenca inicial apontou irregularidade de R$ 10.000,00 com honorarios advocaticios, mas o TRE afastou esse ponto e a condenacao final ficou restrita as notas fiscais omitidas.",
    evidence: "A propria decisao do TSE registra que a devolucao final foi reduzida de R$ 81.203,77 para R$ 71.203,77."
  }
];

const radarData: RadarPoint[] = [
  { metric: "Omissao de despesas", criticity: 100, acceptable: 20 },
  { metric: "Circularizacao fiscal", criticity: 100, acceptable: 20 },
  { metric: "Rastreabilidade", criticity: 92, acceptable: 20 },
  { metric: "Pulverizacao de PIX", criticity: 84, acceptable: 20 },
  { metric: "Concentracao de gasto", criticity: 78, acceptable: 20 },
  { metric: "Litigio judicial", criticity: 95, acceptable: 20 }
];

export const correiaCase: CandidateCaseData = {
  id: "correia",
  navLabel: "Correia",
  badges: ["Site investigativo", "Extratos consolidados do Correia", "Decisao do TSE"],
  heroTitle: "Mapa investigativo da campanha de Francis Correia",
  heroDescription:
    "Este painel consolida os dois extratos bancarios do Correia, destaca os principais blocos de pagamento visiveis e conecta esses fluxos a decisao do TSE que manteve a desaprovacao das contas com recolhimento ao Tesouro Nacional.",
  subjectLine: "Candidato a prefeito analisado: Francis Correia Barros de Araujo.",
  heroCallouts: [
    {
      label: "Extratos consolidados",
      value: "R$ 187.450,76",
      detail: "127 pagamentos visiveis para 44 contrapartes nos PDFs correia_1 e correia_2."
    },
    {
      label: "Condenacao mantida",
      value: "R$ 71.203,77",
      detail: "Valor determinado para recolhimento ao Tesouro Nacional na decisao final."
    },
    {
      label: "Nucleo da decisao",
      value: "338 notas fiscais",
      detail: "Omissao de despesas com combustiveis detectadas na circularizacao fiscal."
    }
  ],
  fixedStats: [
    {
      id: "condemnation",
      title: "Condenacao mantida",
      subtitle: "decisao do TSE",
      icon: "scale",
      value: "R$ 71.203,77",
      compact: true
    },
    {
      id: "omitted-invoices",
      title: "Notas omitidas",
      subtitle: "combustivel em circularizacao",
      icon: "file",
      value: "338"
    }
  ],
  findingsLabel: "Achados do Correia",
  findingsTitle: "Omissao de despesas, concentracao e blocos de micro-PIXs",
  chartsCopy: {
    treemapLabel: "Extratos consolidados",
    treemapTitle: "Mapa dos pagamentos visiveis nos dois extratos do Correia",
    radarLabel: "Teia de aranha",
    radarTitle: "Criticidade dos vetores de risco no caso Correia",
    barLabel: "Nucleo do caso",
    barTitle: "Valores associados aos principais achados investigativos"
  },
  tableSectionLabel: "Extratos do Correia",
  tableTitle: "Todos os pagamentos visiveis por contraparte, com leitura investigativa",
  tableMeta:
    "Mostrando as contrapartes dos dois extratos do Correia. O bloco de micro-PIXs para PFs foi marcado como indicio de mobilizacao pulverizada quando o favorecido aparece repetidamente com valores de ate R$ 200,00.",
  overview: {
    panelLabel: "Base documental",
    panelTitle: "Leitura juridica e financeira do caso Correia",
    note: "Os arquivos do Correia combinam dois extratos bancarios e a decisao final no TSE. Nao ha, neste lote, parecer tecnico conclusivo separado como no caso Meio Kilo.",
    timeline: [
      { icon: "clock", label: "Extrato 24952-1", value: "Emitido em 01/11/2024" },
      { icon: "file", label: "Extrato 25175-5", value: "Emitido em 01/11/2024" },
      { icon: "scale", label: "Instancia final", value: "TSE - recurso especial sem seguimento" }
    ],
    metrics: [
      { label: "Condenacao mantida ao Tesouro", value: "R$ 71.203,77" },
      { label: "Notas fiscais omitidas", value: "338" }
    ],
    summaryTitle: "Decisao judicial final",
    summary: [
      "A decisao do TSE manteve a desaprovacao das contas do Correia por omissao de despesas detectadas em circularizacao fiscal.",
      "O nucleo remanescente do caso foi a omissao de 338 notas fiscais de combustivel, no valor de R$ 71.203,77.",
      "A glosa inicial de R$ 10.000,00 ligada a honorarios advocaticios foi afastada no recurso, mas a devolucao principal permaneceu."
    ],
    recommendationLabel: "Conclusao da decisao",
    recommendation: "Desaprovacao mantida, com recolhimento de R$ 71.203,77 ao Tesouro Nacional.",
    recommendationMeta: "Relatoria identificada no PDF: Ministra Isabel Gallotti.",
    secondarySections: [
      {
        label: "Leitura dos extratos",
        title: "Duas contas, duas fontes de entrada",
        conclusion:
          "Os extratos mostram uma conta com FEFC de R$ 159.850,76 e outra alimentada por Pixs de pessoas fisicas, totalizando R$ 187.450,76 em entradas visiveis e o mesmo valor em saidas.",
        meta: "No extrato 24952-1 aparecem entradas de Geraldo Gusmao, Alexsandro Amo e Luciana Paula; no 25175-5 aparece o repasse do FEFC.",
        summary: [
          "O arquivo correia_1.pdf registra R$ 23.000,00 em entradas e 7 pagamentos que zeram a conta entre 04/10/2024 e 29/10/2024.",
          "O arquivo correia_2.pdf concentra o repasse principal do FEFC, fornecedores de maior valor e o bloco mais volumoso de micro-PIXs.",
          "No fim do ciclo aparece um Pix de R$ 48,41 ao Tesouro Nacional, zerando o saldo residual da conta 25175-5."
        ],
        tone: "calm"
      },
      {
        label: "Analise do painel",
        title: "Leitura editorial consolidada",
        conclusion:
          "A combinacao de omissao fiscal em massa, concentracao de quase metade do fluxo em quatro nomes e pulverizacao de 90 micro-PIXs sugere uma campanha com controle documental fraco e grande dependencia de movimentacoes fragmentadas.",
        meta: "Base de leitura: dois extratos bancarios, decisao final do TSE e agregacao dos pagamentos visiveis por contraparte.",
        summary: [
          "A condenacao final se ancora num nucleo objetivo e pesado: 338 notas fiscais de combustivel que permaneceram ativas e nao foram declaradas.",
          "Mesmo fora do nucleo judicial, o extrato mostra forte concentracao de gasto em grafica, comunicacao, advocacia e pagamentos pulverizados a pessoas fisicas.",
          "A leitura investigativa mais consistente e a de que o caso do Correia nao foi derrubado por detalhe formal isolado, mas por falha estrutural de rastreabilidade sobre despesas de campanha."
        ],
        tone: "accent"
      }
    ]
  },
  inferPattern: "correia",
  payments,
  directPaymentAlerts,
  majorFindings,
  candidateTransfers: [],
  radarData
};
