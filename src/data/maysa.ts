import { CandidateCaseData, FindingItem, PaymentAlert, PaymentItem, RadarPoint } from "../types";

const payments: PaymentItem[] = [
  { document: "56999099000131", name: "Pablo Di Lucas Cosme da Silva", count: 2, total: 150, type: "PJ" },
  { document: "31040816000172", name: "Thalisson Rufino Mascarenhas", count: 1, total: 600, type: "PJ" }
];

const directPaymentAlerts: Record<string, PaymentAlert[]> = {
  "56999099000131": [
    {
      title: "Duas NFS-es pequenas fecham nos Pixs de setembro e outubro",
      detail:
        "As notas fiscais de Pablo Di Lucas Cosme da Silva registram R$ 75,00 em 26/09/2024 e R$ 75,00 em 04/10/2024, valores que reaparecem no extrato da conta de doacao da candidata.",
      level: "baixo",
      source: "parecer"
    }
  ],
  "31040816000172": [
    {
      title: "Jingle documentado por nota de R$ 600,00",
      detail:
        "A NFS-e de Thalisson Rufino Mascarenhas registra R$ 600,00 pela gravacao de um jingle politico, em linha com um dos envios Pix de R$ 600,00 visiveis em 21/08/2024.",
      level: "baixo",
      source: "parecer"
    },
    {
      title: "O mesmo nome reaparece no caso Edson",
      detail:
        "Na decisao de Edson Cicero Albino, Thalison Rufino Mascarenhas aparece como doador estimavel de jingle. Isso cria um novo cruzamento nominal entre os dois lotes.",
      level: "baixo",
      source: "decisao"
    }
  ]
};

const majorFindings: FindingItem[] = [
  {
    id: "maysa-aprovacao",
    title: "Parecer concluiu pela aprovacao com ressalvas",
    amount: 1350,
    severity: "baixo",
    category: "Resultado oficial",
    summary:
      "O parecer tecnico conclusivo de 28/11/2024 aprovou com ressalvas as contas de Maysa Monteiro da Silva. A impropriedade remanescente foi tratada como formal.",
    evidence:
      "A tecnica registrou que as contas do Banco do Brasil nao declaradas nao tiveram movimentacao, de modo que a falta dos extratos completos nao comprometeu a regularidade final das contas."
  },
  {
    id: "maysa-fornecedores",
    title: "Os fornecedores documentados no lote somam R$ 750,00",
    amount: 750,
    severity: "baixo",
    category: "Base direta da candidata",
    summary:
      "As notas fiscais legiveis da pasta fecham R$ 150,00 com Pablo Di Lucas Cosme da Silva, por adesivos, e R$ 600,00 com Thalisson Rufino Mascarenhas, pela gravacao do jingle.",
    evidence:
      "Esses tres documentos foram justamente os que a unidade tecnica exigiu na diligencia e reconheceu como suficientes para sanar o item 2 do parecer."
  },
  {
    id: "maysa-fluxo-extra",
    title: "O extrato legivel mostra R$ 1.350,00, acima dos R$ 750,00 com nota fiscal localizada",
    amount: 600,
    severity: "medio",
    category: "Limite do lote",
    summary:
      "A conta de doacao da Caixa mostra quatro creditos e quatro saidas que totalizam R$ 1.350,00: dois blocos de R$ 600,00 em agosto e dois blocos de R$ 75,00 em setembro e outubro.",
    evidence:
      "No recorte legivel da pasta, os documentos fecham diretamente um bloco de R$ 600,00 e os dois pagamentos de R$ 75,00. Resta um segundo movimento de R$ 600,00 sem contraparte legivel nos anexos que deram OCR util."
  },
  {
    id: "maysa-meio-kilo",
    title: "O cruzamento com o Meio Kilo aponta apoio financeiro e material",
    amount: 1285.71,
    severity: "medio",
    category: "Rede cruzada",
    summary:
      "No dataset do Meio Kilo, Maysa aparece como destinataria de duas transferencias de campanha, R$ 785,71 em 09/09/2024 e R$ 500,00 em 30/09/2024, totalizando R$ 1.285,71.",
    evidence:
      "A pasta da Maysa tambem traz uma NFS-e de R$ 20.775,00 da Speed Graf emitida para Werdley Thiago Silva Amaral, com anotacao manuscrita sugerindo o registro de doacoes aos vereadores. Isso e compativel com a defesa da candidata de que o material impresso foi doado pelo majoritario."
  },
  {
    id: "maysa-edson",
    title: "Thalisson Rufino conecta Maysa e Edson pelo eixo do jingle",
    amount: 600,
    severity: "baixo",
    category: "Comparacao cruzada",
    summary:
      "O nome de Thalisson Rufino Mascarenhas, que aparece na Maysa com nota de R$ 600,00 para gravacao de jingle, tambem surge no parecer do Edson como doador estimavel desse mesmo tipo de servico.",
    evidence:
      "Na Maysa, o nome esta na base direta dos fornecedores. No Edson, a decisao registra expressamente a doacao estimavel de jingles realizada por THALISON RUFINO MASCARENHAS."
  },
  {
    id: "maysa-olegario",
    title: "A nota juridica do Meio Kilo ficou periferica no caso Maysa",
    amount: 10000,
    severity: "baixo",
    category: "Documento acessorio",
    summary:
      "O lote inclui uma NFS-e de Olegario e Teixeira Advocacia, no valor de R$ 10.000,00, emitida contra a campanha de Werdley Thiago Silva Amaral.",
    evidence:
      "Diferentemente da nota da Speed Graf, esse documento nao se conecta diretamente aos itens discutidos no parecer da Maysa. Por isso, ele foi tratado apenas como anexo periferico, sem peso central na leitura das contas dela."
  }
];

const radarData: RadarPoint[] = [
  { metric: "Glosa final", criticity: 10, acceptable: 25 },
  { metric: "Rastreabilidade", criticity: 24, acceptable: 25 },
  { metric: "Concentracao de gasto", criticity: 22, acceptable: 25 },
  { metric: "Rede cruzada externa", criticity: 58, acceptable: 25 },
  { metric: "Lastro documental", criticity: 34, acceptable: 25 },
  { metric: "Sobras financeiras", criticity: 8, acceptable: 25 }
];

export const maysaCase: CandidateCaseData = {
  id: "maysa",
  navLabel: "Maysa",
  badges: ["Aprovacao com ressalvas", "Elo material com o Meio Kilo", "Novo cruzamento nominal com Edson"],
  heroTitle: "Mapa investigativo da campanha de Maysa Monteiro da Silva",
  heroDescription:
    "A pasta `Maysa` identifica documentalmente a candidata como Maysa Monteiro da Silva. O painel cruza o parecer conclusivo, os poucos documentos financeiros legiveis, os anexos do Meio Kilo e o novo cruzamento nominal com o caso Edson para separar o que e despesa propria, o que e apoio do majoritario e o que ficou sem lastro completo no recorte entregue.",
  subjectLine: "Candidata a vereadora analisada nos documentos: Maysa Monteiro da Silva.",
  heroCallouts: [
    {
      label: "Fluxo bancario legivel",
      value: "R$ 1.350,00",
      detail: "Quatro creditos e quatro saidas na conta de doacao da Caixa."
    },
    {
      label: "Resultado oficial",
      value: "Aprovacao com ressalvas",
      detail: "A ressalva final ficou concentrada nas contas do Banco do Brasil nao declaradas e sem movimento."
    },
    {
      label: "Elo com Meio Kilo",
      value: "R$ 1.285,71",
      detail: "No painel do majoritario, Maysa aparece em duas transferencias de campanha."
    }
  ],
  dynamicStatsCopy: {
    totalTitle: "Fornecedores",
    totalSubtitle: "com nota fiscal",
    paymentsTitle: "Lancamentos",
    paymentsSubtitle: "com lastro",
    counterpartiesTitle: "Contrapartes",
    counterpartiesSubtitle: "documentadas",
    topTitle: "Maior destino",
    topSubtitle: "base documentada"
  },
  fixedStats: [
    {
      id: "approval",
      title: "Conclusao oficial",
      subtitle: "parecer tecnico",
      icon: "scale",
      value: "Aprovacao com ressalvas",
      support: "Impropriedade formal",
      emphasis: "headline"
    },
    {
      id: "meio-kilo-link",
      title: "Apoio cruzado",
      subtitle: "painel Meio Kilo",
      icon: "landmark",
      value: "R$ 1.285,71",
      support: "2 transferencias"
    }
  ],
  findingsLabel: "Achados da Maysa",
  findingsTitle: "Ressalva formal, fluxo parcial e vinculo com o majoritario",
  chartsCopy: {
    treemapLabel: "Base documentada",
    treemapTitle: "Fornecedores com nota fiscal no caso Maysa",
    radarLabel: "Teia de aranha",
    radarTitle: "Criticidade documental e rede cruzada no caso Maysa",
    barLabel: "Pontos-chave",
    barTitle: "Valores associados aos principais achados do lote"
  },
  tableSectionLabel: "Base da Maysa",
  tableTitle: "Fornecedores documentados e leitura investigativa",
  tableMeta:
    "A tabela abaixo mostra apenas as despesas que fecharam com nota fiscal legivel no lote. O extrato da conta de doacao revela ainda um bloco adicional de R$ 600,00 sem contraparte identificavel nos anexos com OCR util.",
  overview: {
    panelLabel: "Base documental",
    panelTitle: "Leitura formal e investigativa do caso Maysa",
    note:
      "A pasta `Maysa` mistura o parecer conclusivo da candidata, notas fiscais de adesivos e jingle, um comprovante Pix de R$ 75,00 e dois documentos emitidos contra a campanha de Werdley Thiago Silva Amaral. No cruzamento mais recente, surgiu ainda um novo elo nominal com o caso Edson por meio do nome Thalisson Rufino Mascarenhas.",
    timeline: [
      { icon: "clock", label: "Prestacao entregue", value: "05/11/2024 - 11:46:28" },
      { icon: "file", label: "Parecer gerado", value: "18/11/2024 - 09:16:19" },
      { icon: "landmark", label: "Conclusao tecnica", value: "28/11/2024 - Pilar/AL" }
    ],
    metrics: [
      { label: "Fluxo bancario legivel no lote", value: "R$ 1.350,00" },
      { label: "Despesas com nota fiscal legivel", value: "R$ 750,00" }
    ],
    summaryTitle: "Parecer tecnico conclusivo",
    summary: [
      "A unidade tecnica inicialmente cobrou extratos faltantes das contas da Caixa e do Banco do Brasil, notas fiscais de Pablo Di Lucas Cosme da Silva e Thalisson Rufino Mascarenhas, esclarecimento sobre contas do Banco do Brasil nao declaradas e explicacao sobre a distribuicao do material grafico e do jingle.",
      "A candidata apresentou os extratos da Caixa, as notas fiscais exigidas e afirmou que as contas do Banco do Brasil nao foram utilizadas. A tecnica confirmou que essas contas nao tiveram movimentacao, tratando o ponto como impropriedade formal.",
      "No item do material de campanha, a candidata sustentou que a distribuicao foi feita por ela mesma e que o jingle circulou apenas em grupos de WhatsApp, o que foi aceito no parecer final."
    ],
    recommendationLabel: "Resultado formal",
    recommendation: "Aprovacao com ressalvas das contas.",
    recommendationMeta: "Tecnica judiciaria identificada no parecer: Katharine Brandao Oliveira Carneiro Nobre.",
    secondarySections: [
      {
        label: "Leitura dos documentos",
        title: "A base direta fecha R$ 750,00, mas o extrato legivel movimenta R$ 1.350,00",
        conclusion:
          "No recorte documental que ficou legivel, os gastos diretos da Maysa aparecem em tres notas fiscais: duas de R$ 75,00 com Pablo Di Lucas e uma de R$ 600,00 com Thalisson Rufino. O extrato, porem, mostra dois pares de R$ 600,00 e dois pares de R$ 75,00.",
        meta:
          "O comprovante Pix de 04/10/2024 revela que um dos creditos de R$ 75,00 saiu da propria Maysa para a conta da campanha e foi imediatamente enviado para pagamento.",
        summary: [
          "Na conta de doacao da Caixa, o lote legivel mostra credito e saida de R$ 600,00 em 21/08/2024, novo credito e saida de R$ 600,00 em 22/08/2024, credito de R$ 75,00 em 25/09/2024 com saida em 26/09/2024 e novo credito de R$ 75,00 em 04/10/2024 com saida no mesmo dia.",
          "Os documentos legiveis fecham com seguranca o jingle de R$ 600,00 e os dois adesivos de R$ 75,00, mas nao esclarecem quem recebeu o segundo bloco de R$ 600,00 visto no extrato.",
          "Isso nao gerou desaprovacao no parecer, mas limita a reconstrucao fina do fluxo dentro da pasta entregue."
        ],
        tone: "calm"
      },
      {
        label: "Comparacao com outros candidatos",
        title: "O elo dominante segue no Meio Kilo, mas surgiu um cruzamento novo com o Edson",
        conclusion:
          "A conexao mais forte da Maysa continua no Meio Kilo, mas a validacao geral do lote revelou um novo cruzamento nominal com o Edson: o nome de Thalisson Rufino Mascarenhas aparece nos dois casos.",
        meta:
          "O Meio Kilo permanece como eixo dominante por causa das transferencias de campanha e da nota da Speed Graf. O Edson entra agora como coincidencia nominal objetiva no bloco do jingle.",
        summary: [
          "No dataset do Meio Kilo, Maysa consta como destinataria de R$ 785,71 em 09/09/2024 e R$ 500,00 em 30/09/2024, totalizando R$ 1.285,71.",
          "A NFS-e da Speed Graf, no valor de R$ 20.775,00, foi emitida para Werdley e veio acompanhada de anotacao manuscrita que sugere o registro de doacoes aos vereadores.",
          "Na validacao da pasta `edson`, a decisao registrou THALISON RUFINO MASCARENHAS como doador estimavel de jingle. Isso cria um match nominal novo com a Maysa, sem substituir o papel central do Meio Kilo na arquitetura do caso."
        ],
        tone: "warn"
      },
      {
        label: "Analise do painel",
        title: "O caso indica modelo de apoio centralizado, mas com prova incompleta dentro da pasta",
        conclusion:
          "A leitura mais forte do lote da Maysa e a de campanha pequena, formalmente aprovada com ressalvas, mas sustentada por uma engrenagem maior de apoio do majoritario. O problema e que a pasta entregue prova isso apenas em parte.",
        meta: "Base de leitura: parecer tecnico conclusivo, extrato em imagem, NFS-es de fornecedores da candidata e documentos anexados da campanha de Werdley Thiago Silva Amaral.",
        summary: [
          "O elo material mais convincente com o Meio Kilo e a nota da Speed Graf, porque ela casa com o item do parecer que fala em materiais impressos doados pelo majoritario e ainda traz anotacao manuscrita orientando o registro dessas doacoes aos vereadores.",
          "O novo cruzamento com o Edson reforca que o eixo do jingle nao ficou isolado na pasta da Maysa: o mesmo nome de fornecedor ou doador reaparece em outro lote do municipio.",
          "Ja a nota juridica de Olegario e Teixeira Advocacia apareceu na pasta, mas nao se conecta diretamente aos itens saneados no parecer da Maysa e ficou fora do nucleo duro da analise.",
          "No conjunto, o caso nao aponta rombo, mas sugere um modelo em que parte do custo politico e concentrado na campanha majoritaria e depois refletido, de forma fragmentada, nas prestacoes dos candidatos proporcionais."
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
