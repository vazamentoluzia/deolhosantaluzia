import { CandidateCaseData, FindingItem, PaymentAlert, PaymentItem, RadarPoint } from "../types";

const payments: PaymentItem[] = [
  {
    document: "ZEZE-rubrica-impressos",
    name: "Publicidade impressa (7.500 santinhos + 150 adesivos)",
    count: 1,
    total: 712.5,
    type: "PJ"
  },
  {
    document: "ZEZE-rubrica-advocacia",
    name: "Servicos advocaticios declarados como apoio estimavel",
    count: 1,
    total: 500,
    type: "PJ"
  },
  {
    document: "ZEZE-rubrica-contabil",
    name: "Servicos contabeis declarados como apoio estimavel",
    count: 1,
    total: 785.71,
    type: "PJ"
  }
];

const directPaymentAlerts: Record<string, PaymentAlert[]> = {
  "ZEZE-rubrica-impressos": [
    {
      title: "Rubrica grafica coincide com o lote do Meio Kilo e da Maysa",
      detail:
        "O parecer do Zeze fala em 7.500 santinhos e 150 adesivos. A pasta traz a mesma NFS-e da Speed Graf emitida para Werdley Thiago Silva Amaral, cujo descritivo distribui exatamente esse lote unitario por vereador.",
      level: "medio",
      source: "inferencia"
    }
  ],
  "ZEZE-rubrica-advocacia": [
    {
      title: "Bloco juridico reaparece no padrao numerico do majoritario",
      detail:
        "O extrato-resumo oficial registra R$ 500,00 em servicos advocaticios como recurso estimavel de outros candidatos. Esse mesmo valor aparece no painel do Meio Kilo dentro do pacote de apoio financeiro repassado a oito vereadores, embora o Zeze nao conste nominalmente naquela lista.",
      level: "medio",
      source: "inferencia"
    }
  ],
  "ZEZE-rubrica-contabil": [
    {
      title: "Bloco contabil replica a cifra de R$ 785,71 ja vista no Meio Kilo",
      detail:
        "A campanha declara R$ 785,71 em servicos contabeis estimaveis vindos de outros candidatos. O mesmo valor aparece nas transferencias registradas pelo Meio Kilo a oito vereadores, o que sugere matriz de apoio semelhante, ainda sem prova nominal direta para o Zeze.",
      level: "medio",
      source: "inferencia"
    }
  ]
};

const majorFindings: FindingItem[] = [
  {
    id: "zeze-aprovacao",
    title: "Parecer concluiu pela aprovacao com ressalvas",
    amount: 1998.21,
    severity: "baixo",
    category: "Resultado oficial",
    summary:
      "O parecer tecnico conclusivo de 28/11/2024 aprovou com ressalvas as contas de Zeze Mateus da Silva. As falhas remanescentes ficaram no plano formal das contas do Banco do Brasil.",
    evidence:
      "A tecnica registrou extratos zerados, contas nao declaradas sem movimento e atraso de 11 dias na abertura da conta de doacoes, sem apontar glosa financeira nem irregularidade material remanescente."
  },
  {
    id: "zeze-apoio-total",
    title: "Toda a campanha oficial visivel ficou ancorada em apoio estimavel de outros candidatos",
    amount: 1998.21,
    severity: "medio",
    category: "Estrutura da campanha",
    summary:
      "O extrato-resumo oficial mostra R$ 1.998,21 em recursos de outros candidatos, todos estimaveis em dinheiro e todos vinculados ao FEFC. Nao ha receita financeira nem saida bancaria efetivamente paga no recorte entregue.",
    evidence:
      "As tres rubricas declaradas sao R$ 712,50 em publicidade por materiais impressos, R$ 500,00 em servicos advocaticios e R$ 785,71 em servicos contabeis."
  },
  {
    id: "zeze-speedgraf",
    title: "O elo material mais forte leva ao Meio Kilo e ao mesmo lote grafico visto na Maysa",
    amount: 712.5,
    severity: "medio",
    category: "Rede cruzada",
    summary:
      "A quantidade citada no parecer da Zeze para impressos, 7.500 santinhos e 150 adesivos, coincide exatamente com o lote unitario por vereador descrito na NFS-e da Speed Graf emitida para Werdley Thiago Silva Amaral.",
    evidence:
      "Essa mesma NFS-e ja apareceu na pasta da Maysa. No caso do Zeze, ela reforca a leitura de material grafico centralizado no majoritario e depois refletido como despesa estimavel do vereador.",
    relatedDocuments: ["11062146000188"]
  },
  {
    id: "zeze-padrao-numerico",
    title: "Os blocos de R$ 500,00 e R$ 785,71 repetem o desenho numerico do pacote do majoritario",
    amount: 1285.71,
    severity: "medio",
    category: "Padrao de apoio",
    summary:
      "As duas rubricas nao graficas da Zeze somam R$ 1.285,71, exatamente a mesma composicao numerica das transferencias de R$ 785,71 e R$ 500,00 registradas no painel do Meio Kilo para oito candidatos a vereador.",
    evidence:
      "Aqui a leitura e inferencial: o Zeze nao aparece nominalmente na lista de oito vereadores publicada no painel do Meio Kilo. O que coincide e o desenho dos valores e a origem em apoio de outros candidatos."
  }
];

const radarData: RadarPoint[] = [
  { metric: "Glosa final", criticity: 12, acceptable: 25 },
  { metric: "Rastreabilidade bancaria", criticity: 34, acceptable: 25 },
  { metric: "Concentracao do apoio", criticity: 52, acceptable: 25 },
  { metric: "Rede cruzada externa", criticity: 74, acceptable: 25 },
  { metric: "Lastro documental", criticity: 26, acceptable: 25 },
  { metric: "Sobras financeiras", criticity: 6, acceptable: 25 }
];

export const zezeCase: CandidateCaseData = {
  id: "zeze",
  navLabel: "Zeze",
  badges: ["Aprovacao com ressalvas", "Apoio estimavel de outros candidatos", "Mesmo lote grafico do Meio Kilo e da Maysa"],
  heroTitle: "Mapa investigativo da campanha de Zeze Mateus da Silva",
  heroDescription:
    "A pasta `Zeze` identifica documentalmente o candidato como Zeze Mateus da Silva. O painel cruza o parecer conclusivo, o extrato-resumo da prestacao de contas, os extratos zerados do Banco do Brasil e a NFS-e da Speed Graf emitida para Werdley Thiago Silva Amaral para separar o que ficou apenas como impropriedade formal do que sugere apoio centralizado do majoritario.",
  subjectLine: "Candidato a vereador analisado nos documentos: Zeze Mateus da Silva, de Santa Luzia do Norte - AL.",
  heroCallouts: [
    {
      label: "Apoio estimavel",
      value: "R$ 1.998,21",
      detail: "100% da receita oficial veio de outros candidatos, sem ingresso financeiro na conta."
    },
    {
      label: "Resultado oficial",
      value: "Aprovacao com ressalvas",
      detail: "As ressalvas remanescentes ficaram nas contas do Banco do Brasil e na abertura tardia da conta de doacoes."
    },
    {
      label: "Elo grafico",
      value: "7.500 + 150",
      detail: "Mesmo lote unitario de santinhos e adesivos presente na nota da Speed Graf do Werdley."
    }
  ],
  dynamicStatsCopy: {
    totalTitle: "Valor oficial",
    totalSubtitle: "apoio estimavel",
    paymentsTitle: "Rubricas",
    paymentsSubtitle: "do apoio",
    counterpartiesTitle: "Frentes",
    counterpartiesSubtitle: "de despesa",
    topTitle: "Maior rubrica",
    topSubtitle: "extrato-resumo"
  },
  fixedStats: [
    {
      id: "approval",
      title: "Conclusao oficial",
      subtitle: "parecer tecnico",
      icon: "scale",
      value: "Aprovacao com ressalvas",
      support: "Ressalvas formais",
      emphasis: "headline"
    },
    {
      id: "financial",
      title: "Fluxo bancario",
      subtitle: "extratos entregues",
      icon: "wallet",
      value: "R$ 0,00",
      support: "Tres contas zeradas",
      compact: true
    }
  ],
  findingsLabel: "Achados do Zeze",
  findingsTitle: "Ressalvas formais e padrao de apoio centralizado do majoritario",
  chartsCopy: {
    treemapLabel: "Extrato-resumo oficial",
    treemapTitle: "Rubricas estimaveis declaradas no caso Zeze",
    radarLabel: "Teia de aranha",
    radarTitle: "Criticidade documental e rede cruzada no caso Zeze",
    barLabel: "Pontos-chave",
    barTitle: "Valores associados aos principais achados do lote"
  },
  tableSectionLabel: "Base da Zeze",
  tableTitle: "Rubricas estimaveis declaradas e leitura investigativa",
  tableMeta:
    "A tabela abaixo nao lista Pixs nem recebedores bancarios, porque os extratos do lote vieram zerados. Ela reconstrui as tres rubricas estimaveis declaradas no extrato-resumo oficial e cruza essas cifras com os documentos do Meio Kilo e da Maysa.",
  overview: {
    panelLabel: "Base documental",
    panelTitle: "Leitura formal e investigativa do caso Zeze",
    note:
      "A pasta `Zeze` mistura um parecer tecnico conclusivo legivel, um extrato-resumo oficial da prestacao de contas, extratos zerados do Banco do Brasil e a mesma NFS-e da Speed Graf ja localizada na pasta da Maysa e emitida contra Werdley Thiago Silva Amaral.",
    timeline: [
      { icon: "clock", label: "Prestacao entregue", value: "30/10/2024 - 17:48:53" },
      { icon: "file", label: "Parecer gerado", value: "17/11/2024 - 12:35:27" },
      { icon: "landmark", label: "Conclusao tecnica", value: "28/11/2024 - Pilar/AL" }
    ],
    metrics: [
      { label: "Recursos de outros candidatos", value: "R$ 1.998,21" },
      { label: "Fluxo financeiro oficial", value: "R$ 0,00" }
    ],
    summaryTitle: "Parecer tecnico conclusivo",
    summary: [
      "A unidade tecnica cobrou inicialmente os extratos de outubro das contas 25356-1, 25355-3 e 25354-5, alem de explicacoes sobre tres contas do Banco do Brasil nao declaradas e sem acesso efetivo pelo candidato.",
      "Segundo o parecer final, os extratos faltantes das contas declaradas foram juntados, as contas nao declaradas ficaram sem movimentacao e o atraso de 11 dias na abertura da conta 25354-5 foi tratado como impropriedade formal.",
      "No item do material de campanha, o candidato afirmou que ele proprio distribuiu os 7.500 santinhos e 150 adesivos recebidos como receita estimavel. O ponto foi considerado sanado.",
      "Com isso, a conclusao formal ficou em aprovacao com ressalvas das contas."
    ],
    recommendationLabel: "Resultado formal",
    recommendation: "Aprovacao com ressalvas das contas.",
    recommendationMeta: "Tecnica judiciaria identificada no parecer: Katharine Brandao Oliveira Carneiro Nobre.",
    secondarySections: [
      {
        label: "Leitura dos documentos",
        title: "A campanha oficial do lote e inteiramente estimavel e sem Pixs",
        conclusion:
          "No recorte entregue, o caso do Zeze nao opera por fluxo financeiro, mas por apoio declarado de outros candidatos. Os extratos bancarios do Banco do Brasil aparecem zerados, enquanto o extrato-resumo concentra R$ 1.998,21 em tres rubricas estimaveis.",
        meta:
          "As tres contas declaradas que ficaram legiveis no lote, 25355-3, 25356-1 e 25354-5, aparecem sem movimentacao. O mesmo vale para as contas nao declaradas consultadas eletronicamente no parecer.",
        summary: [
          "O extrato-resumo oficial divide a campanha em R$ 712,50 de publicidade por materiais impressos, R$ 500,00 de servicos advocaticios e R$ 785,71 de servicos contabeis.",
          "Como o proprio parecer confirma ausencia de prejuizo a analise e ausencia de movimentacao nas contas paralelas, a ressalva final nao recai sobre caixa oculto, mas sobre defeito formal de abertura e declaracao bancaria.",
          "Isso faz da Zeze um caso documentalmente pequeno, mas politicamente relevante para entender como custos de campanha podem ser centralizados fora do caixa financeiro do vereador."
        ],
        tone: "calm"
      },
      {
        label: "Comparacao com outros candidatos",
        title: "O elo objetivo esta com Meio Kilo e Maysa; nos demais casos nao ha match nominal visivel",
        conclusion:
          "O cruzamento mais forte do Zeze nao e com Correia, Flavia, Davi, Nan, Teco ou Dino, mas com o bloco do Meio Kilo e com a pasta da Maysa. O documento-chave e a NFS-e da Speed Graf emitida para Werdley Thiago Silva Amaral.",
        meta:
          "A comparacao aqui combina documento compartilhado, coincidencia exata das quantidades de impressos e repeticao do padrao numerico de R$ 500,00 e R$ 785,71.",
        summary: [
          "A pasta do Zeze repete o mesmo lote grafico citado na Maysa: 7.500 santinhos e 150 adesivos, exatamente a cota unitaria por vereador descrita na nota da Speed Graf do Meio Kilo.",
          "Os valores de R$ 500,00 e R$ 785,71 tambem reproduzem o desenho das transferencias registradas pelo Meio Kilo a oito vereadores, embora o Zeze nao apareca nominalmente naquela relacao.",
          "Fora desse eixo, o lote do Zeze nao trouxe nomes de prestadores juridicos ou contabeis que permitissem coincidencia nominal segura com Correia, Flavia, Davi, Nan, Teco ou Dino."
        ],
        tone: "warn"
      },
      {
        label: "Analise do painel",
        title: "O caso sugere apoio centralizado do majoritario com lastro mais claro do que no caso Maysa",
        conclusion:
          "O Zeze parece integrar o mesmo modelo politico de apoio centralizado do majoritario, mas de forma mais limpa no papel: o proprio extrato-resumo oficial ja assume que a campanha inteira veio de outros candidatos e distribui esse apoio em tres rubricas estimaveis.",
        meta: "Base de leitura: parecer tecnico conclusivo, extrato-resumo oficial, extratos zerados do Banco do Brasil e NFS-e da Speed Graf emitida contra Werdley Thiago Silva Amaral.",
        summary: [
          "A prova mais forte e o encaixe exato entre o lote grafico citado no parecer do Zeze e a nota da Speed Graf emitida para o Meio Kilo, documento que tambem apareceu na pasta da Maysa.",
          "Ja os R$ 500,00 de advocacia e os R$ 785,71 de contabilidade sugerem o mesmo pacote numerico de suporte visto no painel do Meio Kilo, mas aqui isso continua como inferencia, nao como prova nominal fechada.",
          "No conjunto, a leitura mais responsavel e a de campanha aprovada com ressalvas formais, porem sustentada por uma engenharia de custos politicos centralizada no majoritario e depois espelhada como receita estimavel do vereador."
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
