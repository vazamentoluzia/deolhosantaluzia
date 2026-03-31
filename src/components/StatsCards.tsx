import { BookOpenText, Clock3, FileText, Landmark, Percent, Scale, TriangleAlert, Users, Wallet } from "lucide-react";
import { StatCardItem } from "../types";

const icons = {
  wallet: Wallet,
  file: FileText,
  users: Users,
  alert: TriangleAlert,
  percent: Percent,
  landmark: Landmark,
  scale: Scale,
  clock: Clock3,
  book: BookOpenText
} as const;

function Card({ item }: { item: StatCardItem }) {
  const Icon = icons[item.icon];

  return (
    <div className="card stats-card">
      <div className="card-header">
        <div className="stat-title">
          <Icon size={16} />
          <span>{item.title}</span>
        </div>
        {item.subtitle ? <div className="stat-caption">{item.subtitle}</div> : null}
      </div>
      <div className="card-body stat-body">
        <div className={`${item.emphasis === "headline" ? "headline-metric" : "metric"}${item.compact ? " metric-currency" : ""}`}>
          {item.value}
        </div>
        {item.support ? <div className="muted">{item.support}</div> : null}
      </div>
    </div>
  );
}

export function StatsCards({ items }: { items: StatCardItem[] }) {
  return (
    <div className="stats-grid">
      {items.map((item) => (
        <Card key={item.id} item={item} />
      ))}
    </div>
  );
}
