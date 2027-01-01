"use client";

import { byId, months, num, perDay } from "@/lib/data";
import { useReport } from "@/components/report/report-state";

export function KpiCards() {
  const { month } = useReport();
  const m = byId(month);
  const d = perDay(m);
  const jun = months[0];
  const warmGrowth = (m.warm - jun.warm) / jun.warm;

  return (
    <div className="kpi-grid">
      <article className="kpi">
        <div className="kpi-label">Тёплые контакты в день</div>
        <div className="kpi-value">{num(m.warm, 0)}</div>
        <div className="kpi-delta">
          {m.id === "jun" ? "база отсчёта" : "+" + Math.round(warmGrowth * 100) + " % к июню"}
        </div>
      </article>
      <article className="kpi">
        <div className="kpi-label">Горячие заявки в день</div>
        <div className="kpi-value">{num(m.hot, 0)}</div>
        <div className="kpi-delta">1 заявка на {num(d.ratio)} контакта</div>
      </article>
      <article className="kpi">
        <div className="kpi-label">Начали диалог</div>
        <div className="kpi-value">{num(d.dialogues, 0)}</div>
        <div className="kpi-delta">64 % тёплых и 82 % горячих</div>
      </article>
      <article className="kpi">
        <div className="kpi-label">Дошли до полной оплаты</div>
        <div className="kpi-value">{num(d.paid, 0)}</div>
        <div className="kpi-delta">7 % тёплых и 43 % горячих</div>
      </article>
    </div>
  );
}
