import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NovaSkill — своя команда продаж: сколько людей и когда переходить",
  description:
    "Интерактивный отчёт: поток обращений, воронка, загрузка и расчёт штата собственного отдела продаж NovaSkill, июнь–август 2026.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
