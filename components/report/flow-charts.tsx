"use client";

import { months, type MonthId } from "@/lib/data";
import { useReport } from "@/components/report/report-state";

interface Bar {
  id: MonthId;
  label: string;
  value: number;
}

function BarChart({
  items,
  max,
  active,
  activeColor,
  label,
}: {
  items: Bar[];
  max: number;
  active: MonthId;
  activeColor: string;
  label: string;
}) {
  const W = 420;
  const H = 230;
  const padL = 8;
  const padR = 8;
  const padB = 34;
  const padT = 34;
  const plotH = H - padB - padT;
  const slot = (W - padL - padR) / items.length;
  const bw = Math.min(72, slot * 0.52);
  const serif = "Iowan Old Style, Palatino, Georgia, serif";
  const sans = "Helvetica Neue, Arial, sans-serif";

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <line
        x1={padL}
        y1={H - padB}
        x2={W - padR}
        y2={H - padB}
        stroke="#17140e"
        strokeWidth={1}
      />
      {items.map((it, i) => {
        const cx = padL + slot * i + slot / 2;
        const h = Math.max(2, (it.value / max) * plotH);
        const y = H - padB - h;
        const isActive = it.id === active;
        return (
          <g key={it.id}>
            <rect
              x={cx - bw / 2}
              y={y}
              width={bw}
              height={h}
              fill={isActive ? activeColor : "#c9c2b0"}
            />
            <text
              x={cx}
              y={y - 9}
              textAnchor="middle"
              fontFamily={serif}
              fontSize={21}
              fill={isActive ? activeColor : "#17140e"}
            >
              {it.value}
            </text>
            <text
              x={cx}
              y={H - padB + 20}
              textAnchor="middle"
              fontFamily={sans}
              fontSize={12}
              letterSpacing="0.06em"
              fill={isActive ? "#17140e" : "#6f6857"}
            >
              {it.label}
            </text>
          </g>
        );
      })}
      <text
        x={padL}
        y={padT - 16}
        fontFamily={sans}
        fontSize={10.5}
        letterSpacing="0.1em"
        fill="#6f6857"
      >
        {`0 — ${max}`}
      </text>
    </svg>
  );
}

export function FlowCharts() {
  const { month } = useReport();
  const warm = months.map((m) => ({ id: m.id, label: m.name, value: m.warm }));
  const hot = months.map((m) => ({ id: m.id, label: m.name, value: m.hot }));

  return (
    <div className="charts">
      <figure className="chart">
        <figcaption className="chart-title">Тёплые контакты в день</figcaption>
        <div className="chart-canvas">
          <BarChart
            items={warm}
            max={200}
            active={month}
            activeColor="#22394f"
            label="Тёплые контакты в день по месяцам"
          />
        </div>
      </figure>
      <figure className="chart">
        <figcaption className="chart-title">Горячие заявки в день</figcaption>
        <div className="chart-canvas">
          <BarChart
            items={hot}
            max={20}
            active={month}
            activeColor="#b0361d"
            label="Горячие заявки в день по месяцам"
          />
        </div>
      </figure>
    </div>
  );
}
