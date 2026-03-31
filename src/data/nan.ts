import { CandidateCaseData, FindingItem, PaymentAlert, PaymentItem, RadarPoint } from "../types";

const payments: PaymentItem[] = [
  { document: "15094765000105", name: "Dayane M G Alves Passos / Day Producoes e Eventos", count: 1, total: 2160, type: "PJ" },
  { document: "43463851415", name: "Jarbas Costa Pinto Junior", count: 1, total: 2840, type: "PF" },
  { document: "33235744000144", name: "Alexsandra da Silva Brito", count: 1, total: 600, type: "PJ" }
];

const directPaymentAlerts: Record<string, PaymentAlert[]> = {
  "15094765000105": [
    {
      title: "Nota fiscal e Pix fecham pelo valor liquido",
      detail:
        "A NFS-e de Dayane M G Alves Passos / Day Producoes e Eventos registra valor total de R$ 2.600,00 e valor liquido de R$ 2.160,00, exatamente o Pix visto no extrato de 02/09/2024.",
      level: "baixo",
      source: "inferencia"
    }
  ],
  "43463851415": [
    {
      title: "Contrato de locacao bate com o extrato",
      detail:
        "O contrato de locacao de veiculo para fins eleitorais fixa R$ 2.840,00 para Jarbas Costa Pinto Junior, mesmo valor pago por Pix em 09/09/2024.",
      level: "baixo",
      source: "inferencia"
    }
  ],
  "33235744000144": [
    {
      title: "Duas NFS-es fecham no Pix de R$ 600,00",
      detail:
        "Os dois documentos de Alexsandra da Silva Brito somam R$ 600,00 em material grafico, valor que reaparece integralmente no Pix de 11/10/2024.",
      level: "baixo",
      source: "inferencia"
    }
  ]
};

const majorFindings: FindingItem[] = [
  {
    id: "contas-aprovadas",
    title: "Parecer concluiu pela aprovacao das contas",
    amount: 8052.56,
    severity: "baixo",
    category: "Resultado oficial",
    summary:
      "O parecer tecnico conclusivo do processo de Eronildo dos Santos Costa manifesta aprovacao integral das contas, sem ressalvas nem glosa final.",
    evidence:
      "O documento registra arrecadacao total de R$ 8.052,56, extratos abrangendo todo o periodo de campanha e ausencia de sobras financeiras."
  },
  {
    id: "fluxo-tres-contrapartes",
    title: "As saidas bancarias visiveis se concentram em apenas tres contrapartes",
    amount: 5600,
    severity: "baixo",
    category: "Concentracao de gasto",
    summary:
      "Os dois extratos anexados mostram apenas tres pagamentos de campanha: R$ 2.160,00 para Day Producoes, R$ 2.840,00 para Jarbas Costa Pinto Junior e R$ 600,00 para Alexsandra da Silva Brito.",
    evidence:
      "No recorte entregue, Jarbas concentra 50,7% do fluxo visivel, Day Producoes 38,6% e Alexsandra 10,7%."
  },
  {
    id: "diferenca-lote",
    title: "A arrecadacao total do parecer supera o fluxo bancario visivel desta pasta",
    amount: 2452.56,
    severity: "baixo",
    category: "Limite do lote",
    summary:
      "O parecer registra R$ 8.052,56 em receitas financeiras e estimaveis, enquanto os extratos bancarios trazidos para esta pasta mostram R$ 5.600,00 em entradas e saidas visiveis.",
    evidence:
      "Como o proprio parecer fala em receitas estimaveis e aprova integralmente as contas, a diferenca deve ser lida como limite do lote entregue aqui, nao como irregularidade apontada pela Justica Eleitoral."
  },
  {
    id: "sem-sobreposicao-nominal",
    title: "Nao ha coincidencia nominal com os outros quatro casos do site",
    amount: 5600,
    severity: "baixo",
    category: "Comparacao cruzada",
    summary:
      "No cruzamento nominal com Meio Kilo, Correia, Flavia e Davi, nao apareceu nenhum fornecedor ou pessoa fisica do Nan repetido nas bases ja consolidadas.",
    evidence:
      "Jarbas Costa Pinto Junior, Alexsandra da Silva Brito e Dayane M G Alves Passos / Day Producoes e Eventos nao aparecem nos outros quatro casos."
  }
];

const radarData: RadarPoint[] = [
  { metric: "Glosa final", criticity: 6, acceptable: 25 },
  { metric: "Rastreabilidade", criticity: 18, acceptable: 25 },
  { metric: "Concentracao de gasto", criticity: 34, acceptable: 25 },
  { metric: "Rede cruzada externa", criticity: 8, acceptable: 25 },
  { metric: "Lastro documental", criticity: 12, acceptable: 25 },
  { metric: "Sobras financeiras", criticity: 5, acceptable: 25 }
];

export const nanCase: CandidateCaseData = {
  id: "nan",
  navLabel: "Nan",
  badges: ["Contas aprovadas", "Dois extratos, contratos e parecer", "Cruzamento com todos os casos"],
  heroTitle: "Mapa investigativo da campanha de Eronildo dos Santos Costa",
  heroDescription:
    "A pasta `nan` identifica documentalmente o candidato como Eronildo dos Santos Costa. O painel reconstroi os dois extratos anexados, cruza os tres pagamentos visiveis com notas e contrato de apoio logistico e compara os nomes com Meio Kilo, Correia, Flavia e Davi.",
  subjectLine: "Candidato a vereador analisado nos documentos: Eronildo dos Santos Costa.",
  heroCallouts: [
    {
      label: "Pagamentos visiveis",
      value: "R$ 5.600,00",
      detail: "3 pagamentos para 3 contrapartes nos dois extratos anexados."
    },
    {
      label: "Resultado oficial",
      value: "Contas aprovadas",
      detail: "Parecer tecnico conclusivo favoravel, sem ressalvas nem glosa final."
    },
    {
      label: "Cruzamento geral",
      value: "Sem match",
      detail: "Nenhum nome do Nan se repetiu nas bases de Meio Kilo, Correia, Flavia e Davi."
    }
  ],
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
      id: "revenue",
      title: "Receita total",
      subtitle: "financeira + estimavel",
      icon: "wallet",
      value: "R$ 8.052,56",
      compact: true
    }
  ],
  findingsLabel: "Achados do Nan",
  findingsTitle: "Leitura documental, concentracao e cruzamento com os outros candidatos",
  chartsCopy: {
    treemapLabel: "Extratos anexados",
    treemapTitle: "Mapa dos pagamentos visiveis no caso Nan",
    radarLabel: "Teia de aranha",
    radarTitle: "Criticidade dos vetores observados no caso Nan",
    barLabel: "Achados do caso",
    barTitle: "Valores associados aos principais pontos da leitura documental"
  },
  tableSectionLabel: "Extratos do Nan",
  tableTitle: "Pagamentos visiveis por contraparte, com leitura investigativa",
  tableMeta:
    "Mostrando as contrapartes visiveis nos dois extratos entregues na pasta `nan`. Os alertas aqui sao sobretudo de rastreabilidade e fechamento documental, nao de glosa judicial.",
  overview: {
    panelLabel: "Base documental",
    panelTitle: "Leitura formal e investigativa do caso Nan",
    note:
      "A pasta `nan` identifica documentalmente o candidato como Eronildo dos Santos Costa. O lote combina dois extratos, tres comprovantes fiscais/contratuais e um parecer tecnico conclusivo extraido do PJE.",
    timeline: [
      { icon: "file", label: "Entrada principal", value: "30/08/2024 - TED de R$ 5.000,00 do PDT" },
      { icon: "clock", label: "Pagamento final", value: "11/10/2024 - Pix de R$ 600,00 para Alexsandra" },
      { icon: "landmark", label: "Parecer tecnico", value: "TRE-AL / 26a Zona Eleitoral - Marechal Deodoro" }
    ],
    metrics: [
      { label: "Receita total do parecer", value: "R$ 8.052,56" },
      { label: "Saidas bancarias visiveis", value: "R$ 5.600,00" }
    ],
    summaryTitle: "Parecer tecnico conclusivo",
    summary: [
      "O parecer registra que as contas foram apresentadas tempestivamente, com pecas obrigatorias e extratos bancarios cobrindo todo o periodo da campanha.",
      "A arrecadacao total foi de R$ 8.052,56, somando receitas financeiras e estimaveis, sem sobras financeiras ao final.",
      "Com base nessa leitura, a unidade tecnica manifesta aprovacao integral das contas."
    ],
    recommendationLabel: "Resultado formal",
    recommendation: "Aprovacao das contas, sem ressalvas nem glosa final.",
    recommendationMeta: "Tecnico judiciario identificado no parecer: Robson Thiago Lopes de Araujo.",
    secondarySections: [
      {
        label: "Leitura dos documentos",
        title: "Tres pagamentos, tres lastros documentais",
        conclusion:
          "No recorte bancario entregue, os tres pagamentos visiveis aparecem acompanhados de suporte documental: Pix liquido de Day Producoes, contrato de locacao com Jarbas e duas NFS-es de Alexsandra que fecham nos R$ 600,00 finais.",
        meta:
          "O item de Day Producoes mostra nota total de R$ 2.600,00 e valor liquido de R$ 2.160,00, mesmo montante pago via Pix no extrato.",
        summary: [
          "Jarbas Costa Pinto Junior recebeu R$ 2.840,00 por contrato de locacao de veiculo para fins eleitorais, com vigencia entre 09/09/2024 e 05/10/2024.",
          "Dayane M G Alves Passos / Day Producoes e Eventos recebeu R$ 2.160,00 em Pix, correspondente ao valor liquido da nota fiscal de servico localizada na pasta.",
          "Alexsandra da Silva Brito recebeu R$ 600,00, valor que coincide com duas NFS-es de material grafico de R$ 500,00 e R$ 100,00."
        ],
        tone: "calm"
      },
      {
        label: "Comparacao com outros candidatos",
        title: "Sem sobreposicao nominal com Meio Kilo, Correia, Flavia e Davi",
        conclusion:
          "No cruzamento nominal com os outros quatro casos do site, nao apareceu nenhum fornecedor ou pessoa fisica do Nan repetido nas bases ja consolidadas.",
        meta: "Comparacao feita sobre os nomes visiveis nos pagamentos do Nan contra os datasets de Meio Kilo, Correia, Flavia e Davi.",
        summary: [
          "Nao apareceu coincidencia com os blocos de micro-PIXs do Correia, com a militancia pulverizada do Meio Kilo, com a panfletagem da Flavia nem com os tres favorecidos visiveis do Davi.",
          "O caso do Nan forma uma rede propria, curta e sem compartilhamento nominal com os outros paines ate aqui.",
          "Isso reduz a hipotese de reaproveitamento da mesma malha de fornecedores entre os cinco casos atualmente publicados."
        ],
        tone: "calm"
      },
      {
        label: "Analise do painel",
        title: "O caso mais linear entre os paines ja montados",
        conclusion:
          "Entre os cinco casos do site, o Nan e o mais simples do ponto de vista bancario e o mais limpo do ponto de vista tecnico: poucos pagamentos, lastro documental visivel e aprovacao integral.",
        meta: "Base de leitura: dois extratos, tres documentos de suporte e parecer tecnico conclusivo extraido do PJE.",
        summary: [
          "A concentracao em tres contrapartes nao aparece, aqui, como sintoma de opacidade, mas como reflexo de uma campanha pequena e operacionalmente curta.",
          "A principal cautela do painel esta no proprio lote documental: a receita total do parecer supera o fluxo bancario visivel nesta pasta em R$ 2.452,56, diferenca compativel com receitas estimaveis e com a aprovacao integral das contas.",
          "No comparativo geral, o Nan nao compartilha fornecedores nem rede humana com nenhum dos outros quatro candidatos analisados."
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
