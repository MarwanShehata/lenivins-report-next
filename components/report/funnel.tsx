"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { byId, funnel as funnelData, stageNames, type FunnelId } from "@/lib/data";
import { useReport } from "@/components/report/report-state";

export function FunnelBlock() {
  const { month, funnel, setFunnel } = useReport();
  const m = byId(month);
  const f = funnelData[funnel];
  const perDay = funnel === "warm" ? m.warm : m.hot;
  const base = f.stages[0];
  const abs = f.stages.map((v) => Math.round((perDay * v) / base));

  const caption =
    funnel === "warm"
      ? "Тёплый контакт — тот, кто оставил заявку на программу. Из 100 до денег доходят 7: основная потеря происходит на первом касании, где медиана ответа 8 ч 40 мин."
      : "Горячая заявка — тот, кто уже посмотрел вебинар и готов говорить. Из 100 до полной оплаты доходят 43, поэтому каждая потерянная горячая заявка стоит как шесть тёплых.";

  return (
    <>
      <div className="funnel-head">
        <ToggleGroup
          className="segmented segmented-dark"
          aria-label="Переключатель воронки"
          spacing={0}
          value={[funnel]}
          onValueChange={(value) => {
            const next = value[0];
            if (next) setFunnel(next as FunnelId);
          }}
        >
          <ToggleGroupItem value="warm" className="seg">
            Тёплые контакты
          </ToggleGroupItem>
          <ToggleGroupItem value="hot" className="seg">
            Горячие заявки
          </ToggleGroupItem>
        </ToggleGroup>
        <div className="funnel-abs">
          <b>{m.name}</b> · {perDay} в день → {abs[1]} диалогов → {abs[2]} заказов → {abs[3]} полных оплат
        </div>
      </div>

      <div className="funnel">
        {f.stages.map((v, i) => {
          const drop = i === 0 ? null : `−${f.stages[i - 1] - v} п.п. к предыдущему этапу`;
          return (
            <div className="funnel-row" data-stage={i} key={stageNames[i]}>
              <div className="funnel-name">{stageNames[i]}</div>
              <div className="funnel-track">
                <div className="funnel-bar" style={{ width: `${v}%` }} />
              </div>
              <div className="funnel-value">{v}</div>
              {drop ? <div className="funnel-drop">{drop}</div> : null}
            </div>
          );
        })}
      </div>
      <p className="caption">{caption}</p>
    </>
  );
}
