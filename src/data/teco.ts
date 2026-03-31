import { CandidateCaseData, FindingItem, PaymentAlert, PaymentItem, RadarPoint } from "../types";

const payments: PaymentItem[] = [
  { document: "09108782423", name: "Lucimar Cabral dos Santos", count: 1, total: 1412, type: "PF" },
  { document: "51628619449", name: "Josafa Cabral da Silva", count: 1, total: 1412, type: "PF" }
];

const directPaymentAlerts: Record<string, PaymentAlert[]> = {
  "09108782423": [
    {
      title: "Contrato voluntario usado como receita estimavel",
      detail:
        "O lote traz contrato de servico voluntario por prazo determinado para Lucimar Cabral dos Santos. O parecer final registra que a campanha declarou R$ 2.824,00 em militancia para duas pessoas, o que sugere referencia individual de R$ 1.412,00.",
      level: "baixo",
      source: "parecer"
    }
  ],
  "51628619449": [
    {
      title: "Folha de ponto e identificacao foram cobradas na diligencia",
      detail:
        "No caso de Josafa Cabral da Silva, a unidade tecnica exigiu copia do documento de identificacao e relatorio com locais, dias e horarios. O parecer final afirma que o prestador juntou contrato, documento e folha de ponto, suprindo a pendencia.",
      level: "baixo",
      source: "parecer"
    }
  ]
};

const majorFindings: FindingItem[] = [
  {
    id: "teco-aprovacao",
    title: "Parecer concluiu pela aprovacao integral das contas",
    amount: 2824,
    severity: "baixo",
    category: "Resultado oficial",
    summary:
      "O parecer tecnico conclusivo de 30/11/2024 registra que todas as diligencias foram esclarecidas e manifesta aprovacao das contas de Adelmo Cabral da Silva.",
    evidence:
      "A prestacao foi entregue em 04/11/2024, gerada em 19/11/2024, e a conclusao assinada em Pilar/AL pela tecnica judiciaria Katharine Brandao Oliveira Carneiro Nobre."
  },
  {
    id: "teco-campanha-estimavel",
    title: "Toda a campanha oficial visivel ficou concentrada em receitas estimaveis de militancia",
    amount: 2824,
    severity: "baixo",
    category: "Estrutura da campanha",
    summary:
      "O extrato da prestacao de contas indica R$ 2.824,00 em recursos de pessoas fisicas, todos estimaveis em dinheiro, e nenhuma receita financeira.",
    evidence:
      "Na despesa oficial, o mesmo valor aparece dividido em R$ 1.412,00 em despesas com pessoal e R$ 1.412,00 em atividades de militancia e mobilizacao de rua, sem sobras financeiras."
  },
  {
    id: "teco-diligencias",
    title: "As quatro diligencias principais foram sanadas antes da conclusao",
    amount: 2824,
    severity: "baixo",
    category: "Rastreabilidade",
    summary:
      "A unidade tecnica cobrou extratos mensais de outubro de tres contas do Banco do Brasil, certidao da contadora, detalhamento dos contratos de militancia e explicacao para duas pessoas atuando sem material grafico proprio.",
    evidence:
      "O parecer final afirma que foram apresentados os extratos das contas 25245-0, 25244-1 e 25243-3, a certidao da contadora, os documentos dos militantes, a folha de ponto e fotos das atividades conjuntas com a chapa majoritaria."
  },
  {
    id: "teco-suporte-contabil",
    title: "O documento do Correia funciona como lastro do pagamento contabil centralizado",
    amount: 8000,
    severity: "medio",
    category: "Servico compartilhado",
    summary:
      "O arquivo `contratos_documentos.pdf`, guardado na pasta do Teco, nao entra aqui como gasto do Adelmo, mas como suporte do pagamento contabil feito pela campanha de Francis Correia Barros de Araujo Prefeito.",
    evidence:
      "A NFS-e de R$ 8.000,00 descreve servicos contabeis para candidatos a vereador e diretorios municipais do Podemos e do PL. O tomador e o CNPJ 56.350.337/0001-83 do Correia, com dois Pixs de R$ 4.000,00 para Matheus Lessa de Azevedo Lopes."
  },
  {
    id: "teco-cruzamento",
    title: "Na base propria do Adelmo nao ha coincidencia nominal com os outros candidatos",
    amount: 2824,
    severity: "baixo",
    category: "Comparacao cruzada",
    summary:
      "No cruzamento nominal com Meio Kilo, Correia, Flavia, Davi e Nan, os nomes vinculados organicamente ao caso Adelmo nao se repetem nas outras bases publicadas.",
    evidence:
      "Lucimar Cabral dos Santos e Josafa Cabral da Silva nao aparecem nos outros casos. A unica coincidencia achada no lote foi Matheus Lessa, dentro do documento que lastreia o pagamento contabil centralizado feito pelo Correia."
  }
];

const radarData: RadarPoint[] = [
  { metric: "Glosa final", criticity: 6, acceptable: 25 },
  { metric: "Rastreabilidade", criticity: 18, acceptable: 25 },
  { metric: "Concentracao de gasto", criticity: 26, acceptable: 25 },
  { metric: "Rede cruzada externa", criticity: 29, acceptable: 25 },
  { metric: "Lastro documental", criticity: 14, acceptable: 25 },
  { metric: "Sobras financeiras", criticity: 5, acceptable: 25 }
];

export const tecoCase: CandidateCaseData = {
  id: "teco",
  navLabel: "Teco",
  badges: ["Contas aprovadas", "Campanha sem receita financeira oficial", "Servico contabil pago pelo Correia"],
  heroTitle: "Mapa investigativo da campanha de Adelmo Cabral da Silva",
  heroDescription:
    "A pasta `teco` identifica documentalmente o candidato como Adelmo Cabral da Silva. O painel recompoe a campanha a partir do parecer final, do extrato-resumo da prestacao de contas e dos contratos de militancia, separando a base propria do Adelmo do documento que funciona como lastro do servico contabil pago pela campanha do Correia.",
  subjectLine: "Candidato a vereador analisado nos documentos: Adelmo Cabral da Silva (Teco).",
  heroCallouts: [
    {
      label: "Receita estimavel",
      value: "R$ 2.824,00",
      detail: "Duas pessoas em servicos voluntarios; sem receita financeira oficial."
    },
    {
      label: "Resultado oficial",
      value: "Contas aprovadas",
      detail: "Parecer conclusivo de 30/11/2024, sem ressalvas remanescentes."
    },
    {
      label: "Ponto incomum",
      value: "Pagamento externo",
      detail: "Um PDF mostra o servico contabil pago pela campanha do Correia para um lote que inclui vereadores."
    }
  ],
  dynamicStatsCopy: {
    totalTitle: "Valor documentado",
    totalSubtitle: "receitas estimaveis",
    paymentsTitle: "Contratos visiveis",
    paymentsSubtitle: "servicos voluntarios",
    counterpartiesTitle: "Contrapartes",
    counterpartiesSubtitle: "nomes identificados",
    topTitle: "Maior valor",
    topSubtitle: "referencia individual"
  },
  fixedStats: [
    {
      id: "approval",
      title: "Conclusao oficial",
      subtitle: "parecer tecnico",
      icon: "scale",
      value: "Aprovacao",
      support: "Sem ressalvas",
      emphasis: "headline"
    },
    {
      id: "financial",
      title: "Fluxo financeiro",
      subtitle: "receita oficial",
      icon: "wallet",
      value: "R$ 0,00",
      compact: true
    }
  ],
  findingsLabel: "Achados do Teco",
  findingsTitle: "Aprovacao, estrutura da campanha e pagamento contabil centralizado",
  chartsCopy: {
    treemapLabel: "Base contratual",
    treemapTitle: "Valores estimaveis ligados as duas pessoas da militancia",
    radarLabel: "Teia de aranha",
    radarTitle: "Criticidade documental do caso Teco",
    barLabel: "Pontos-chave",
    barTitle: "Valores associados aos principais achados do lote"
  },
  tableSectionLabel: "Base do Teco",
  tableTitle: "Servicos voluntarios identificados na documentacao",
  tableMeta:
    "A tabela abaixo mostra os dois nomes vinculados a receita estimavel da campanha. Aqui os valores sao referencias documentais da militancia, e nao Pixs comprovados no extrato bancario oficial.",
  overview: {
    panelLabel: "Base documental",
    panelTitle: "Leitura formal e investigativa do caso Teco",
    note:
      "A pasta `teco` identifica documentalmente o candidato como Adelmo Cabral da Silva. O lote mistura parecer de diligencia, parecer conclusivo, extrato-resumo da prestacao e contratos de servico voluntario, alem de um PDF de suporte contabil emitido contra a campanha do Correia.",
    timeline: [
      { icon: "clock", label: "Prestacao entregue", value: "04/11/2024 - 21:39:25" },
      { icon: "file", label: "Parecer gerado", value: "19/11/2024 - 08:47:26" },
      { icon: "landmark", label: "Conclusao tecnica", value: "30/11/2024 - Pilar/AL" }
    ],
    metrics: [
      { label: "Receitas estimaveis declaradas", value: "R$ 2.824,00" },
      { label: "Fluxo financeiro oficial", value: "R$ 0,00" }
    ],
    summaryTitle: "Parecer tecnico conclusivo",
    summary: [
      "A unidade tecnica identificou inicialmente quatro pendencias: extratos mensais faltantes de outubro, certidao da contadora, falta de detalhamento dos contratos de militancia e necessidade de explicar as receitas estimaveis sem propaganda propria registrada.",
      "Segundo o parecer final, o candidato juntou os extratos das tres contas do Banco do Brasil, a certidao da profissional contabil, a identificacao dos militantes, a folha de ponto e fotografias das atividades.",
      "Com base nesses esclarecimentos, a conclusao formal foi pela aprovacao das contas de Adelmo Cabral da Silva."
    ],
    recommendationLabel: "Resultado formal",
    recommendation: "Aprovacao integral das contas, sem glosa final.",
    recommendationMeta: "Tecnica judiciaria identificada no parecer: Katharine Brandao Oliveira Carneiro Nobre.",
    secondarySections: [
      {
        label: "Leitura dos contratos",
        title: "Dois nomes sustentam toda a receita estimavel da campanha",
        conclusion:
          "O extrato-resumo oficial mostra apenas R$ 2.824,00 em servicos estimaveis, o que se encaixa no relato de duas pessoas atuando durante um mes na militancia e no suporte a agenda do candidato.",
        meta:
          "A base contratual visivel identifica Lucimar Cabral dos Santos e Josafa Cabral da Silva. O parecer final menciona especificamente a exigencia de documento e folha de ponto no caso de Josafa.",
        summary: [
          "O valor total se divide em duas frentes de R$ 1.412,00: despesas com pessoal e atividades de militancia e mobilizacao de rua.",
          "A justificativa apresentada foi de campanha integrada a chapa majoritaria, com foco em passeatas, reunioes e contato direto com eleitores, sem material grafico proprio.",
          "Os tres PDFs de extrato bancario que vieram como imagem nao ofereceram OCR util, mas o extrato-resumo oficial e o parecer convergem em apontar ausencia de receita financeira e de sobras."
        ],
        tone: "calm"
      },
      {
        label: "Comparacao com outros candidatos",
        title: "Rede propria curta e um elo contabil objetivo com o Correia",
        conclusion:
          "No cruzamento com Meio Kilo, Correia, Flavia, Davi e Nan, nao apareceu coincidencia nominal exata dentro da base propria do Adelmo. A unica sobreposicao objetiva do lote veio do documento contabil pago pela campanha do Correia.",
        meta:
          "O PDF de suporte registra Matheus Lessa de Azevedo Lopes e o CNPJ 56.350.337/0001-83 da campanha de Francis Correia Barros de Araujo Prefeito.",
        summary: [
          "Lucimar Cabral dos Santos e Josafa Cabral da Silva nao aparecem nas outras bases publicadas do site.",
          "Matheus Lessa ja estava no painel do Correia com R$ 16.000,00; o arquivo do Teco reproduz uma nota de R$ 8.000,00 e dois Pixs de R$ 4.000,00 ligados a esse mesmo caso.",
          "A leitura mais prudente e de servico contabil centralizado e pago pelo Correia, e nao de gasto autonomo do Adelmo."
        ],
        tone: "warn"
      },
      {
        label: "Analise do painel",
        title: "O dado mais sensivel aqui nao e a conta, e a centralizacao do servico contabil",
        conclusion:
          "Do ponto de vista tecnico-eleitoral, o caso do Adelmo termina limpo e aprovado. O ponto que exige contexto e o documento que mostra o Correia como pagador do servico contabil que abrange tambem candidatos a vereador.",
        meta: "Base de leitura: parecer de diligencia, parecer conclusivo, extrato-resumo oficial, contratos anexados e nota fiscal emitida contra a campanha do Correia.",
        summary: [
          "A campanha formalmente documentada e pequena, baseada em dois apoios voluntarios e sem fluxo financeiro oficial identificado no extrato-resumo da prestacao.",
          "A presenca do documento do Correia deixa de ser lida como simples contaminacao quando se observa que a nota descreve servicos contabeis voltados a vereadores e diretorios, com pagamento centralizado no majoritario.",
          "Neste painel, a analise mais responsavel e manter separados dois planos: contas aprovadas do Adelmo, de um lado, e o lastro do pagamento contabil feito pelo Correia, de outro."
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
