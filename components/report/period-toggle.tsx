"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { months, type MonthId } from "@/lib/data";
import { useReport } from "@/components/report/report-state";

export function PeriodToggle() {
  const { month, setMonth } = useReport();

  return (
    <ToggleGroup
      className="segmented"
      aria-label="Переключатель периода"
      spacing={0}
      value={[month]}
      onValueChange={(value) => {
        const next = value[0];
        if (next) setMonth(next as MonthId);
      }}
    >
      {months.map((m) => (
        <ToggleGroupItem key={m.id} value={m.id} className="seg">
          {m.name}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
