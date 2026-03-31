import { CandidateCaseData } from "../types";
import {
  candidateTransfers,
  directPaymentAlerts,
  editorialAnalysisSnapshot,
  majorFindings,
  mpOpinionSnapshot,
  parecerSnapshot,
  payments,
  radarData
} from "./gastos";
import { correiaCase } from "./correia";
import { daviCase } from "./davi";
import { dinoCase } from "./dino";
import { edsonCase } from "./edson";
import { flaviaCase } from "./flavia";
import { maysaCase } from "./maysa";
import { nanCase } from "./nan";
import { tecoCase } from "./teco";
import { zezeCase } from "./zeze";

export const meioKiloCase: CandidateCaseData = {
  id: "meio-kilo",
  navLabel: "Meio Kilo",
  badges: ["Site investigativo", "Extrato corrigido a partir do PDF", "Parecer tecnico de 12/03/2026"],
  heroTitle: "Mapa investigativo dos pagamentos de campanha de Werdley Thiago Silva Amaral (Meio Kilo)",
  heroDescription:
    "O painel abaixo reconstrui o extrato bancario da campanha com base no PDF anexado, corrige erros da base anterior e separa quatro leituras: fluxo financeiro real, pagamentos sob alerta, a conclusao do parecer tecnico e a analise editorial consolidada a partir dos documentos.",
  subjectLine: "Candidato a prefeito analisado: Werdley Thiago Silva Amaral.",
  heroCallouts: [
    {
      label: "Extrato corrigido",
      value: "R$ 73.500,00",
      detail: "196 pagamentos para 41 contrapartes."
    },
    {
      label: "Conclusao do parecer",
      value: "R$ 83.469,50",
      detail: "Valor consolidado para devolucao ao Tesouro Nacional."
    },
    {
      label: "Indice bancario",
      value: "1,51%",
      detail: "Compatibilizacao considerada critica pelo proprio documento."
    }
  ],
  fixedStats: [
    {
      id: "refund",
      title: "Glosa do parecer",
      subtitle: "valor recomendado",
      icon: "alert",
      value: "R$ 83.469,50",
      compact: true
    },
    {
      id: "compatibility",
      title: "Compatibilizacao",
      subtitle: "indice bancario",
      icon: "percent",
      value: "1,51%"
    }
  ],
  findingsLabel: "Pagamentos suspeitos",
  findingsTitle: "Glosas e alertas consolidados no PDF",
  chartsCopy: {
    treemapLabel: "Todos os pagamentos",
    treemapTitle: "Mapa dos valores por contraparte no extrato corrigido",
    radarLabel: "Teia de aranha",
    radarTitle: "Criticidade dos vetores de risco apontados no parecer",
    barLabel: "Glosas finais",
    barTitle: "Valores apontados como irregulares no parecer"
  },
  tableSectionLabel: "Extrato completo",
  tableTitle: "Todos os pagamentos por contraparte, com leitura de risco",
  tableMeta:
    "Mostrando as contrapartes do extrato corrigido. O bloco de pagamentos pequenos a PFs foi marcado como indicio de militancia sem contrato quando compativel com a descricao do parecer.",
  overview: {
    panelLabel: "Base documental",
    panelTitle: "Leitura juridico-tecnica do documento anexado",
    note: parecerSnapshot.note,
    timeline: [
      { icon: "clock", label: "Prestacao entregue", value: parecerSnapshot.deliveredAt },
      { icon: "file", label: "Parecer gerado", value: parecerSnapshot.generatedAt },
      { icon: "landmark", label: "Assinatura tecnica", value: `${parecerSnapshot.signedAt} - ${parecerSnapshot.place}` }
    ],
    metrics: [
      { label: "Indice de compatibilizacao bancaria", value: "1,51%" },
      { label: "Valor glosado no parecer", value: "R$ 83.469,50" }
    ],
    summaryTitle: parecerSnapshot.documentTitle,
    summary: parecerSnapshot.summary,
    recommendationLabel: "Conclusao do documento",
    recommendation: parecerSnapshot.recommendation,
    recommendationMeta: `Responsavel tecnico identificado no PDF: ${parecerSnapshot.author}`,
    secondarySections: [
      {
        label: "Posicao do MP",
        title: mpOpinionSnapshot.documentTitle,
        conclusion: mpOpinionSnapshot.conclusion,
        meta: `${mpOpinionSnapshot.legalBasis} Assinado em ${mpOpinionSnapshot.signedAt} - ${mpOpinionSnapshot.place}. Promotor signatario: ${mpOpinionSnapshot.author}`,
        summary: mpOpinionSnapshot.summary,
        tone: "calm"
      },
      {
        label: "Analise do painel",
        title: editorialAnalysisSnapshot.documentTitle,
        conclusion: editorialAnalysisSnapshot.conclusion,
        meta: editorialAnalysisSnapshot.basis,
        summary: editorialAnalysisSnapshot.summary,
        tone: "accent"
      }
    ]
  },
  inferPattern: "meio-kilo",
  payments,
  directPaymentAlerts,
  majorFindings,
  candidateTransfers,
  radarData
};

export const candidateCases: CandidateCaseData[] = [
  meioKiloCase,
  correiaCase,
  flaviaCase,
  daviCase,
  nanCase,
  tecoCase,
  dinoCase,
  edsonCase,
  maysaCase,
  zezeCase
];
