import { monthLabel } from "@/lib/format";
import type { MonthPoint } from "@/lib/types";

/** Lightweight dependency-free bar chart for monthly dashboard data. */
export function MonthlyBarChart({
  data,
  label,
  color = "#e63946",
}: {
  data: MonthPoint[];
  label: string;
  color?: string;
}) {
  if (!data.length) {
    return (
      <div className="grid h-48 place-items-center rounded-xl bg-cream-100 text-sm text-ink-500">
        No data to chart yet
      </div>
    );
  }

  const max = Math.max(...data.map((point) => point.value), 1);
  const width = 600;
  const height = 220;
  const pad = 36;
  const slot = (width - pad * 2) / data.length;
  const barWidth = Math.min(42, slot * 0.55);

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-48 w-full" role="img" aria-label={label}>
        {[0, 0.5, 1].map((fraction) => {
          const y = pad + (height - pad * 2) * fraction;
          return (
            <line
              key={fraction}
              x1={pad}
              x2={width - pad}
              y1={y}
              y2={y}
              stroke="#e7e1dc"
              strokeDasharray="4 4"
            />
          );
        })}
        {data.map((point, index) => {
          const barHeight = Math.max(4, ((height - pad * 2) * point.value) / max);
          const x = pad + slot * index + (slot - barWidth) / 2;
          const y = height - pad - barHeight;
          return (
            <g key={point.month}>
              <rect x={x} y={y} width={barWidth} height={barHeight} rx={6} fill={color} opacity={0.85} />
              <text
                x={x + barWidth / 2}
                y={y - 8}
                textAnchor="middle"
                className="fill-ink-600 text-[11px] font-semibold"
              >
                {point.value}
              </text>
              <text
                x={x + barWidth / 2}
                y={height - pad + 18}
                textAnchor="middle"
                className="fill-ink-500 text-[10px]"
              >
                {monthLabel(point.month)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
