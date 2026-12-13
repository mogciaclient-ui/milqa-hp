import type { Metadata } from "next";
import { Header, Footer } from "@/components/site-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "milqa. | セキュリティ対策、何から始めますか？", template: "%s | milqa." },
  description: "セキュリティ対策の「いま」と「次にやること」がひと目でわかるmilqa.は、チェックリスト・規程・証跡・期限の管理をひとつにまとめるツールです",
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" data-scroll-behavior="smooth">
      <head>
        <script
          id="meta-pixel"
          dangerouslySetInnerHTML={{ __html: `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '3086322531729372');
fbq('track', 'PageView');
          ` }}
        />
      </head>
      <body>
        <noscript>
          <img height="1" width="1" style={{ display: "none" }} alt=""
            src="https://www.facebook.com/tr?id=3086322531729372&ev=PageView&noscript=1" />
        </noscript>
        <a className="skip-link" href="#main">本文へスキップ</a><Header />{children}<Footer />
      </body>
    </html>
  );
}
