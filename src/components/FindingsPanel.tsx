import { TriangleAlert } from "lucide-react";
import { CandidateTransfer, FindingItem } from "../types";
import { formatCurrency, maskDocument, riskLabel } from "../utils/format";

interface Props {
  sectionLabel: string;
  title: string;
  findings: FindingItem[];
  candidateTransfers: CandidateTransfer[];
}

export function FindingsPanel({ sectionLabel, title, findings, candidateTransfers }: Props) {
  return (
    <div className="card findings-card">
      <div className="card-header">
        <div className="section-label">{sectionLabel}</div>
        <div className="card-title">{title}</div>
      </div>
      <div className="card-body findings-list">
        {findings.map((finding) => (
          <article key={finding.id} className={`finding-item finding-${finding.severity}`}>
            <div className="finding-topline">
              <div className="finding-head">
                <span className={`risk-chip risk-${finding.severity}`}>{riskLabel(finding.severity)}</span>
                <span className="finding-category">{finding.category}</span>
              </div>
              <div className="finding-amount">{formatCurrency(finding.amount)}</div>
            </div>

            <div className="finding-titleline">
              <TriangleAlert size={16} />
              <h3>{finding.title}</h3>
            </div>

            <p>{finding.summary}</p>
            <div className="finding-evidence">{finding.evidence}</div>

            {finding.relatedDocuments?.length ? (
              <div className="finding-docs">
                {finding.relatedDocuments.map((document) => (
                  <span key={document} className="tag subtle-tag">
                    {maskDocument(document)}
                  </span>
                ))}
              </div>
            ) : null}

            {finding.id === "vereadores" ? (
              <div className="candidate-grid">
                {candidateTransfers.map((candidate) => (
                  <div key={candidate.cnpj} className="candidate-card">
                    <div className="candidate-name">{candidate.candidate}</div>
                    <div className="candidate-meta">
                      {candidate.office} - {candidate.town}
                    </div>
                    <div className="candidate-meta">{maskDocument(candidate.cnpj)}</div>
                    <div className="candidate-total">{formatCurrency(candidate.total)}</div>
                  </div>
                ))}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
