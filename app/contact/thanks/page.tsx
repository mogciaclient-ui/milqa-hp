import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { Check, Mail, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "お問い合わせありがとうございます",
  description: "milqa.へのお問い合わせを受け付けました",
  robots: { index: false, follow: false },
};

export default function ContactThanksPage() {
  return <main id="main" className="thanks-page">
    <Script id="meta-pixel-lead" strategy="afterInteractive">
      {`if (typeof window.fbq === 'function') { window.fbq('track', 'Lead'); }`}
    </Script>
    <div className="container">
      <p className="breadcrumb"><Link href="/">ホーム</Link><span>/</span><Link href="/contact">お問い合わせ</Link><span>/</span>送信完了</p>
      <div className="thanks-stars" aria-hidden="true">
        <img className="thanks-star one" src="/illustrations/12-1.svg" alt="" width="32" height="32" />
        <img className="thanks-star two" src="/illustrations/12-0.svg" alt="" width="44" height="44" />
        <img className="thanks-star three" src="/illustrations/star-pale.svg" alt="" width="120" height="120" />
        <img className="thanks-star four" src="/illustrations/star-outline-yellow.svg" alt="" width="40" height="40" />
      </div>
      <section className="thanks-card" aria-labelledby="thanks-title">
        <div className="thanks-icon" aria-hidden="true"><img src="/illustrations/07-6.svg" alt="" width="60" height="60" /><span><Check strokeWidth={3} /></span></div>
        <p className="eyebrow">THANK YOU</p>
        <h1 id="thanks-title">お問い合わせ<br className="mobile-only" />ありがとうございます</h1>
        <p className="thanks-lead">お問い合わせを受け付けました<br />内容を確認のうえ、担当者よりご連絡いたします</p>
        <div className="thanks-hours"><p>営業時間</p><strong>平日 10:00 - 17:00</strong><span>土日祝除く</span></div>
        <p className="thanks-note">営業時間外にいただいたお問い合わせは、翌営業日以降に確認いたします<br />返信が届かない場合は、迷惑メールフォルダもご確認ください</p>
        <Link href="/" className="button dark thanks-home">トップページへ戻る</Link>
        <div className="thanks-contact"><p>お急ぎの場合は、お電話でもご相談いただけます</p><div><a href="tel:0925179804"><Phone size={17} />092-517-9804</a><a href="mailto:info@mogcia.jp"><Mail size={17} />info@mogcia.jp</a></div></div>
      </section>
    </div>
  </main>;
}
