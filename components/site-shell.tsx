"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header"><div className="container header-inner"><Link href="/" className="brand" aria-label="milqa. トップページ"><img src="/images/milqa_logo_black.svg" alt="milqa." width="584" height="204" /></Link><button className="menu-toggle" aria-label={open ? "メニューを閉じる" : "メニューを開く"} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button><nav id="navigation" className={open ? "navigation is-open" : "navigation"} aria-label="メインメニュー" onClick={() => setOpen(false)}><Link href="/#features">できること</Link><Link href="/#consultation">無料相談</Link><Link href="/#price">料金</Link><Link href="/#faq">よくある質問</Link><Link href="/contact">お問い合わせ</Link><Link className="button small dark nav-cta" href="/contact?type=consultation">無料相談を予約</Link></nav></div></header>;
}
export function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-top"><div><Link href="/" aria-label="milqa. トップページ"><img className="footer-logo" src="/images/milqa_logo_white.svg" alt="milqa." width="584" height="204" /></Link><p>セキュリティ対策を、ひとつずつ</p></div><div className="footer-contact"><a href="tel:0925179804"><Phone size={17} />092-517-9804</a><a href="mailto:info@mogcia.jp"><Mail size={17} />info@mogcia.jp</a><p>営業時間：平日 10:00 - 17:00（土日祝除く）</p></div></div><div className="footer-bottom"><a href="https://www.mogcia.net" target="_blank" rel="noopener noreferrer">運営：株式会社MOGCIA</a><div><Link href="/privacy">プライバシーポリシー</Link><span>© {new Date().getFullYear()} MOGCIA Inc.</span></div></div></div></footer>;
}
