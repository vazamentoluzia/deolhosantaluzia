import { CandidateCaseData, FindingItem, PaymentAlert, PaymentItem, RadarPoint } from "../types";

const payments: PaymentItem[] = [
  { document: "DINO-daniella-ferreira-de-brito", name: "Daniella Ferreira de Brito", count: 1, total: 900, type: "PF" }
];

const directPaymentAlerts: Record<string, PaymentAlert[]> = {
  "DINO-daniella-ferreira-de-brito": [
    {
      title: "Unico Pix legivel do lote",
      detail:
        "O unico comprovante bancario com OCR util no lote do Dino mostra Pix de R$ 900,00, em 11/10/2024, de Daniella Ferreira de Brito para a campanha de Dionizio Bezerra de Araujo.",
      level: "baixo",
      source: "decisao"
    }
  ]
};

const majorFindings: FindingItem[] = [
  {
    id: "dino-aprovacao",
    title: "Parecer concluiu pela aprovacao com ressalvas",
    amount: 900,
    severity: "baixo",
    category: "Resultado oficial",
    summary:
      "O parecer tecnico conclusivo de 30/11/2024 aprovou com ressalvas as contas de Dionizio Bezerra de Araujo, entendendo que a unica impropriedade remanescente era formal.",
    evidence:
      "A conclusao registra que as pendencias sobre extratos, certidao da contadora, contrato de militancia e explicacoes da campanha foram supridas, restando apenas o atraso de abertura de uma conta."
  },
  {
    id: "dino-militancia",
    title: "O parecer trabalha com R$ 900,00 em militancia para 3 pessoas por 3 diarias",
    amount: 900,
    severity: "medio",
    category: "Militancia e mobilizacao",
    summary:
      "A unidade tecnica questionou como tres pessoas atuaram em militancia sem que houvesse material proprio de propaganda ou servico de publicidade registrado nas contas.",
    evidence:
      "O candidato respondeu que os materiais de propaganda foram doados pelo candidato majoritario e registrados na prestacao de contas do responsavel pelo pagamento, nos termos do art. 60, paragrafo 4, inciso II, da Resolucao TSE 23.607/2019."
  },
  {
    id: "dino-atraso-conta",
    title: "A unica ressalva remanescente foi a abertura tardia da conta de doacoes",
    amount: 900,
    severity: "medio",
    category: "Ressalva formal",
    summary:
      "A conta 25278-6 do Banco do Brasil foi aberta em 20/08/2024, dois dias apos o prazo contado da concessao do CNPJ em 08/08/2024.",
    evidence:
      "O parecer aceitou a explicacao de dificuldade no app do Banco do Brasil e registrou que a conta aberta com atraso nao foi utilizada, razao pela qual a falha foi tratada como impropriedade formal."
  },
  {
    id: "dino-base-limitada",
    title: "A base bancaria legivel do lote e estreita",
    amount: 900,
    severity: "baixo",
    category: "Limite do lote",
    summary:
      "Quase todos os PDFs de contratos e extratos do Dino vieram como imagem e nao renderam OCR util. O unico movimento bancario legivel no lote foi um Pix de R$ 900,00 para a campanha.",
    evidence:
      "Por isso, a leitura do caso ficou ancorada sobretudo no parecer tecnico conclusivo e no comprovante de Pix identificado na pasta de contratos."
  },
  {
    id: "dino-cruzamento",
    title: "Nao apareceu coincidencia nominal exata com os outros candidatos publicados",
    amount: 900,
    severity: "baixo",
    category: "Comparacao cruzada",
    summary:
      "No cruzamento nominal com Meio Kilo, Correia, Flavia, Davi, Nan e Teco, os nomes legiveis do caso Dino nao se repetem nas outras bases do site.",
    evidence:
      "Dionizio Bezerra de Araujo e Daniella Ferreira de Brito nao apareceram nos demais paines. Os nomes dos tres militantes nao puderam ser extraidos com seguranca dos PDFs em imagem."
  }
];

const radarData: RadarPoint[] = [
  { metric: "Glosa final", criticity: 10, acceptable: 25 },
  { metric: "Rastreabilidade", criticity: 32, acceptable: 25 },
  { metric: "Concentracao de gasto", criticity: 18, acceptable: 25 },
  { metric: "Rede cruzada externa", criticity: 12, acceptable: 25 },
  { metric: "Lastro documental", criticity: 28, acceptable: 25 },
  { metric: "Sobras financeiras", criticity: 6, acceptable: 25 }
];

export const dinoCase: CandidateCaseData = {
  id: "dino",
  navLabel: "Dino",
  badges: ["Aprovacao com ressalvas", "Ressalva formal de abertura tardia de conta", "Propaganda atribuida ao majoritario"],
  heroTitle: "Mapa investigativo da campanha de Dionizio Bezerra de Araujo",
  heroDescription:
    "A pasta `dino` identifica documentalmente o candidato como Dionizio Bezerra de Araujo. O painel recompila o parecer conclusivo, o unico Pix legivel do lote e as referencias a militancia de campanha, mantendo separadas as certezas documentais do que ficou bloqueado pelos PDFs em imagem.",
  subjectLine: "Candidato a vereador analisado nos documentos: Dionizio Bezerra de Araujo (Dino).",
  heroCallouts: [
    {
      label: "Resultado oficial",
      value: "Aprovacao com ressalvas",
      detail: "A ressalva final ficou restrita a abertura tardia de uma conta bancaria."
    },
    {
      label: "Valor sob exame",
      value: "R$ 900,00",
      detail: "Militancia de 3 pessoas por 3 diarias, segundo o parecer."
    },
    {
      label: "Fluxo legivel",
      value: "1 Pix",
      detail: "Comprovante de R$ 900,00 de Daniella Ferreira de Brito para a campanha."
    }
  ],
  dynamicStatsCopy: {
    totalTitle: "Receita visivel",
    totalSubtitle: "pix identificado",
    paymentsTitle: "Movimentos",
    paymentsSubtitle: "lancamentos legiveis",
    counterpartiesTitle: "Contrapartes",
    counterpartiesSubtitle: "nomes identificados",
    topTitle: "Maior origem",
    topSubtitle: "recorte legivel"
  },
  fixedStats: [
    {
      id: "approval",
      title: "Conclusao oficial",
      subtitle: "parecer tecnico",
      icon: "scale",
      value: "Aprovacao com ressalvas",
      support: "Ressalva formal",
      emphasis: "headline"
    },
    {
      id: "delay",
      title: "Atraso da conta",
      subtitle: "conta de doacoes",
      icon: "clock",
      value: "2 dias",
      support: "Conta 25278-6"
    }
  ],
  findingsLabel: "Achados do Dino",
  findingsTitle: "Ressalva formal, militancia de R$ 900,00 e limites do lote",
  chartsCopy: {
    treemapLabel: "Fluxo legivel",
    treemapTitle: "Movimentacao bancaria identificada no lote do Dino",
    radarLabel: "Teia de aranha",
    radarTitle: "Criticidade documental do caso Dino",
    barLabel: "Pontos-chave",
    barTitle: "Valores associados aos principais achados do parecer"
  },
  tableSectionLabel: "Base do Dino",
  tableTitle: "Movimentacao legivel e nomes identificados no lote",
  tableMeta:
    "A tabela abaixo traz apenas os nomes e movimentos que puderam ser lidos com seguranca. A maior parte dos anexos bancarios e contratuais veio como imagem e nao rendeu OCR util.",
  overview: {
    panelLabel: "Base documental",
    panelTitle: "Leitura formal e investigativa do caso Dino",
    note:
      "A pasta `dino` identifica documentalmente o candidato como Dionizio Bezerra de Araujo. O lote tem um parecer tecnico conclusivo legivel, um comprovante Pix de R$ 900,00 e varios PDFs em imagem que limitaram a extracao nominal e bancaria.",
    timeline: [
      { icon: "clock", label: "Prestacao entregue", value: "04/11/2024 - 09:56:25" },
      { icon: "file", label: "Parecer gerado", value: "19/11/2024 - 09:53:45" },
      { icon: "landmark", label: "Conclusao tecnica", value: "30/11/2024 - Pilar/AL" }
    ],
    metrics: [
      { label: "Militancia sob exame", value: "R$ 900,00" },
      { label: "Atraso formal da conta", value: "2 dias" }
    ],
    summaryTitle: "Parecer tecnico conclusivo",
    summary: [
      "A unidade tecnica cobrou extratos mensais faltantes das contas 25280-8 e 25279-4, a certidao de regularidade da contadora, detalhamento do contrato de militancia e explicacoes para R$ 900,00 de atividade de rua sem propaganda propria registrada.",
      "Segundo o parecer, o candidato juntou os extratos, a certidao da contadora, o RG do militante, comprovante de pagamento bancario e a folha de ponto, sanando esses itens.",
      "A impropriedade que sobrou foi a abertura, com dois dias de atraso, da conta 25278-6, considerada formal porque a propria decisao afirma que ela nao foi utilizada."
    ],
    recommendationLabel: "Resultado formal",
    recommendation: "Aprovacao com ressalvas das contas.",
    recommendationMeta: "Tecnica judiciaria identificada no parecer: Katharine Brandao Oliveira Carneiro Nobre.",
    secondarySections: [
      {
        label: "Leitura dos documentos",
        title: "R$ 900,00 aparecem no parecer e em um unico Pix legivel",
        conclusion:
          "O eixo financeiro legivel do lote e estreito, mas coerente: o parecer trabalha com R$ 900,00 ligados a militancia e o unico comprovante bancario legivel mostra um Pix de mesmo valor entrando para a campanha.",
        meta:
          "No comprovante de 11/10/2024, Daniella Ferreira de Brito aparece como pagadora e a campanha de Dionizio Bezerra de Araujo como recebedora do Pix de R$ 900,00.",
        summary: [
          "O parecer descreve esse valor como ligado a tres pessoas trabalhando por tres diarias em atividade de militancia.",
          "Ao ser questionado sobre ausencia de propaganda propria, o candidato respondeu que o material foi doado pelo candidato majoritario e escriturado por quem pagou a despesa.",
          "Sem OCR util nos demais extratos e contratos, o painel evita extrapolar para alem desse nucleo documental fechado."
        ],
        tone: "calm"
      },
      {
        label: "Comparacao com outros candidatos",
        title: "Sem sobreposicao nominal exata nos nomes legiveis do lote",
        conclusion:
          "No cruzamento com Meio Kilo, Correia, Flavia, Davi, Nan e Teco, nao apareceu coincidencia nominal exata com os nomes que puderam ser lidos com seguranca no caso Dino.",
        meta: "Comparacao feita sobre Dionizio Bezerra de Araujo e Daniella Ferreira de Brito, que sao os nomes legiveis extraidos do lote.",
        summary: [
          "Daniella Ferreira de Brito nao aparece nas outras bases publicadas do site.",
          "Dionizio Bezerra de Araujo tambem nao se repetiu nos demais casos ja montados.",
          "Os nomes dos tres militantes mencionados no parecer nao ficaram legiveis nos anexos em imagem, o que limita cruzamentos mais finos."
        ],
        tone: "calm"
      },
      {
        label: "Analise do painel",
        title: "Caso pequeno, ressalva formal e dependencia documental do majoritario",
        conclusion:
          "O caso do Dino nao aponta um rombo nem uma rede cruzada robusta. O que aparece e uma campanha pequena, com base documental estreita, aprovada com ressalvas por um atraso formal de conta e sustentada por explicacao de que a propaganda veio do majoritario.",
        meta: "Base de leitura: parecer tecnico conclusivo e unico comprovante Pix legivel do lote `dino`.",
        summary: [
          "A ressalva final nao derrubou a conta porque a propria unidade tecnica afirmou que a conta aberta com atraso nao foi utilizada.",
          "A referencia ao candidato majoritario e relevante para contexto politico, mas os PDFs legiveis nao trazem nome suficiente para transformar isso em cruzamento nominal seguro.",
          "Se surgirem versoes OCR dos demais anexos, o primeiro ponto a revisar e justamente quem foram os tres militantes e qual majoritario sustentou a propaganda citada na defesa."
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
