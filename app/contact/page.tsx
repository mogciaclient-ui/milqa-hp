import Link from "next/link";
import type { Metadata } from "next";
import { Phone, Mail, Star, Clock3 } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
export const metadata: Metadata = { title: "無料相談・お問い合わせ" };
export default async function ContactPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const initialType = type === "pricing" ? "料金について" : "無料相談";
  return <main id="main" className="contact-page"><div className="contact-heading"><div className="container"><p className="breadcrumb"><Link href="/">ホーム</Link><span>/</span>お問い合わせ</p><p className="eyebrow">CONTACT</p><h1>まずは、お気軽に<br className="mobile-only" />お話しください<Star aria-hidden="true" /></h1><p>「何から始めたらいい？」からで大丈夫<br />いまの状況を、一緒に整理しましょう</p></div></div><div className="container contact-layout"><aside className="contact-information"><p className="eyebrow">LET’S TALK</p><h2>無料相談・資料請求・<br />お問い合わせ</h2><p>フォームに必要事項をご入力ください<br />担当者よりご連絡いたします</p><div className="contact-direct"><h3>お電話・メールでのお問い合わせ</h3><a className="contact-phone" href="tel:0925179804"><Phone size={22}/>092-517-9804</a><p><Clock3 size={16}/>平日 10:00 - 17:00（土日祝除く）</p><a className="contact-email" href="mailto:info@mogcia.jp"><Mail size={19}/>info@mogcia.jp</a></div><div className="contact-comfort"><Star /><p>くわしくなくても、<br />まだまとまっていなくても<br /><strong>いまのお悩みから、お聞かせください</strong></p></div></aside><ContactForm initialType={initialType} /></div></main>;
}
