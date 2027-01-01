"use client";

import { Slider } from "@/components/ui/slider";
import { num, pct, scenario as calcScenario } from "@/lib/data";
import { useReport } from "@/components/report/report-state";

export function ScenarioBlock() {
  const { managers, setManagers } = useReport();
  const s = calcScenario(managers);

  let comment: string;
  if (s.status === "deficit") {
    comment =
      "В окне 18:30–22:30 при " +
      s.managers +
      " человек в смене загрузка " +
      pct(s.eveningLoad) +
      ": 30,7 часа работы не помещаются в четыре часа, часть обращений ждёт следующего дня. Минимум для окна — " +
      s.needInWindow +
      " человек.";
  } else if (s.status === "balance") {
    comment =
      "Окно закрывается: " +
      pct(s.eveningLoad) +
      " его ёмкости. Запаса на болезни и пики нет — он появляется с 10 человек в смене.";
  } else {
    comment =
      "Есть запас: окно загружено на " +
      pct(s.eveningLoad) +
      ", смена — на " +
      pct(s.dayLoad) +
      ". Такой сменой можно закрывать отпуска и подмены, но постоянный штат на 14 человек в смене дороже, чем держать подрядчика на пиках.";
  }

  return (
    <div className="scenario">
      <div className="scenario-head">
        <h3>Сценарий: сколько менеджеров в смене</h3>
        <div className="scenario-status" data-status={s.status}>
          {s.statusText}
        </div>
      </div>

      <div className="slider-wrap">
        <Slider
          min={4}
          max={14}
          step={1}
          value={[managers]}
          onValueChange={(value) => {
            const next = Array.isArray(value) ? value[0] : value;
            if (typeof next === "number") setManagers(next);
          }}
          aria-label="Менеджеров в смене"
          aria-describedby="scenarioOut"
        />
        <div className="slider-ticks">
          <span>4</span>
          <span>6</span>
          <span>8</span>
          <span>10</span>
          <span>12</span>
          <span>14</span>
        </div>
        <div className="slider-zones" aria-hidden="true">
          <div className="zone zone-deficit" />
          <div className="zone zone-balance" />
          <div className="zone zone-reserve" />
        </div>
        <div className="slider-legend">
          <span>дефицит</span>
          <span>баланс</span>
          <span>резерв</span>
        </div>
      </div>

      <div className="scenario-out" id="scenarioOut">
        <div className="out-cell">
          <div className="out-label">Менеджеров в смене</div>
          <div className="out-value">{s.managers}</div>
        </div>
        <div className="out-cell">
          <div className="out-label">Полезных часов на человека в день</div>
          <div className="out-value">{num(s.hoursPerManager)} ч</div>
        </div>
        <div className="out-cell">
          <div className="out-label">Загрузка в окне 18:30–22:30</div>
          <div className="out-value">{pct(s.eveningLoad)}</div>
        </div>
        <div className="out-cell">
          <div className="out-label">Загрузка смены за день</div>
          <div className="out-value">{pct(s.dayLoad)}</div>
        </div>
      </div>
      <p className="caption">{comment}</p>
    </div>
  );
}
