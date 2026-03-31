export type EntryType = "PF" | "PJ";
export type RiskLevel = "alto" | "medio" | "baixo";
export type AlertSource = "parecer" | "omissao" | "inferencia" | "decisao";
export type CandidateId = "meio-kilo" | "correia" | "flavia" | "davi" | "nan" | "teco" | "dino" | "edson" | "maysa" | "zeze";
export type IconName = "wallet" | "file" | "users" | "alert" | "percent" | "landmark" | "clock" | "scale" | "book";
export type OverviewTone = "calm" | "accent" | "warn";

export interface PaymentItem {
  document: string;
  name: string;
  count: number;
  total: number;
  type?: EntryType;
}

export interface PaymentAlert {
  title: string;
  detail: string;
  level: RiskLevel;
  source: AlertSource;
}

export interface PaymentRow extends PaymentItem {
  type: EntryType;
  share: number;
  suspicious: boolean;
  riskLevel: RiskLevel;
  alerts: PaymentAlert[];
}

export interface FindingItem {
  id: string;
  title: string;
  amount: number;
  severity: RiskLevel;
  category: string;
  summary: string;
  evidence: string;
  relatedDocuments?: string[];
}

export interface CandidateTransfer {
  cnpj: string;
  candidate: string;
  office: string;
  town: string;
  total: number;
  transfers: Array<{ date: string; amount: number }>;
}

export interface RadarPoint {
  metric: string;
  criticity: number;
  acceptable: number;
}

export interface ParecerSnapshot {
  note: string;
  documentTitle: string;
  deliveredAt: string;
  generatedAt: string;
  signedAt: string;
  place: string;
  author: string;
  compatibilityIndex: number;
  refundAmount: number;
  recommendation: string;
  summary: string[];
}

export interface MpOpinionSnapshot {
  documentTitle: string;
  signedAt: string;
  place: string;
  author: string;
  conclusion: string;
  legalBasis: string;
  summary: string[];
}

export interface EditorialAnalysisSnapshot {
  documentTitle: string;
  conclusion: string;
  basis: string;
  summary: string[];
}

export interface StatCardItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: IconName;
  value: string;
  support?: string;
  emphasis?: "metric" | "headline";
  compact?: boolean;
}

export interface DynamicStatsCopy {
  totalTitle?: string;
  totalSubtitle?: string;
  paymentsTitle?: string;
  paymentsSubtitle?: string;
  counterpartiesTitle?: string;
  counterpartiesSubtitle?: string;
  topTitle?: string;
  topSubtitle?: string;
}

export interface HeroCallout {
  label: string;
  value: string;
  detail: string;
}

export interface CaseTimelineItem {
  icon: IconName;
  label: string;
  value: string;
}

export interface CaseMetricItem {
  label: string;
  value: string;
}

export interface CaseSection {
  label: string;
  title: string;
  conclusion: string;
  meta?: string;
  summary: string[];
  tone: OverviewTone;
}

export interface CaseOverviewData {
  panelLabel: string;
  panelTitle: string;
  note: string;
  timeline: CaseTimelineItem[];
  metrics: CaseMetricItem[];
  summaryTitle: string;
  summary: string[];
  recommendationLabel: string;
  recommendation: string;
  recommendationMeta: string;
  secondarySections: CaseSection[];
}

export interface ChartsCopy {
  treemapLabel: string;
  treemapTitle: string;
  radarLabel: string;
  radarTitle: string;
  barLabel: string;
  barTitle: string;
}

export interface CandidateCaseData {
  id: CandidateId;
  navLabel: string;
  badges: string[];
  heroTitle: string;
  heroDescription: string;
  subjectLine: string;
  heroCallouts: HeroCallout[];
  dynamicStatsCopy?: DynamicStatsCopy;
  fixedStats: StatCardItem[];
  findingsLabel: string;
  findingsTitle: string;
  chartsCopy: ChartsCopy;
  tableSectionLabel: string;
  tableTitle: string;
  tableMeta: string;
  overview: CaseOverviewData;
  inferPattern: "meio-kilo" | "correia" | "none";
  payments: PaymentItem[];
  directPaymentAlerts: Record<string, PaymentAlert[]>;
  majorFindings: FindingItem[];
  candidateTransfers: CandidateTransfer[];
  radarData: RadarPoint[];
}
