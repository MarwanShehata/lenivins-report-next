export type MonthId = "jun" | "jul" | "aug";
export type FunnelId = "warm" | "hot";

export interface Month {
  id: MonthId;
  name: string;
  warm: number;
  hot: number;
}

export const months: Month[] = [
  { id: "jun", name: "Июнь", warm: 92, hot: 9 },
  { id: "jul", name: "Июль", warm: 127, hot: 14 },
  { id: "aug", name: "Август", warm: 176, hot: 18 },
];

export const launch = { avgContacts: 420, peakContacts: 690, peakHot: 86, days: 2 };

export const flow = {
  eveningShare: 0.64,
  eveningWindowHours: 4,
  eveningWindow: "18:30–22:30",
  daysPerWeek: 7,
};

export const outsource = {
  staff: 12,
  inShift: 9.2,
  callsPerManager: 96,
  messagesPerManager: 118,
  phoneMinutes: 128,
  activityHours: 6.2,
};

export const speed = { medianFirstTouch: "8 ч 40 мин", within15: 6, within3h: 34, automationFirst: 65 };

export const funnel = {
  warm: { label: "Тёплые контакты", stages: [100, 64, 18, 7] },
  hot: { label: "Горячие заявки", stages: [100, 82, 61, 43] },
} as const;

export const stageNames = [
  "Вошли в работу",
  "Начали диалог",
  "Оформили заказ",
  "Полностью оплатили за 14 дней",
];

export const assumptions = {
  usefulHoursPerDay: 48,
  usefulHoursPerShift: 7,
  shiftsPerWeekPerEmployee6: 6,
  schedule5: 5,
  reserveFactor: 1.2,
};

export function byId(id: MonthId): Month {
  return months.find((m) => m.id === id) ?? months[months.length - 1];
}

export function perDay(month: Month) {
  const w = month.warm;
  const h = month.hot;
  return {
    warm: w,
    hot: h,
    ratio: w / h,
    dialogues: w * 0.64 + h * 0.82,
    orders: w * 0.18 + h * 0.61,
    paid: w * 0.07 + h * 0.43,
  };
}

export function headcount() {
  const a = assumptions;
  const shiftsPerDayExact = a.usefulHoursPerDay / a.usefulHoursPerShift;
  const shiftsPerDay = Math.ceil(shiftsPerDayExact);
  const shiftsPerWeek = shiftsPerDay * flow.daysPerWeek;
  const base5 = shiftsPerWeek / a.schedule5;
  const base6 = shiftsPerWeek / a.shiftsPerWeekPerEmployee6;
  const base = Math.ceil(base5);
  const withReserve = Math.ceil(base * a.reserveFactor);
  return {
    hoursPerDay: a.usefulHoursPerDay,
    hoursPerShift: a.usefulHoursPerShift,
    shiftsPerDayExact,
    shiftsPerDay,
    shiftsPerWeek,
    base5,
    base6,
    base,
    withReserve,
  };
}

export function peakShifts() {
  const aug = byId("aug");
  const hours = assumptions.usefulHoursPerDay * (launch.peakContacts / aug.warm);
  return { hours, shifts: Math.ceil(hours / assumptions.usefulHoursPerShift) };
}

export type ScenarioStatus = "deficit" | "balance" | "reserve";

export function scenario(managers: number) {
  const a = assumptions;
  const eveningHours = a.usefulHoursPerDay * flow.eveningShare;
  const needInWindow = Math.ceil(eveningHours / flow.eveningWindowHours);
  const eveningLoad = eveningHours / (flow.eveningWindowHours * managers);
  const dayLoad = a.usefulHoursPerDay / (a.usefulHoursPerShift * managers);
  let status: ScenarioStatus;
  let statusText: string;
  if (eveningLoad > 1) {
    status = "deficit";
    statusText = "Дефицит";
  } else if (eveningLoad >= 0.85) {
    status = "balance";
    statusText = "Баланс";
  } else {
    status = "reserve";
    statusText = "Резерв";
  }
  return {
    managers,
    eveningHours,
    needInWindow,
    eveningLoad,
    dayLoad,
    hoursPerManager: a.usefulHoursPerDay / managers,
    status,
    statusText,
  };
}

export function num(v: number, digits = 1): string {
  if (digits === 0) return Math.round(v).toLocaleString("ru-RU").replace(/\u00a0/g, " ");
  const r = Math.round(v * 10) / 10;
  return (Math.abs(r - Math.round(r)) < 1e-9 ? String(Math.round(r)) : r.toFixed(1).replace(".", ",")).replace(
    /\B(?=(\d{3})+(?!\d))/g,
    " ",
  );
}

export function pct(v: number): string {
  return Math.round(v * 100) + " %";
}
