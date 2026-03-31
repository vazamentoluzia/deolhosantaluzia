import { CandidateCaseData, FindingItem, PaymentAlert, PaymentItem, RadarPoint } from "../types";

const payments: PaymentItem[] = [
  { document: "31057963000155", name: "31.057.963 Aldson Bruno Santos", count: 3, total: 3000, type: "PJ" },
  { document: "DAVI-magenta-grafica-e-editora", name: "Magenta Grafica e Editora", count: 3, total: 2500, type: "PJ" }
];

const directPaymentAlerts: Record<string, PaymentAlert[]> = {
  "31057963000155": [
    {
      title: "Fornecedor filtrado por capacidade operacional",
      detail:
        "O parecer registrou indicios de ausencia de capacidade operacional para Aldson Bruno Santos via integracao SPCE, Receita Federal, CADUNICO e RAIS. No plano contabil, o ponto foi considerado sanado apos nota fiscal, comprovante e imagens.",
      level: "medio",
      source: "parecer"
    }
  ],
  "DAVI-magenta-grafica-e-editora": [
    {
      title: "Fornecedor compartilhado com o caso Flavia",
      detail:
        "A Magenta Grafica e Editora aparece no extrato do Davi com R$ 2.500,00 e tambem integra a base da Flavia, o que sugere fornecedor grafico comum entre as duas campanhas.",
      level: "baixo",
      source: "inferencia"
    }
  ]
};

const majorFindings: FindingItem[] = [
  {
    id: "material-grafico",
    title: "Material grafico de R$ 5.500,00 sem prova inequivoca de distribuicao",
    amount: 5500,
    severity: "medio",
    category: "Ressalva central",
    summary:
      "O parecer apontou que o candidato teve gasto de R$ 5.500,00 com materiais impressos, mas nao demonstrou de forma inequivoca como ocorreu a distribuicao desse material na rua.",
    evidence:
      "Esse foi o nucleo do item 6 do parecer tecnico conclusivo, mantido como impropriedade na aprovacao com ressalvas."
  },
  {
    id: "aldson-capacidade",
    title: "Aldson Bruno foi filtrado por indicios de ausencia de capacidade operacional",
    amount: 3000,
    severity: "medio",
    category: "Fornecedor sob alerta",
    summary:
      "O extrato mostra tres Pixs de R$ 1.000,00 para Aldson Bruno Santos. O parecer cruzou o fornecedor com bases sociais e trabalhistas e registrou alerta de capacidade operacional.",
    evidence:
      "O documento cita CADUNICO, Bolsa Familia 2024 e RAIS, mas conclui que o ponto ficou sanado contabilmente apos nota fiscal, comprovante de transferencia e imagens de material impresso."
  },
  {
    id: "dois-fornecedores",
    title: "Todo o extrato visivel drena para apenas dois fornecedores",
    amount: 5500,
    severity: "medio",
    category: "Concentracao de gasto",
    summary:
      "Os R$ 5.500,00 visiveis no extrato do Davi saem integralmente para Aldson Bruno Santos e Magenta Grafica e Editora, sem outras despesas identificadas no PDF anexado.",
    evidence:
      "Aldson concentra 54,5% do fluxo visivel e Magenta os 45,5% restantes."
  },
  {
    id: "magenta-cruzada",
    title: "Magenta Grafica tambem aparece no caso Flavia",
    amount: 2500,
    severity: "baixo",
    category: "Comparacao cruzada",
    summary:
      "Na comparacao com os outros casos do site, a unica sobreposicao nominal visivel no Davi foi a Magenta Grafica e Editora, que tambem aparece na base da Flavia.",
    evidence:
      "Nao apareceu, nos pagamentos visiveis do Davi, outro nome repetido nas bases ja montadas de Meio Kilo e Correia."
  }
];

const radarData: RadarPoint[] = [
  { metric: "Distribuicao de material", criticity: 68, acceptable: 25 },
  { metric: "Fornecedor sob alerta", criticity: 62, acceptable: 25 },
  { metric: "Concentracao de gasto", criticity: 78, acceptable: 25 },
  { metric: "Rastreabilidade do extrato", criticity: 40, acceptable: 25 },
  { metric: "Rede cruzada externa", criticity: 22, acceptable: 25 },
  { metric: "Glosa final", criticity: 18, acceptable: 25 }
];

export const daviCase: CandidateCaseData = {
  id: "davi",
  navLabel: "Davi",
  badges: ["Aprovacao com ressalvas", "Extrato e parecer tecnico", "Comparacao com os outros casos"],
  heroTitle: "Mapa investigativo da campanha de Davi de Oliveira Carvalho",
  heroDescription:
    "Este painel recompõe o extrato visivel entregue no lote do Davi e o cruza com o parecer tecnico conclusivo. Diferentemente da Flavia, nao ha contratos anexados aqui. O caso gira em torno de material grafico, concentracao de gasto em dois fornecedores e da ressalva sobre a distribuicao da propaganda.",
  subjectLine: "Candidato a vereador analisado: Davi de Oliveira Carvalho, de Santa Luzia do Norte - AL.",
  heroCallouts: [
    {
      label: "Extrato visivel",
      value: "R$ 5.500,00",
      detail: "6 pagamentos visiveis para 2 fornecedores no PDF anexado."
    },
    {
      label: "Resultado oficial",
      value: "Aprovacao com ressalvas",
      detail: "Parecer tecnico conclusivo gerado em 15/11/2024."
    },
    {
      label: "Nucleo da ressalva",
      value: "R$ 5.500,00",
      detail: "Material impresso sem prova inequivoca de distribuicao no item 6 do parecer."
    }
  ],
  fixedStats: [
    {
      id: "approval",
      title: "Conclusao oficial",
      subtitle: "parecer tecnico",
      icon: "scale",
      value: "Com ressalvas",
      support: "15/11/2024",
      emphasis: "headline"
    },
    {
      id: "supplier-alert",
      title: "Fornecedor sob alerta",
      subtitle: "item 3 do parecer",
      icon: "alert",
      value: "Aldson Bruno",
      support: "R$ 3.000,00",
      emphasis: "headline"
    }
  ],
  findingsLabel: "Achados do Davi",
  findingsTitle: "Ressalvas do parecer, concentracao e comparacao cruzada",
  chartsCopy: {
    treemapLabel: "Extrato visivel",
    treemapTitle: "Mapa dos pagamentos visiveis no extrato do Davi",
    radarLabel: "Teia de aranha",
    radarTitle: "Criticidade dos vetores observados no caso Davi",
    barLabel: "Achados do caso",
    barTitle: "Valores associados aos principais pontos do parecer"
  },
  tableSectionLabel: "Extrato do Davi",
  tableTitle: "Pagamentos visiveis por contraparte, com leitura investigativa",
  tableMeta:
    "Mostrando as contrapartes do extrato anexado no lote. Nao ha contratos no diretorio do Davi; por isso a leitura cruza apenas extrato, parecer tecnico e comparacao nominal com os outros casos.",
  overview: {
    panelLabel: "Base documental",
    panelTitle: "Leitura formal e investigativa do caso Davi",
    note:
      "O lote do Davi combina um extrato visivel e o parecer tecnico conclusivo. O proprio parecer cita diligencia sobre outras duas contas de outubro/2024, mas esses extratos nao estao neste diretorio.",
    timeline: [
      { icon: "clock", label: "Prestacao entregue", value: "05/11/2024 12:28:22" },
      { icon: "file", label: "Parecer gerado", value: "15/11/2024 11:30:29" },
      { icon: "landmark", label: "Conclusao tecnica", value: "Pilar-AL - assinatura eletronica no PDF" }
    ],
    metrics: [
      { label: "Saidas visiveis no extrato", value: "R$ 5.500,00" },
      { label: "Resultado formal", value: "Aprovacao com ressalvas" }
    ],
    summaryTitle: "Parecer tecnico conclusivo",
    summary: [
      "O parecer identifica Davi de Oliveira Carvalho, vereador de Santa Luzia do Norte - AL, e registra a prestacao entregue em 05/11/2024, com parecer gerado em 15/11/2024.",
      "Os itens 1, 2, 4 e 5 foram considerados sanados: extratos faltantes de duas contas de outubro, certidao da contadora, divergencia cadastral de fornecedor e nota fiscal da Magenta.",
      "As impropriedades remanescentes ficaram nos itens 6 e 7: ausencia de demonstracao inequivoca sobre a distribuicao do material grafico e recibos eleitorais sem assinatura do doador."
    ],
    recommendationLabel: "Resultado formal",
    recommendation: "Aprovacao com ressalvas das contas do candidato ao cargo de vereador.",
    recommendationMeta: "Tecnica judiciaria identificada no PDF: Katharine Brandao Oliveira Carneiro Nobre.",
    secondarySections: [
      {
        label: "Base limitada",
        title: "O diretorio traz uma conta; o parecer menciona tres",
        conclusion:
          "O PDF de extrato anexado ao lote mostra a conta 25072-4, enquanto o parecer registra que tambem houve diligencia sobre as contas 25074-0 e 25073-2 referentes a outubro/2024.",
        meta:
          "O item 1 do parecer foi considerado sanado com a juntada dos documentos IDs 123063834, 123063835 e 123063836, mas esses PDFs adicionais nao vieram para esta pasta.",
        summary: [
          "Por isso, o painel do Davi precisa ser lido como reconstrucao do extrato visivel entregue aqui, e nao como espelho integral de tudo o que passou pelos autos.",
          "Ainda assim, o extrato anexado fecha com o principal bloco de despesa citado no parecer: R$ 5.500,00 em material grafico.",
          "No recorte entregue, todo o fluxo de saida e concentrado em apenas dois fornecedores."
        ],
        tone: "calm"
      },
      {
        label: "Comparacao com outros candidatos",
        title: "Magenta cruza com Flavia; nao ha outra sobreposicao nominal visivel",
        conclusion:
          "Na comparacao nominal com Meio Kilo, Correia e Flavia, a unica sobreposicao clara no Davi foi a Magenta Grafica e Editora, que tambem aparece na campanha da Flavia.",
        meta: "A base comparada aqui sao os pagamentos visiveis do Davi contra os datasets ja publicados no site.",
        summary: [
          "Nao apareceu, nos pagamentos visiveis do Davi, fornecedor ou pessoa fisica repetida em Meio Kilo ou Correia.",
          "A coincidencia com a Flavia se concentrou em um fornecedor grafico, nao em rede humana pulverizada como nos outros casos.",
          "Isso sugere mais um compartilhamento de prestador grafico do que uma estrutura comum ampla de campanha."
        ],
        tone: "calm"
      },
      {
        label: "Analise do painel",
        title: "Campanha enxuta, mas com ressalva no ponto fisico da propaganda",
        conclusion:
          "O caso do Davi e menor e menos opaco do que Meio Kilo, Correia ou mesmo Flavia, mas a ressalva final bate justamente no ponto pratico da campanha: quem distribuiu o material grafico.",
        meta: "Base de leitura: um extrato bancario visivel, parecer tecnico conclusivo e comparacao nominal com os outros casos do site.",
        summary: [
          "O extrato mostra campanha pequena e integralmente drenada por dois fornecedores, sem pulverizacao ampla de pagamentos.",
          "Ao mesmo tempo, o parecer preserva um alerta relevante sobre a materialidade da distribuicao: houve gasto com impressos, mas nao se comprovou de forma inequivoca a necessidade ou a dispensa de militancia para espalhar esse material.",
          "A leitura investigativa mais consistente e a de um caso financeiramente simples, mas documentalmente incompleto no elo entre impressao e distribuicao."
        ],
        tone: "accent"
      }
    ]
  },
  inferPattern: "none",
  payments,
  directPaymentAlerts,
  majorFindings,
  candidateTransfers: [],
  radarData
};
