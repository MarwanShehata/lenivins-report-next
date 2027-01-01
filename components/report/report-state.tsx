"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { FunnelId, MonthId } from "@/lib/data";

interface ReportState {
  month: MonthId;
  funnel: FunnelId;
  managers: number;
  setMonth: (m: MonthId) => void;
  setFunnel: (f: FunnelId) => void;
  setManagers: (n: number) => void;
}

const ReportContext = createContext<ReportState | null>(null);

export function ReportProvider({ children }: { children: ReactNode }) {
  const [month, setMonth] = useState<MonthId>("aug");
  const [funnel, setFunnel] = useState<FunnelId>("warm");
  const [managers, setManagers] = useState(9);

  const value = useMemo(
    () => ({ month, funnel, managers, setMonth, setFunnel, setManagers }),
    [month, funnel, managers],
  );

  return <ReportContext.Provider value={value}>{children}</ReportContext.Provider>;
}

export function useReport(): ReportState {
  const ctx = useContext(ReportContext);
  if (!ctx) throw new Error("useReport must be used inside ReportProvider");
  return ctx;
}
