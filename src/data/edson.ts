import { CandidateCaseData, FindingItem, PaymentAlert, PaymentItem, RadarPoint } from "../types";

const payments: PaymentItem[] = [
  { document: "02607643410", name: "Thalison Rufino Mascarenhas", count: 1, total: 400, type: "PF" },
  { document: "03294157436", name: "Denison Almeida Pontes", count: 1, total: 1412, type: "PF" },
  { document: "04207609466", name: "Sylvano da Silva Clemente", count: 1, total: 1412, type: "PF" },
  { document: "06928735478", name: "Martha Silva Omena de Oliveira", count: 1, total: 1412, type: "PF" },
  { document: "01058234407", name: "Tulio Prado do Nascimento", count: 1, total: 1412, type: "PF" },
  { document: "02465706474", name: "Ortis Albino Vicente", count: 1, total: 1412, type: "PF" },
  { document: "04536535454", name: "Sylvan da Silva Clemente", count: 1, total: 700, type: "PF" },
  { document: "05417367443", name: "Manoel Francisco da Silva Neto", count: 1, total: 700, type: "PF" }
];

const volunteerAlert: PaymentAlert = {
  title: "Contrato nao remunerado de militancia com valor estimado",
  detail:
    "O contrato fixa servico voluntario de militancia e divulgacao entre 05/09/2024 e 05/10/2024, com carga semanal maxima de 44 horas e valor estimado de R$ 1.412,00. A pasta trouxe ainda documento pessoal e comprovantes auxiliares dos militantes.",
  level: "baixo",
  source: "decisao"
};

const directPaymentAlerts: Record<string, PaymentAlert[]> = {
  "02607643410": [
    {
      title: "Termo de doacao fixa o jingle em R$ 400,00",
      detail:
        "O termo de doacao de 10/09/2024 registra que Thalison Rufino Mascarenhas doou a producao do jingle da campanha, sem remuneracao, por valor estimado de R$ 400,00.",
      level: "baixo",
      source: "decisao"
    }
  ],
  "03294157436": [volunteerAlert],
  "04207609466": [volunteerAlert],
  "06928735478": [volunteerAlert],
  "01058234407": [volunteerAlert],
  "02465706474": [volunteerAlert],
  "04536535454": [
    {
      title: "Contrato remunerado de R$ 700,00 com Pix comprovado",
      detail:
        "Sylvan da Silva Clemente aparece no contrato remunerado para militancia entre 22/09/2024 e 05/10/2024, por R$ 700,00, e a pasta traz comprovante Pix de 30/10/2024 saindo da conta da campanha para ele.",
      level: "baixo",
      source: "decisao"
    }
  ],
  "05417367443": [
    {
      title: "Contrato remunerado de R$ 700,00 com Pix comprovado",
      detail:
        "Manoel Francisco da Silva Neto aparece no contrato remunerado para militancia entre 22/09/2024 e 05/10/2024, por R$ 700,00, e a pasta traz comprovante Pix de 31/10/2024 saindo da conta da campanha para ele.",
      level: "baixo",
      source: "decisao"
    }
  ]
};

const majorFindings: FindingItem[] = [
  {
    id: "edson-aprovacao",
    title: "Parecer concluiu pela aprovacao das contas",
    amount: 8860,
    severity: "baixo",
    category: "Resultado oficial",
    summary:
      "O parecer tecnico conclusivo de 02/12/2024 aprovou integralmente as contas de Edson Cicero Albino. Com a pasta atualizada, o caso agora fecha com R$ 8.860,00 entre receitas e despesas totais.",
    evidence:
      "O extrato-resumo oficial mostra R$ 7.460,00 em receitas estimaveis de pessoas fisicas, R$ 1.400,00 em recursos proprios financeiros e R$ 8.860,00 de despesas totais, com saldo final zerado."
  },
  {
    id: "edson-voluntarios",
    title: "Cinco contratos nao remunerados somam os R$ 7.060,00 da militancia estimavel",
    amount: 7060,
    severity: "medio",
    category: "Militancia estimavel",
    summary:
      "A pasta agora identifica nominalmente os cinco contratos de servico voluntario que sustentam a rubrica de militancia estimavel: Denison, Sylvano, Martha, Tulio e Ortis, todos por R$ 1.412,00.",
    evidence:
      "Os cinco contratos nao remunerados repetem a mesma estrutura: militancia e divulgacao por ate 44 horas semanais, de 05/09/2024 a 05/10/2024, com valor estimado individual de R$ 1.412,00."
  },
  {
    id: "edson-remunerados",
    title: "Dois contratos remunerados fecham a despesa financeira de R$ 1.400,00",
    amount: 1400,
    severity: "baixo",
    category: "Militancia contratada",
    summary:
      "Manoel Francisco da Silva Neto e Sylvan da Silva Clemente aparecem como os dois militantes remunerados do caso, por R$ 700,00 cada, exatamente como sugeria o parecer.",
    evidence:
      "Os comprovantes Pix de 30/10/2024 e 31/10/2024 mostram as transferencias de R$ 700,00 feitas pela campanha para Sylvan e Manoel, fechando o total financeiro de R$ 1.400,00."
  },
  {
    id: "edson-jingle",
    title: "O jingle da campanha foi documentado por termo de doacao de R$ 400,00",
    amount: 400,
    severity: "baixo",
    category: "Jingle documentado",
    summary:
      "O termo de doacao de Thalison Rufino Mascarenhas fixou em R$ 400,00 a producao do jingle da campanha de Edson Cicero Albino.",
    evidence:
      "A pasta traz o termo de doacao assinado em 10/09/2024 e o extrato-resumo oficial repete esse mesmo valor na rubrica de producao de jingles, vinhetas e slogans."
  },
  {
    id: "edson-recursos-proprios",
    title: "Os recursos proprios de Edson ficaram documentados por Pix de R$ 1.400,00",
    amount: 1400,
    severity: "baixo",
    category: "Recursos proprios",
    summary:
      "A pasta agora traz tambem o comprovante Pix de R$ 1.400,00 saindo de Edson Cicero Albino para a conta da campanha, corroborando a explicacao aceita no parecer.",
    evidence:
      "O parecer ja havia admitido os contracheques como prova de capacidade financeira. Com o comprovante bancario anexado, o aporte proprio de R$ 1.400,00 deixou de depender apenas da narrativa defensiva."
  }
];

const radarData: RadarPoint[] = [
  { metric: "Glosa final", criticity: 6, acceptable: 25 },
  { metric: "Rastreabilidade", criticity: 18, acceptable: 25 },
  { metric: "Concentracao de gasto", criticity: 42, acceptable: 25 },
  { metric: "Comparacao documental", criticity: 24, acceptable: 25 },
  { metric: "Lastro documental", criticity: 14, acceptable: 25 },
  { metric: "Sobras financeiras", criticity: 4, acceptable: 25 }
];

export const edsonCase: CandidateCaseData = {
  id: "edson",
  navLabel: "Edson",
  badges: ["Contas aprovadas", "Militancia documentada", "Extrato-resumo conferido"],
  heroTitle: "Mapa investigativo da campanha de Edson Cicero Albino",
  heroDescription:
    "A pasta `edson` deixou de ser apenas um parecer isolado. Agora ela fecha a estrutura material do caso com extrato-resumo oficial, 7 contratos de militancia, 2 Pixs de pagamento, 1 Pix de recursos proprios, termo de doacao do jingle e documentos graficos anexos.",
  subjectLine: "Candidato a vereador analisado nos documentos: Edson Cicero Albino.",
  heroCallouts: [
    {
      label: "Resultado oficial",
      value: "Aprovacao das contas",
      detail: "A unidade tecnica considerou todas as pendencias saneadas ao final da diligencia."
    },
    {
      label: "Despesa total mapeada",
      value: "R$ 8.860,00",
      detail: "R$ 7.460,00 em despesas estimaveis e R$ 1.400,00 em despesa financeira."
    },
    {
      label: "Contrapartes nominais",
      value: "8 nomes",
      detail: "Militantes, jingle e pagamentos com identificacao individualizada na pasta."
    }
  ],
  dynamicStatsCopy: {
    totalTitle: "Despesa mapeada",
    totalSubtitle: "com nome e valor",
    paymentsTitle: "Lancamentos",
    paymentsSubtitle: "mapeados",
    counterpartiesTitle: "Contrapartes",
    counterpartiesSubtitle: "identificadas",
    topTitle: "Maior contrato",
    topSubtitle: "militancia estimavel"
  },
  fixedStats: [
    {
      id: "approval",
      title: "Conclusao oficial",
      subtitle: "parecer tecnico",
      icon: "scale",
      value: "Aprovacao",
      support: "Sem glosa final",
      emphasis: "headline"
    },
    {
      id: "self-funding",
      title: "Recursos proprios",
      subtitle: "pix comprovado",
      icon: "wallet",
      value: "R$ 1.400,00",
      support: "Aporte do candidato",
      compact: true
    }
  ],
  findingsLabel: "Achados do Edson",
  findingsTitle: "Militancia nominalizada, jingle documentado e comprovantes Pix",
  chartsCopy: {
    treemapLabel: "Base nominal",
    treemapTitle: "Contrapartes identificadas na pasta atualizada do Edson",
    radarLabel: "Teia de aranha",
    radarTitle: "Criticidade documental do caso Edson",
    barLabel: "Pontos-chave",
    barTitle: "Valores associados aos principais achados do caso"
  },
  tableSectionLabel: "Base do Edson",
  tableTitle: "Contrapartes identificadas e leitura investigativa",
  tableMeta:
    "A tabela abaixo mostra as pessoas fisicas nominalmente identificadas nos contratos e termos do caso. Os documentos graficos anexos e a propria entrada de recursos do candidato nao entram aqui como recebedores diretos da campanha do vereador.",
  overview: {
    panelLabel: "Base documental",
    panelTitle: "Leitura formal e investigativa do caso Edson",
    note:
      "A pasta `edson` agora combina o parecer tecnico conclusivo com o extrato-resumo oficial, contratos de militancia, termos de doacao, comprovantes Pix e documentos graficos anexos. Isso permitiu sair da leitura por rubricas abstratas e reconstruir nomes e valores com mais precisao.",
    timeline: [
      { icon: "clock", label: "Prestacao entregue", value: "05/11/2024 - 00:11:29" },
      { icon: "file", label: "Extrato-resumo", value: "05/11/2024 - 00:12" },
      { icon: "landmark", label: "Conclusao tecnica", value: "02/12/2024 - Pilar/AL" }
    ],
    metrics: [
      { label: "Receitas e despesas totais do caso", value: "R$ 8.860,00" },
      { label: "Contrapartes nominais mapeadas", value: "8" }
    ],
    summaryTitle: "Parecer tecnico conclusivo e lastros adicionais",
    summary: [
      "O parecer cobrava extratos mensais das contas 25084-8 e 25083-0, esclarecimentos sobre os R$ 1.400,00 de recursos proprios, detalhamento do jingle de Thalison Rufino Mascarenhas e documentacao dos contratos de militancia. A pasta atualizada passou a fechar todos esses pontos com muito mais material.",
      "O extrato-resumo oficial registra R$ 7.460,00 em receitas estimaveis de pessoas fisicas, R$ 1.400,00 em recursos proprios financeiros e R$ 8.860,00 em despesas totais. Dentro disso, o jingle aparece com R$ 400,00 e a militancia com R$ 7.060,00 estimaveis mais R$ 1.400,00 financeiros.",
      "Os sete contratos de militancia distribuem esse valor entre cinco voluntarios de R$ 1.412,00 cada e dois remunerados de R$ 700,00, ambos estes ultimos com Pix comprovado. O aporte proprio de Edson tambem veio acompanhado do comprovante de transferencia para a conta da campanha."
    ],
    recommendationLabel: "Resultado formal",
    recommendation: "Aprovacao das contas.",
    recommendationMeta: "Tecnica judiciaria identificada no parecer: Katharine Brandao Oliveira Carneiro Nobre.",
    secondarySections: [
      {
        label: "Leitura dos documentos",
        title: "A pasta fecha a conta da militancia e do jingle com nomes e valores",
        conclusion:
          "A principal mudanca trazida pela pasta atualizada e que as rubricas do parecer deixaram de ser abstratas. Agora e possivel ligar quase toda a conta do Edson a pessoas fisicas identificadas, com contratos, comprovantes e valor individualizado.",
        meta:
          "Os cinco contratos nao remunerados repetem R$ 1.412,00, enquanto os dois contratos remunerados repetem R$ 700,00. O termo de Thalison fixa R$ 400,00 para o jingle.",
        summary: [
          "Denison Almeida Pontes, Sylvano da Silva Clemente, Martha Silva Omena de Oliveira, Tulio Prado do Nascimento e Ortis Albino Vicente compoem o bloco de R$ 7.060,00 da militancia estimavel.",
          "Sylvan da Silva Clemente e Manoel Francisco da Silva Neto formam o bloco financeiro de R$ 1.400,00, com Pixs de R$ 700,00 cada saindo da conta da campanha no fim de outubro.",
          "Com isso, o caso do Edson passou a ser um dos mais fechados do site em termos de relacao entre parecer, extrato-resumo e documentos de suporte."
        ],
        tone: "calm"
      },
      {
        label: "Contexto comparativo",
        title: "As comparacoes documentais ficaram em segundo plano neste caso",
        conclusion:
          "A pasta do Edson permite cotejos com outros casos do municipio, mas esses paralelos nao alteram a aprovacao das contas nem sustentam, por si so, leitura de irregularidade nova.",
        meta:
          "Neste painel, as coincidencias documentais foram tratadas apenas como contexto e nao como achado central do caso.",
        summary: [
          "Os documentos da pasta mostram uma campanha pequena, formalmente aprovada, com militancia local bem identificada e um jingle documentado por termo de doacao.",
          "Houve referencias documentais que permitem comparacoes com outras campanhas do municipio, mas elas nao mudam o resultado tecnico do processo.",
          "Por isso, o painel do Edson passou a priorizar a consistencia interna da prestacao de contas em vez de dar peso excessivo a coincidencias externas."
        ],
        tone: "calm"
      },
      {
        label: "Analise do painel",
        title: "Conta aprovada e mais bem documentada com a atualizacao da pasta",
        conclusion:
          "A aprovacao do Edson continua coerente no plano juridico. O principal ganho da pasta nova foi reforcar a consistencia documental da campanha, com contratos, comprovantes e valores individualizados para os pontos que antes apareciam apenas resumidos no parecer.",
        meta: "Base de leitura: parecer tecnico conclusivo, extrato-resumo oficial, contratos da militancia, comprovantes Pix, termo do jingle e documentos graficos anexos.",
        summary: [
          "O caso nao aponta rombo nem glosa escondida. Ao contrario, a documentacao adicional resolveu quase tudo o que antes aparecia apenas como descricao no parecer.",
          "A combinacao entre extrato-resumo, contratos e comprovantes Pix fecha com mais seguranca a conta da militancia, do jingle e dos recursos proprios.",
          "As referencias a outros casos do municipio foram mantidas apenas como contexto documental, sem peso acusatorio dentro da leitura do painel.",
          "Em sintese, o Edson passou de caso aprovado com pouca informacao para caso aprovado e documentalmente bem fechado."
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
