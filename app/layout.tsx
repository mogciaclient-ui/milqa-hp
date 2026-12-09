import type { Metadata } from "next";
import { Header, Footer } from "@/components/site-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "milqa. | セキュリティ対策、何から始めますか？", template: "%s | milqa." },
  description: "セキュリティ対策の「いま」と「次にやること」がひと目でわかるmilqa.は、チェックリスト・規程・証跡・期限の管理をひとつにまとめる、総務・情シス担当者のためのツールです",
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja" data-scroll-behavior="smooth"><body><a className="skip-link" href="#main">本文へスキップ</a><Header />{children}<Footer /></body></html>;
}
