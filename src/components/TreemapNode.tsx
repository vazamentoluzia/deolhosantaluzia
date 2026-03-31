import React from "react";
import { formatCurrency } from "../utils/format";

export function TreemapNode(props: any) {
  const { x, y, width, height, name, total, payload } = props;
  if (width < 60 || height < 40) return null;

  const risk = payload?.riskLevel ?? "baixo";
  const colors: Record<string, { fill: string; stroke: string; text: string }> = {
    alto: { fill: "#f6d5d5", stroke: "#8f1d1d", text: "#641a1a" },
    medio: { fill: "#fef0c7", stroke: "#b54708", text: "#7a2e0e" },
    baixo: { fill: "#dce9f2", stroke: "#174a74", text: "#16334d" }
  };
  const palette = colors[risk];

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={14}
        ry={14}
        fill={palette.fill}
        stroke={palette.stroke}
        strokeOpacity={0.22}
      />
      <text x={x + 10} y={y + 22} fill={palette.text} fontSize={11} fontWeight={700}>
        {String(name).slice(0, 28)}
      </text>
      <text x={x + 10} y={y + 40} fill={palette.text} fontSize={11}>
        {formatCurrency(total)}
      </text>
    </g>
  );
}
