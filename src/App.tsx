import { startTransition, useDeferredValue, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChartsPanel } from "./components/ChartsPanel";
import { FiltersBar } from "./components/FiltersBar";
import { FindingsPanel } from "./components/FindingsPanel";
import { ParecerPanel } from "./components/ParecerPanel";
import { StatsCards } from "./components/StatsCards";
import { TransactionsTable } from "./components/TransactionsTable";
import { candidateCases } from "./data/candidates";
import { CandidateId, PaymentAlert, PaymentRow, RiskLevel, StatCardItem } from "./types";
import { formatCurrency, kindFromDocument } from "./utils/format";

function candidateFromHash(): CandidateId {
  if (typeof window === "undefined") return "meio-kilo";
  const hash = window.location.hash.replace("#", "");
  if (hash === "correia") return "correia";
  if (hash === "flavia") return "flavia";
  if (hash === "davi") return "davi";
  if (hash === "nan") return "nan";
  if (hash === "teco") return "teco";
  if (hash === "dino") return "dino";
  if (hash === "edson") return "edson";
  if (hash === "maysa") return "maysa";
  if (hash === "zeze") return "zeze";
  return "meio-kilo";
}

export default function App() {
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateId>(() => candidateFromHash());
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("todos");
  const [scope, setScope] = useState("todos");
  const [sortBy, setSortBy] = useState("total");
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    const syncFromHash = () => {
      startTransition(() => setSelectedCandidate(candidateFromHash()));
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useEffect(() => {
    setQuery("");
    setKind("todos");
    setScope("todos");
    setSortBy("total");
  }, [selectedCandidate]);

  const activeCase = useMemo(
    () => candidateCases.find((item) => item.id === selectedCandidate) ?? candidateCases[0],
    [selectedCandidate]
  );

  const totalAmount = useMemo(() => activeCase.payments.reduce((sum, item) => sum + item.total, 0), [activeCase]);

  const paymentRows = useMemo<PaymentRow[]>(() => {
    const inferAlert = (row: PaymentRow): PaymentAlert | null => {
      if (activeCase.inferPattern === "meio-kilo") {
        if (row.document === "05609609488") return null;
        if (row.type !== "PF") return null;
        if (row.total > 500) return null;

        return {
          title: "Padrao compativel com a militancia sem contrato",
          detail: "Beneficiario inserido no bloco de 176 pagamentos de R$ 50,00 citado no parecer tecnico.",
          level: "medio",
          source: "inferencia"
        };
      }

      if (activeCase.inferPattern === "correia") {
        if (row.type !== "PF") return null;
        if (row.count < 2) return null;
        if (row.total > 800) return null;

        return {
          title: "Micro-PIX pulverizado",
          detail: "Beneficiario inserido no bloco de 90 pagamentos de ate R$ 200,00 para 22 pessoas fisicas detectado nos extratos do Correia.",
          level: "medio",
          source: "inferencia"
        };
      }

      return null;
    };

    const getRiskLevel = (alerts: PaymentAlert[]): RiskLevel => {
      if (alerts.some((alert) => alert.level === "alto")) return "alto";
      if (alerts.some((alert) => alert.level === "medio")) return "medio";
      return "baixo";
    };

    return activeCase.payments.map((item) => {
      const type = item.type ?? kindFromDocument(item.document);
      const baseRow: PaymentRow = {
        ...item,
        type,
        share: item.total / totalAmount,
        alerts: [],
        suspicious: false,
        riskLevel: "baixo"
      };

      const inferredAlert = inferAlert(baseRow);
      const alerts = [...(activeCase.directPaymentAlerts[item.document] ?? []), ...(inferredAlert ? [inferredAlert] : [])];

      return {
        ...baseRow,
        alerts,
        suspicious: alerts.length > 0,
        riskLevel: getRiskLevel(alerts)
      };
    });
  }, [activeCase, totalAmount]);

  const filtered = useMemo(() => {
    const q = deferredQuery.toLowerCase().trim();

    const result = paymentRows.filter((item) => {
      const searchBlob = `${item.name} ${item.document} ${item.alerts.map((alert) => `${alert.title} ${alert.detail}`).join(" ")}`.toLowerCase();
      const matchesText = !q || searchBlob.includes(q);
      const matchesKind = kind === "todos" || item.type === kind;
      const matchesScope =
        scope === "todos" ||
        (scope === "suspeitos" && item.suspicious) ||
        (scope === "limpos" && !item.suspicious);

      return matchesText && matchesKind && matchesScope;
    });

    return [...result].sort((a, b) => {
      if (sortBy === "nome") return a.name.localeCompare(b.name, "pt-BR");
      if (sortBy === "quantidade") return b.count - a.count || b.total - a.total;
      if (sortBy === "risco") {
        const order = { alto: 3, medio: 2, baixo: 1 };
        return order[b.riskLevel] - order[a.riskLevel] || b.total - a.total;
      }
      return b.total - a.total;
    });
  }, [deferredQuery, kind, paymentRows, scope, sortBy]);

  const totals = useMemo(() => {
    const total = filtered.reduce((sum, item) => sum + item.total, 0);
    const paymentsCount = filtered.reduce((sum, item) => sum + item.count, 0);
    const top = filtered[0];
    return { total, top, paymentsCount, counterparties: filtered.length };
  }, [filtered]);

  const statsItems = useMemo<StatCardItem[]>(() => {
    const dynamicStatsCopy = activeCase.dynamicStatsCopy ?? {};
    const dynamicItems: StatCardItem[] = [
      {
        id: "total",
        title: dynamicStatsCopy.totalTitle ?? "Total no extrato",
        subtitle: dynamicStatsCopy.totalSubtitle ?? "recorte atual",
        icon: "wallet",
        value: formatCurrency(totals.total),
        compact: true
      },
      {
        id: "payments",
        title: dynamicStatsCopy.paymentsTitle ?? "Lancamentos",
        subtitle: dynamicStatsCopy.paymentsSubtitle ?? "pagamentos visiveis",
        icon: "file",
        value: String(totals.paymentsCount)
      },
      {
        id: "counterparties",
        title: dynamicStatsCopy.counterpartiesTitle ?? "Contrapartes",
        subtitle: dynamicStatsCopy.counterpartiesSubtitle ?? "pessoas e empresas",
        icon: "users",
        value: String(totals.counterparties)
      }
    ];

    return [
      ...dynamicItems,
      ...activeCase.fixedStats,
      {
        id: "top",
        title: dynamicStatsCopy.topTitle ?? "Maior recebedor",
        subtitle: dynamicStatsCopy.topSubtitle ?? "no recorte atual",
        icon: "landmark",
        value: totals.top?.name || "Sem dados",
        support: totals.top ? formatCurrency(totals.top.total) : "Sem valor",
        emphasis: "headline"
      }
    ];
  }, [activeCase.dynamicStatsCopy, activeCase.fixedStats, totals]);

  return (
    <div className="container">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="hero">
        <div className="candidate-switcher">
          {candidateCases.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`candidate-chip${selectedCandidate === item.id ? " active" : ""}`}
              onClick={() => {
                window.location.hash = item.id;
                startTransition(() => setSelectedCandidate(item.id));
              }}
            >
              {item.navLabel}
            </button>
          ))}
        </div>

        <div className="badges">
          {activeCase.badges.map((badge) => (
            <span key={badge} className="badge">
              {badge}
            </span>
          ))}
        </div>
        <h1>{activeCase.heroTitle}</h1>
        <p>{activeCase.heroDescription}</p>
        <div className="hero-subject">{activeCase.subjectLine}</div>
        <div className="hero-grid">
          {activeCase.heroCallouts.map((callout) => (
            <div key={callout.label} className="hero-callout">
              <span className="hero-kicker">{callout.label}</span>
              <strong>{callout.value}</strong>
              <span>{callout.detail}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <StatsCards items={statsItems} />

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        className="overview-layout section-space"
      >
        <ParecerPanel overview={activeCase.overview} />
        <FindingsPanel
          sectionLabel={activeCase.findingsLabel}
          title={activeCase.findingsTitle}
          findings={activeCase.majorFindings}
          candidateTransfers={activeCase.candidateTransfers}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        className="section-space"
      >
        <ChartsPanel copy={activeCase.chartsCopy} filtered={filtered} findings={activeCase.majorFindings} radarData={activeCase.radarData} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.16 }}
        className="section-space card"
      >
        <div className="card-header">
          <div className="section-label">{activeCase.tableSectionLabel}</div>
          <div className="card-title">{activeCase.tableTitle}</div>
        </div>
        <div className="card-body">
          <FiltersBar
            query={query}
            setQuery={setQuery}
            kind={kind}
            setKind={setKind}
            scope={scope}
            setScope={setScope}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
          <div className="table-meta">{activeCase.tableMeta}</div>
          <div style={{ marginTop: 16 }}>
            <TransactionsTable filtered={filtered} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
