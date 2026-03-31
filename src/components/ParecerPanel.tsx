import { BookOpenText, Clock3, FileText, Landmark, Scale, TriangleAlert } from "lucide-react";
import { CaseOverviewData, CaseSection, IconName } from "../types";

function timelineIcon(icon: IconName) {
  if (icon === "clock") return Clock3;
  if (icon === "file") return FileText;
  if (icon === "scale") return Scale;
  return Landmark;
}

function sectionIcon(section: CaseSection) {
  if (section.tone === "accent") return BookOpenText;
  if (section.tone === "warn") return TriangleAlert;
  return Scale;
}

export function ParecerPanel({ overview }: { overview: CaseOverviewData }) {
  return (
    <div className="card">
      <div className="card-header">
        <div className="section-label">{overview.panelLabel}</div>
        <div className="card-title">{overview.panelTitle}</div>
      </div>
      <div className="card-body">
        <div className="callout">
          <strong>Nota sobre a base:</strong> {overview.note}
        </div>

        <div className="timeline-grid">
          {overview.timeline.map((item) => {
            const Icon = timelineIcon(item.icon);

            return (
              <div key={`${item.label}-${item.value}`} className="timeline-item">
                <Icon size={16} />
                <div>
                  <div className="timeline-label">{item.label}</div>
                  <div className="timeline-value">{item.value}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div className={`verdict-strip verdict-strip-${overview.metrics.length}`}>
          {overview.metrics.map((item) => (
            <div key={`${item.label}-${item.value}`}>
              <div className="timeline-label">{item.label}</div>
              <div className="verdict-metric">{item.value}</div>
            </div>
          ))}
        </div>

        <div className="summary-block">
          <div className="summary-title">{overview.summaryTitle}</div>
          {overview.summary.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>

        <div className="recommendation">
          <div className="timeline-label">{overview.recommendationLabel}</div>
          <p>{overview.recommendation}</p>
          <div className="timeline-meta">{overview.recommendationMeta}</div>
        </div>

        {overview.secondarySections.map((section) => {
          const Icon = sectionIcon(section);

          return (
            <div key={`${section.label}-${section.title}`} className={`overview-section overview-section-${section.tone}`}>
              <div className="overview-section-header">
                <Icon size={16} />
                <div>
                  <div className="section-label">{section.label}</div>
                  <div className="summary-title">{section.title}</div>
                </div>
              </div>

              <div className="overview-section-verdict">{section.conclusion}</div>
              {section.meta ? <div className="timeline-meta">{section.meta}</div> : null}

              <div className="overview-section-points">
                {section.summary.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
