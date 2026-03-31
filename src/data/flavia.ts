import { CandidateCaseData, FindingItem, PaymentAlert, PaymentItem, RadarPoint } from "../types";

const payments: PaymentItem[] = [
  { document: "12488782000139", name: "H Bergson S Ramos Producoes", count: 1, total: 920, type: "PJ" },
  { document: "10555936406", name: "Lucas Diego Ferreira Miguel", count: 5, total: 12000, type: "PF" },
  { document: "09085933412", name: "Maria Jaqueline Mendes da Silva", count: 2, total: 2000, type: "PF" },
  { document: "14200696401", name: "Rayssa Mesquita dos Santos", count: 2, total: 2000, type: "PF" },
  { document: "10227321456", name: "Gilvania Mesquita Santos", count: 2, total: 2000, type: "PF" },
  {
    document: "14474049000190",
    name: "Ana Maria da Silva Bezerra / Grafica Imperial",
    count: 2,
    total: 3825,
    type: "PJ"
  },
  { document: "FLV-tarifa-doc-ted", name: "Tarifa Doc/Ted-E", count: 1, total: 12.3, type: "PJ" },
  { document: "10670526401", name: "Marilia Tania da Silva Santos", count: 2, total: 3000, type: "PF" },
  { document: "06438793400", name: "Kelly Alves dos Santos", count: 2, total: 4800, type: "PF" },
  { document: "31560876000116", name: "Auto Posto Mangabeiras", count: 3, total: 1142, type: "PJ" },
  { document: "57018317000172", name: "Davis Fellipe Gomes Pereira", count: 1, total: 700, type: "PJ" },
  { document: "05601051429", name: "Mariana Tenorio de Franca Moura", count: 2, total: 5000, type: "PF" },
  { document: "00867572450", name: "Luciano da Silva", count: 1, total: 3000, type: "PF" },
  { document: "07713364000168", name: "Martins, Ferreira, Falcao Advocacia", count: 1, total: 2500, type: "PJ" },
  { document: "FLV-magenta-grafica-e-editora", name: "Magenta Grafica e Editora", count: 2, total: 6500, type: "PJ" },
  { document: "10066316405", name: "Joao Constantino da Silva Neto", count: 1, total: 1000, type: "PF" },
  { document: "26389078000133", name: "Controle Contadores / Essent Contabilidade", count: 2, total: 2500, type: "PJ" },
  { document: "FLV-artwork-publicidade", name: "Artwork Publicidade", count: 1, total: 3500, type: "PJ" },
  { document: "FLV-pedro-henrique-de-almeida", name: "Pedro Henrique de Almeida", count: 1, total: 2500, type: "PF" },
  { document: "08483755483", name: "Renata Cristina Ramos de Paula", count: 1, total: 1600, type: "PF" },
  { document: "08483753430", name: "Carla Rafaela Ramos de Paula", count: 1, total: 1600, type: "PF" },
  { document: "09163796473", name: "Chryslayne Freitas dos Santos", count: 1, total: 1600, type: "PF" },
  { document: "FLV-tesouro-nacional", name: "Tesouro Nacional", count: 1, total: 0.7, type: "PJ" }
];

const directPaymentAlerts: Record<string, PaymentAlert[]> = {
  "10555936406": [
    {
      title: "Extrato supera o contrato localizado",
      detail:
        "O contrato de coordenacao geral localizado no lote fixa R$ 8.000,00 para Lucas Diego Ferreira Miguel, mas o extrato visivel soma R$ 12.000,00 em 5 pagamentos ao mesmo favorecido.",
      level: "medio",
      source: "inferencia"
    }
  ],
  "00867572450": [
    {
      title: "Contrato e extrato nao fecham linearmente",
      detail:
        "O contrato de coordenacao de articulacao politica fixa R$ 5.000,00 em 2 parcelas, mas o extrato visivel mostra R$ 3.000,00 para Luciano da Silva.",
      level: "baixo",
      source: "inferencia"
    }
  ],
  "09085933412": [
    {
      title: "Endereco repetido na panfletagem",
      detail:
        "O contrato de Maria Jaqueline aponta Rua Tenente John Richardson Cordeiro, 460, Feitosa, Maceio, mesmo endereco usado por outras 3 contratadas da panfletagem.",
      level: "medio",
      source: "inferencia"
    }
  ],
  "14200696401": [
    {
      title: "Endereco repetido na panfletagem",
      detail:
        "O contrato de Rayssa Mesquita aponta Avenida Tenente John Richardson Cordeiro, 460, Feitosa, Maceio, mesmo endereco usado por outras 3 contratadas da panfletagem.",
      level: "medio",
      source: "inferencia"
    }
  ],
  "10227321456": [
    {
      title: "Endereco repetido na panfletagem",
      detail:
        "O contrato de Gilvania Mesquita Santos aponta Rua B, 203, Cruz das Almas, Maceio, mesmo endereco usado por outra contratada da panfletagem.",
      level: "medio",
      source: "inferencia"
    }
  ],
  "08483755483": [
    {
      title: "Endereco repetido na panfletagem",
      detail:
        "O contrato de Renata Cristina Ramos de Paula aponta Avenida Tenente John Richardson Cordeiro, 460, Feitosa, Maceio, mesmo endereco usado por outras 3 contratadas da panfletagem.",
      level: "medio",
      source: "inferencia"
    }
  ],
  "08483753430": [
    {
      title: "Endereco repetido na panfletagem",
      detail:
        "O contrato de Carla Rafaela Ramos de Paula aponta Rua Tenente John Richardson Cordeiro, 460, Feitosa, Maceio, mesmo endereco usado por outras 3 contratadas da panfletagem.",
      level: "medio",
      source: "inferencia"
    }
  ],
  "09163796473": [
    {
      title: "Endereco repetido na panfletagem",
      detail:
        "O contrato de Chryslayne Freitas dos Santos aponta Rua B, 203, Cruz das Almas, Maceio, mesmo endereco usado por outra contratada da panfletagem.",
      level: "medio",
      source: "inferencia"
    }
  ],
  "14474049000190": [
    {
      title: "Nota e extrato convergem",
      detail:
        "A documentacao localizada mostra a mesma fornecedora recebendo R$ 3.000,00 por TED e R$ 825,00 por Pix, totalizando R$ 3.825,00 no extrato visivel.",
      level: "baixo",
      source: "inferencia"
    }
  ],
  "FLV-magenta-grafica-e-editora": [
    {
      title: "Fornecedor tambem aparece no caso Davi",
      detail:
        "A Magenta Grafica e Editora recebeu R$ 6.500,00 na Flavia e tambem aparece no extrato visivel do Davi com R$ 2.500,00, indicando compartilhamento de fornecedor grafico entre as duas campanhas.",
      level: "baixo",
      source: "inferencia"
    }
  ]
};

const majorFindings: FindingItem[] = [
  {
    id: "panfletagem-enderecos",
    title: "Seis contratos de panfletagem se concentram em dois enderecos de Maceio",
    amount: 10800,
    severity: "medio",
    category: "Concentracao territorial",
    summary:
      "A rede de panfletagem da Flavia soma R$ 10.800,00 e se distribui em apenas dois pontos repetidos: quatro contratos em Tenente John Richardson Cordeiro, 460, no Feitosa, e dois contratos na Rua B, 203, em Cruz das Almas.",
    evidence:
      "Independentemente do municipio correto da disputa, o dado objetivo aqui e a repeticao de enderecos dentro do mesmo bloco de servico."
  },
  {
    id: "relato-de-campo",
    title: "Relato local aponta panfletagem cotidiana feita por moradores de Santa Luzia do Norte",
    amount: 10800,
    severity: "medio",
    category: "Dissonancia operacional",
    summary:
      "Segundo o relato de campo informado ao painel, no dia a dia da campanha a panfletagem era feita por moradores de Santa Luzia do Norte, embora os contratos localizados concentrem esse bloco em pessoas domiciliadas em Maceio.",
    evidence:
      "Esse ponto nao aparece formalizado no parecer nem nos contratos anexados. Ele deve ser lido como trilha investigativa adicional, a ser confirmada por fotos, listas, testemunhos ou material de coordenacao de rua."
  },
  {
    id: "contratos-extrato",
    title: "Dois contratos centrais nao aparecem de forma linear no extrato visivel",
    amount: 6000,
    severity: "medio",
    category: "Vinculo contrato-extrato",
    summary:
      "Nos anexos localizados, Lucas Diego Ferreira Miguel tem contrato de R$ 8.000,00 e R$ 12.000,00 visiveis no extrato, enquanto Luciano da Silva tem contrato de R$ 5.000,00 e R$ 3.000,00 visiveis.",
    evidence:
      "A soma das variacoes absolutas entre contrato localizado e extrato visivel e de R$ 6.000,00. O lote nao traz, junto desses dois nomes, aditivo ou recibo explicativo."
  },
  {
    id: "magenta-cruzada",
    title: "Magenta Grafica tambem aparece no caso Davi",
    amount: 6500,
    severity: "baixo",
    category: "Comparacao cruzada",
    summary:
      "Na comparacao com os outros casos do site, a unica sobreposicao objetiva da Flavia ate aqui e a Magenta Grafica e Editora, que tambem aparece na base do Davi.",
    evidence:
      "Nao apareceu, no extrato visivel da Flavia, outra coincidencia nominal exata com os pagamentos ja consolidados de Meio Kilo, Correia e Davi."
  },
  {
    id: "contas-aprovadas",
    title: "Parecer concluiu pela aprovacao das contas",
    amount: 65800,
    severity: "baixo",
    category: "Resultado oficial",
    summary:
      "O parecer conclusivo registra movimentacao de R$ 65.800,00, envio das pecas do SPCE, ausencia de impugnacao e recomendacao formal de aprovacao.",
    evidence:
      "No documento assinado em 14/12/2024, o analista Nobuo Ninomiya manifesta aprovacao com base no art. 74, I, da Resolucao TSE 23.607/2019."
  }
];

const radarData: RadarPoint[] = [
  { metric: "Glosa final", criticity: 8, acceptable: 25 },
  { metric: "Concentracao territorial", criticity: 72, acceptable: 25 },
  { metric: "Endereco repetido", criticity: 74, acceptable: 25 },
  { metric: "Contrato x extrato", criticity: 55, acceptable: 25 },
  { metric: "Rede cruzada externa", criticity: 10, acceptable: 25 },
  { metric: "Formalizacao", criticity: 18, acceptable: 25 }
];

export const flaviaCase: CandidateCaseData = {
  id: "flavia",
  navLabel: "Flavia",
  badges: ["Contas aprovadas", "Extrato, contratos e parecer", "Comparacao nominal com outros casos"],
  heroTitle: "Mapa investigativo da campanha de Flavia Rejane Cardoso Ferreira",
  heroDescription:
    "Este painel recompõe as saidas visiveis do extrato da campanha de Flavia Rejane Cardoso Ferreira, cruza os pagamentos com os contratos anexados e separa tres planos de leitura: a aprovacao oficial das contas, a rede de panfletagem concentrada em dois enderecos de Maceio e a comparacao nominal com Meio Kilo e Correia.",
  subjectLine: "Candidata a vereadora analisada: Flavia Rejane Cardoso Ferreira.",
  heroCallouts: [
    {
      label: "Saidas visiveis",
      value: "R$ 63.700,00",
      detail: "38 pagamentos visiveis para 23 contrapartes no extrato anexado."
    },
    {
      label: "Resultado oficial",
      value: "Contas aprovadas",
      detail: "Parecer conclusivo assinado em 14/12/2024, sem glosa final."
    },
    {
      label: "Panfletagem",
      value: "6 contratos / 2 enderecos",
      detail: "Quatro contratos no Feitosa e dois em Cruz das Almas, todos em Maceio."
    }
  ],
  fixedStats: [
    {
      id: "approval",
      title: "Conclusao oficial",
      subtitle: "parecer conclusivo",
      icon: "scale",
      value: "Aprovacao",
      support: "Assinado em 14/12/2024",
      emphasis: "headline"
    },
    {
      id: "leaflet-network",
      title: "Panfletagem",
      subtitle: "2 enderecos repetidos",
      icon: "users",
      value: "6 contratos",
      support: "R$ 10.800,00",
      emphasis: "headline"
    }
  ],
  findingsLabel: "Achados da Flavia",
  findingsTitle: "Contratos de panfletagem, cruzamento nominal e leitura territorial",
  chartsCopy: {
    treemapLabel: "Extrato visivel",
    treemapTitle: "Mapa dos pagamentos visiveis por contraparte na campanha da Flavia",
    radarLabel: "Teia de aranha",
    radarTitle: "Criticidade dos vetores observados no caso Flavia",
    barLabel: "Achados do caso",
    barTitle: "Valores associados aos principais pontos de leitura"
  },
  tableSectionLabel: "Extrato da Flavia",
  tableTitle: "Pagamentos visiveis por contraparte, cruzados com os contratos localizados",
  tableMeta:
    "Mostrando as contrapartes do extrato visivel. Os alertas destacam repeticao de enderecos na panfletagem e divergencias pontuais entre contratos localizados e pagamentos visiveis.",
  overview: {
    panelLabel: "Base documental",
    panelTitle: "Leitura formal e investigativa do caso Flavia",
    note:
      "O lote da Flavia combina extrato bancario, contratos, notas fiscais e parecer conclusivo. Diferentemente dos casos Meio Kilo e Correia, a conclusao oficial aqui foi pela aprovacao das contas. O cabecalho do parecer traz a linha 'Vereador - Maceio - AL', mas o painel nao usa esse ponto como premissa territorial da analise.",
    timeline: [
      { icon: "clock", label: "Prestacao entregue", value: "05/11/2024 21:06:42" },
      { icon: "file", label: "Parecer gerado", value: "24/11/2024 08:20:13" },
      { icon: "landmark", label: "Assinatura tecnica", value: "14/12/2024 - Maceio-AL" }
    ],
    metrics: [
      { label: "Movimentacao no SPCE", value: "R$ 65.800,00" },
      { label: "Saidas visiveis no extrato", value: "R$ 63.700,00" }
    ],
    summaryTitle: "Parecer conclusivo da prestacao de contas",
    summary: [
      "O parecer registra movimentacao de R$ 65.800,00, sendo R$ 65.000,00 de recursos financeiros do FEFC e R$ 800,00 de recursos estimaveis em dinheiro.",
      "Segundo o documento, foram encaminhados os extratos bancarios das tres contas abertas para a campanha e nao houve impugnacao no prazo do edital.",
      "Ao final, o analista manifesta aprovacao das contas com fundamento no art. 74, I, da Resolucao TSE 23.607/2019."
    ],
    recommendationLabel: "Resultado formal",
    recommendation: "Aprovacao das contas, sem glosa final apontada no documento anexado.",
    recommendationMeta: "Responsavel tecnico identificado no parecer: Nobuo Ninomiya.",
    secondarySections: [
      {
        label: "Leitura dos contratos",
        title: "Panfletagem concentrada em dois enderecos repetidos",
        conclusion:
          "Os seis contratos de panfletagem localizados somam R$ 10.800,00 e se apoiam em apenas dois enderecos de Maceio: quatro no Feitosa e dois em Cruz das Almas.",
        meta:
          "Ha divergencia entre o cabecalho do parecer e o recorte politico informado para a candidata. Por isso, o painel se ancora no dado objetivo: a panfletagem localizada converge para dois enderecos repetidos de Maceio.",
        summary: [
          "Segundo o relato de campo informado ao painel, a panfletagem cotidiana seria executada por moradores de Santa Luzia do Norte, o que abre uma distancia entre operacao de rua e contratacao formal.",
          "Carla Rafaela Ramos de Paula, Renata Cristina Ramos de Paula, Maria Jaqueline Mendes da Silva e Rayssa Mesquita dos Santos aparecem vinculadas ao numero 460 da Tenente John Richardson Cordeiro, no Feitosa.",
          "Chryslayne Freitas dos Santos e Gilvania Mesquita Santos aparecem vinculadas a Rua B, 203, em Cruz das Almas.",
          "No extrato, esse bloco de panfletagem e efetivamente pago e fecha em R$ 10.800,00."
        ],
        tone: "warn"
      },
      {
        label: "Comparacao com outros candidatos",
        title: "Magenta cruza com Davi; nao ha outra sobreposicao nominal visivel",
        conclusion:
          "Na comparacao nominal com Meio Kilo, Correia e Davi, a unica sobreposicao objetiva visivel na Flavia foi a Magenta Grafica e Editora, que tambem aparece no extrato do Davi.",
        meta: "Comparacao feita sobre os nomes visiveis no extrato da Flavia e os datasets ja publicados para os demais casos do site.",
        summary: [
          "Nao apareceu, no recorte visivel da Flavia, outra pessoa fisica ou empresa repetida em Meio Kilo ou Correia.",
          "A coincidencia com o Davi se concentrou em um fornecedor grafico, nao em rede humana pulverizada ou bloco de panfletagem compartilhado.",
          "Isso preserva a leitura principal do caso da Flavia como fenomeno interno de concentracao territorial e contratacao formal, nao como reaproveitamento amplo da mesma rede dos outros paines."
        ],
        tone: "calm"
      },
      {
        label: "Analise do painel",
        title: "Aprovacao formal nao elimina curiosidades documentais",
        conclusion:
          "O caso da Flavia nao reproduz o padrao de glosa dos casos Meio Kilo e Correia, mas os contratos revelam uma rede de panfletagem concentrada e duas relacoes contrato-extrato que pedem leitura mais fina.",
        meta: "Base de leitura: extrato visivel, contratos localizados, notas fiscais anexadas e parecer conclusivo assinado em 14/12/2024.",
        summary: [
          "A aprovacao formal reduz o peso acusatorio do painel e afasta a leitura de irregularidade ja reconhecida pela propria Justica Eleitoral.",
          "Mesmo assim, a documentacao mostra concentracao em dois enderecos repetidos dentro do bloco de panfletagem, algo que merece exame territorial e relacional mais atento.",
          "Se o relato de campo estiver correto e a distribuicao diaria tiver sido feita por moradores de Santa Luzia do Norte, o principal ponto investigativo passa a ser a distancia entre quem operava na rua e quem foi formalmente contratado nos anexos.",
          "Tambem ha um ponto documental objetivo: Lucas Diego Ferreira Miguel aparece com R$ 12.000,00 visiveis no extrato para um contrato localizado de R$ 8.000,00, enquanto Luciano da Silva aparece com R$ 3.000,00 visiveis para um contrato localizado de R$ 5.000,00."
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
