import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  Treemap,
  XAxis,
  YAxis
} from "recharts";
import { TreemapNode } from "./TreemapNode";
import { formatCurrency } from "../utils/format";
import { ChartsCopy, FindingItem, PaymentRow, RadarPoint } from "../types";

interface Props {
  copy: ChartsCopy;
  filtered: PaymentRow[];
  findings: FindingItem[];
  radarData: RadarPoint[];
}

export function ChartsPanel({ copy, filtered, findings, radarData }: Props) {
  const suspiciousChartData = findings.map((item) => ({ ...item, shortTitle: item.title.slice(0, 34) }));

  return (
    <div className="charts-layout">
      <div className="card">
        <div className="card-header">
          <div className="section-label">{copy.treemapLabel}</div>
          <div className="card-title">{copy.treemapTitle}</div>
        </div>
        <div className="card-body" style={{ height: 420 }}>
          <ResponsiveContainer width="100%" height="100%">
            <Treemap data={filtered} dataKey="total" stroke="none" content={<TreemapNode />}>
              <Tooltip formatter={(value: number) => formatCurrency(Number(value))} />
            </Treemap>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-stack">
        <div className="card">
          <div className="card-header">
            <div className="section-label">{copy.radarLabel}</div>
            <div className="card-title">{copy.radarTitle}</div>
          </div>
          <div className="card-body" style={{ height: 320 }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "#475467", fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar dataKey="acceptable" name="Patamar aceitavel" stroke="#174a74" fill="#dce9f2" fillOpacity={0.5} />
                <Radar dataKey="criticity" name="Criticidade no parecer" stroke="#8f1d1d" fill="#f26d6d" fillOpacity={0.35} />
                <Legend />
                <Tooltip formatter={(value: number) => `${value}/100`} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="section-label">{copy.barLabel}</div>
            <div className="card-title">{copy.barTitle}</div>
          </div>
          <div className="card-body" style={{ height: 360 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={suspiciousChartData} layout="vertical" margin={{ top: 10, right: 16, left: 8, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis type="number" tickFormatter={(v) => `R$ ${Math.round(Number(v)).toLocaleString("pt-BR")}`} />
                <YAxis dataKey="shortTitle" type="category" width={178} tick={{ fill: "#344054", fontSize: 12 }} />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Bar dataKey="amount" radius={[0, 10, 10, 0]} fill="#8f1d1d" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
