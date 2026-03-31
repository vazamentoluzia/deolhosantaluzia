import {
  CandidateTransfer,
  EditorialAnalysisSnapshot,
  FindingItem,
  MpOpinionSnapshot,
  ParecerSnapshot,
  PaymentAlert,
  PaymentItem,
  RadarPoint
} from "../types";

export const payments: PaymentItem[] = [
  { document: "11062146000188", name: "Speed Graf", count: 1, total: 20775, type: "PJ" },
  { document: "05609609488", name: "Dyego Rafael Firmino Amaral", count: 1, total: 15000, type: "PF" },
  { document: "18074072000149", name: "Carlo S Producoes", count: 1, total: 15000, type: "PJ" },
  { document: "48196035000174", name: "Posto Satuba Ltda", count: 2, total: 11225, type: "PJ" },
  { document: "40284451000112", name: "ACP Alves Fogos e Efeitos Pirotecnicos", count: 1, total: 1800, type: "PJ" },
  { document: "12445725437", name: "Luana Fernandes Pereira da Silva", count: 9, total: 450, type: "PF" },
  { document: "12279793474", name: "Rafaela Ferreira Vicente", count: 9, total: 450, type: "PF" },
  { document: "10812965426", name: "Nilce Silva Costa", count: 9, total: 450, type: "PF" },
  { document: "09669577411", name: "Francielly Carine da Silva", count: 9, total: 450, type: "PF" },
  { document: "14177917486", name: "Jailson Gomes da Silva", count: 9, total: 450, type: "PF" },
  { document: "13409770445", name: "Maria de Fatima Alves Pereira", count: 9, total: 450, type: "PF" },
  { document: "12484284470", name: "Layane da Silva Santos", count: 9, total: 450, type: "PF" },
  { document: "09501229475", name: "Claudiane de Oliveira Silva", count: 8, total: 450, type: "PF" },
  { document: "19332466777", name: "Alisson Cesar de Oliveira", count: 8, total: 400, type: "PF" },
  { document: "11870895401", name: "Darlane Gomes de Souza", count: 8, total: 400, type: "PF" },
  { document: "94107483487", name: "Teresinha de Jesus Silva", count: 9, total: 450, type: "PF" },
  { document: "10112521479", name: "Lidiane Matias da Silva", count: 8, total: 400, type: "PF" },
  { document: "05147090495", name: "Edvania Soares dos Santos", count: 7, total: 350, type: "PF" },
  { document: "14940304469", name: "Ana Carolina da Silva Santos", count: 6, total: 350, type: "PF" },
  { document: "12479817466", name: "Myslany Neves Farias", count: 7, total: 350, type: "PF" },
  { document: "12534022482", name: "Kessia Santos Honorio", count: 1, total: 50, type: "PF" },
  { document: "12536590445", name: "Vivian Querino da Silva", count: 3, total: 150, type: "PF" },
  { document: "14197590431", name: "Jakeline Iara Avelino dos Santos", count: 3, total: 150, type: "PF" },
  { document: "11617678430", name: "Jhennifer Raiane Costa dos Santos", count: 3, total: 150, type: "PF" },
  { document: "12732684406", name: "Ana Lidia Matias da Silva", count: 6, total: 300, type: "PF" },
  { document: "08655301493", name: "Valderez Capitulino da Silva", count: 5, total: 250, type: "PF" },
  { document: "09981629499", name: "Larissa Monteiro", count: 4, total: 200, type: "PF" },
  { document: "12190309450", name: "Moniara Carla Martinho de Oliveira", count: 5, total: 300, type: "PF" },
  { document: "09551965400", name: "Maria do Socorro da Silva", count: 2, total: 100, type: "PF" },
  { document: "05013015421", name: "Nadja Alves de Moura", count: 4, total: 200, type: "PF" },
  { document: "000047547804", name: "Nadia N Alves de Moura", count: 6, total: 300, type: "PF" },
  { document: "05013008484", name: "Vicentina da Conceicao", count: 2, total: 100, type: "PF" },
  { document: "07602099443", name: "Sandra Yara Ramos de Barros", count: 3, total: 150, type: "PF" },
  { document: "17040129450", name: "Marilia Gabriela Soares da Conceicao", count: 1, total: 50, type: "PF" },
  { document: "70140999493", name: "Maria Rozilene da Silva", count: 5, total: 300, type: "PF" },
  { document: "12367838402", name: "Eleide Bernardo Francelino", count: 1, total: 50, type: "PF" },
  { document: "12490481410", name: "Ellen Thais Soares Vieira", count: 3, total: 150, type: "PF" },
  { document: "12461195447", name: "Jose Mascarenhas Neto", count: 1, total: 50, type: "PF" },
  { document: "12455107469", name: "Jose Carlos da Silva", count: 3, total: 150, type: "PF" },
  { document: "13033866409", name: "Isaias Silvestre da Silva", count: 3, total: 150, type: "PF" },
  { document: "12759696405", name: "Yasmin Rillary da Silva Araujo", count: 2, total: 100, type: "PF" }
];

export const directPaymentAlerts: Record<string, PaymentAlert[]> = {
  "11062146000188": [
    {
      title: "Grafica sem prova material",
      detail: "O parecer glosou R$ 20.775,00 por falta de amostras e prova da execucao do material impresso.",
      level: "alto",
      source: "parecer"
    }
  ],
  "05609609488": [
    {
      title: "PIX de alto valor sem lastro",
      detail: "Pagamento de R$ 15.000,00 citado como sem nota fiscal, relatorio tecnico ou prova material.",
      level: "alto",
      source: "parecer"
    }
  ],
  "18074072000149": [
    {
      title: "Fornecedor citado em omissao",
      detail: "O confronto com notas fiscais e base da Justica Eleitoral aponta uma despesa omitida de R$ 15.000,00.",
      level: "medio",
      source: "omissao"
    }
  ],
  "48196035000174": [
    {
      title: "Combustivel sem lastro operacional",
      detail: "NF 653: R$ 10.318,14. PIX citado no confronto do parecer: R$ 5.225,00. Total reconstruido no extrato do fornecedor: R$ 11.225,00.",
      level: "alto",
      source: "parecer"
    }
  ],
  "40284451000112": [
    {
      title: "Material pirotecnico sem prova de uso",
      detail: "A compra de R$ 1.800,00 foi mantida como irregular por ausencia de fotos ou videos dos atos de campanha.",
      level: "medio",
      source: "parecer"
    }
  ]
};

export const majorFindings: FindingItem[] = [
  {
    id: "speedgraf",
    title: "Publicidade grafica sem amostras",
    amount: 20775,
    severity: "alto",
    category: "Prova material",
    summary: "A unidade tecnica considerou irregular o gasto com a Speedgraf porque nao houve apresentacao de exemplares do material final.",
    evidence: "Citado nas paginas 3, 4 e 43 do PDF.",
    relatedDocuments: ["11062146000188"]
  },
  {
    id: "gedson",
    title: "Honorarios contabeis sem nota fiscal",
    amount: 16500,
    severity: "alto",
    category: "Documentacao fiscal",
    summary: "O parecer manteve a irregularidade dos honorarios de Gedson Basilio Tavares por ausencia da nota fiscal do servico.",
    evidence: "Citado nas paginas 2, 4 e 44 do PDF."
  },
  {
    id: "dyego",
    title: "PIX de R$ 15 mil sem lastro tecnico",
    amount: 15000,
    severity: "alto",
    category: "Rastreabilidade",
    summary: "O pagamento a Dyego Rafael Firmino Amaral foi apontado como sem nota fiscal, relatorio ou prova material do servico.",
    evidence: "Citado nas paginas 3, 4 e 44 do PDF.",
    relatedDocuments: ["05609609488"]
  },
  {
    id: "posto",
    title: "Combustivel sem veiculo declarado",
    amount: 10318.14,
    severity: "alto",
    category: "Finalidade eleitoral",
    summary: "A Nota Fiscal 653 do Posto Satuba, no valor de R$ 10.318,14, foi glosada por ausencia de locacao de veiculos, carro de som ou geradores que justificassem o consumo.",
    evidence: "O parecer cita um PIX de R$ 5.225,00 no confronto bancario e o extrato reconstruido do fornecedor soma R$ 11.225,00 em dois pagamentos. Referencias nas paginas 11, 43 e 44 do PDF.",
    relatedDocuments: ["48196035000174"]
  },
  {
    id: "vereadores",
    title: "Transferencias a oito vereadores fora da mesma coligacao",
    amount: 10285.68,
    severity: "alto",
    category: "Vinculo partidario",
    summary: "O PDF aponta doacoes estimaveis do FEFC a oito candidaturas de vereador nao pertencentes a mesma coligacao.",
    evidence: "Citado nas paginas 12, 13, 14 e 44 do PDF."
  },
  {
    id: "militancia",
    title: "176 pagamentos de militancia sem contrato",
    amount: 8800,
    severity: "alto",
    category: "Prestacao de servico",
    summary: "A analise tecnica apontou ausencia de contratos, identificacoes e relatorios de atividade para o bloco de pagamentos de R$ 50,00.",
    evidence: "Citado nas paginas 2, 4, 41, 42 e 44 do PDF."
  },
  {
    id: "fogos",
    title: "Fogos e fumaca sem registro de uso",
    amount: 1800,
    severity: "medio",
    category: "Prova material",
    summary: "A compra de artefatos pirotecnicos foi mantida como irregular por falta de imagens ou videos que comprovem uso em ato de campanha.",
    evidence: "Citado nas paginas 3, 4 e 44 do PDF.",
    relatedDocuments: ["40284451000112"]
  }
];

export const candidateTransfers: CandidateTransfer[] = [
  {
    cnpj: "56463644000170",
    candidate: "Cicero Jose da Conceicao",
    office: "Vereador",
    town: "Santa Luzia do Norte - AL",
    total: 1285.71,
    transfers: [
      { date: "09/09/2024", amount: 785.71 },
      { date: "30/09/2024", amount: 500 }
    ]
  },
  {
    cnpj: "56460446000153",
    candidate: "Fabio Lucena Felizardo",
    office: "Vereador",
    town: "Santa Luzia do Norte - AL",
    total: 1285.71,
    transfers: [
      { date: "09/09/2024", amount: 785.71 },
      { date: "30/09/2024", amount: 500 }
    ]
  },
  {
    cnpj: "56527902000135",
    candidate: "Leandro Francisco Romeiro Carvalho Santos",
    office: "Vereador",
    town: "Santa Luzia do Norte - AL",
    total: 1285.71,
    transfers: [
      { date: "09/09/2024", amount: 785.71 },
      { date: "30/09/2024", amount: 500 }
    ]
  },
  {
    cnpj: "56489670000178",
    candidate: "Licia Milena Feitosa Nascimento",
    office: "Vereador",
    town: "Santa Luzia do Norte - AL",
    total: 1285.71,
    transfers: [
      { date: "09/09/2024", amount: 785.71 },
      { date: "30/09/2024", amount: 500 }
    ]
  },
  {
    cnpj: "56550714000128",
    candidate: "Maysa Monteiro da Silva",
    office: "Vereador",
    town: "Santa Luzia do Norte - AL",
    total: 1285.71,
    transfers: [
      { date: "09/09/2024", amount: 785.71 },
      { date: "30/09/2024", amount: 500 }
    ]
  },
  {
    cnpj: "56513868000140",
    candidate: "Pedro Paulo Acioly de Araujo",
    office: "Vereador",
    town: "Santa Luzia do Norte - AL",
    total: 1285.71,
    transfers: [
      { date: "09/09/2024", amount: 785.71 },
      { date: "30/09/2024", amount: 500 }
    ]
  },
  {
    cnpj: "56534743000104",
    candidate: "Ronald Santos da Silva",
    office: "Vereador",
    town: "Santa Luzia do Norte - AL",
    total: 1285.71,
    transfers: [
      { date: "09/09/2024", amount: 785.71 },
      { date: "30/09/2024", amount: 500 }
    ]
  },
  {
    cnpj: "56478285000125",
    candidate: "Yon Candido dos Santos",
    office: "Vereador",
    town: "Santa Luzia do Norte - AL",
    total: 1285.71,
    transfers: [
      { date: "09/09/2024", amount: 785.71 },
      { date: "30/09/2024", amount: 500 }
    ]
  }
];

export const radarData: RadarPoint[] = [
  { metric: "Documentacao fiscal", criticity: 98, acceptable: 20 },
  { metric: "Prova material", criticity: 96, acceptable: 20 },
  { metric: "Compatibilidade bancaria", criticity: 100, acceptable: 15 },
  { metric: "Finalidade eleitoral", criticity: 94, acceptable: 20 },
  { metric: "Vinculo partidario", criticity: 88, acceptable: 20 },
  { metric: "Transparencia", criticity: 97, acceptable: 20 }
];

export const parecerSnapshot: ParecerSnapshot = {
  note: "O PDF principal traz o parecer tecnico conclusivo. O arquivo separado parecer_mp.pdf acrescenta a manifestacao do Ministerio Publico Eleitoral.",
  documentTitle: "Parecer Tecnico Conclusivo",
  deliveredAt: "05/11/2024 10:12:43",
  generatedAt: "28/01/2026 08:50:27",
  signedAt: "12/03/2026",
  place: "Pilar - AL",
  author: "Katharine Brandao Oliveira Carneiro Nobre",
  compatibilityIndex: 1.51,
  refundAmount: 83469.5,
  recommendation: "Desaprovacao das contas e devolucao integral do valor consolidado ao Tesouro Nacional.",
  summary: [
    "O documento afirma que a quase totalidade do fluxo bancario nao foi espelhada na prestacao de contas.",
    "A conclusao consolida sete glosas com recursos do FEFC, somando R$ 83.469,50.",
    "As irregularidades centrais envolvem ausencia de nota fiscal, falta de prova material, combustivel sem lastro operacional e transferencias fora da coligacao."
  ]
};

export const mpOpinionSnapshot: MpOpinionSnapshot = {
  documentTitle: "Manifestacao Ministerial",
  signedAt: "25/03/2026",
  place: "Pilar - AL",
  author: "Ramon Formiga de Oliveira Carvalho",
  conclusion: "O Ministerio Publico Eleitoral opina pela desaprovacao das contas.",
  legalBasis: "Art. 74, III, da Resolucao TSE 23.607/2019.",
  summary: [
    "A manifestacao ministerial adota as incorrecoes apontadas no parecer tecnico conclusivo da Justica Eleitoral.",
    "O MP nao apresenta nova auditoria nem reabre os numeros: ele ratifica a linha tecnica ja produzida nos autos.",
    "A peca tem uma pagina e funciona como reforco institucional do pedido de desaprovacao."
  ]
};

export const editorialAnalysisSnapshot: EditorialAnalysisSnapshot = {
  documentTitle: "Analise editorial do painel",
  conclusion:
    "A leitura conjunta do extrato reconstruido, do parecer tecnico e da manifestacao do MP aponta um problema estrutural de rastreabilidade, e nao falhas pontuais de prestacao de contas.",
  basis:
    "Base de leitura: 196 pagamentos para 41 contrapartes, indice de compatibilizacao bancaria de 1,51% e glosas espalhadas por grafica, combustivel, servicos tecnicos, militancia e transferencias a terceiros.",
  summary: [
    "O fluxo financeiro se divide em dois blocos sob alerta: poucos pagamentos altos sem lastro material robusto e uma pulverizacao de pequenos PIXs a pessoas fisicas sem contrato individualizado.",
    "As principais irregularidades atingem exatamente as rubricas que mais exigem prova de entrega ou de uso eleitoral, como impressos, combustivel, servicos tecnicos e fogos.",
    "Quando o parecer tecnico e o MP convergem para a desaprovacao sem relativizar essas falhas, a leitura investigativa mais consistente e a de que houve fragilidade sistemica de controle sobre o dinheiro da campanha."
  ]
};
