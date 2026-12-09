"use client";

import Script from "next/script";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

declare global {
  interface Window {
    Formrun?: {
      init: (selector: string) => void;
      _formViews?: Array<{ el: Element }>;
    };
  }
}

const privacyUrl = "https://www.mogcia.net/privacy-policy";

export function ContactForm({ initialType = "無料相談" }: { initialType?: string }) {
  const form = useRef<HTMLFormElement>(null);
  const initialized = useRef<HTMLFormElement | null>(null);
  const [scriptError, setScriptError] = useState(false);

  function initializeForm() {
    const target = form.current;
    if (!target || !window.Formrun || initialized.current === target) return;
    // Initialize newly mounted forms on Next.js navigation, without duplicate handlers.
    if (!window.Formrun._formViews?.some(view => view.el === target)) {
      window.Formrun.init("#milqa-contact-form");
    }
    initialized.current = target;
  }

  return <div className="contact-form">
    <form ref={form} id="milqa-contact-form" className="formrun" action="https://form.run/api/v1/r/n17z1i5ymwzgg5ufa2ayanns" method="post">
      <div className="form-field">
        <label htmlFor="type">お問い合わせ種別<span className="required">必須</span></label>
        <div className="select-wrap"><select name="お問い合わせ種別" id="type" defaultValue={initialType} required data-formrun-required><option>無料相談</option><option>資料請求</option><option>料金について</option><option>その他のお問い合わせ</option></select><ChevronDown size={18} /></div>
        <div className="form-error" data-formrun-show-if-error="お問い合わせ種別">お問い合わせ種別を選択してください</div>
      </div>
      <div className="form-field">
        <label htmlFor="company">会社名<span className="optional">任意</span></label>
        <input id="company" name="会社名" autoComplete="organization" maxLength={150} placeholder="株式会社〇〇" />
      </div>
      <div className="form-field">
        <label htmlFor="name">お名前<span className="optional">任意</span></label>
        <input id="name" name="お名前" autoComplete="name" maxLength={100} placeholder="山田 太郎" />
      </div>
      <div className="form-field">
        <label htmlFor="email">メールアドレス<span className="required">必須</span></label>
        <input id="email" name="メールアドレス" type="email" autoComplete="email" required data-formrun-type="email" data-formrun-required maxLength={254} placeholder="example@company.co.jp" aria-describedby="email-error" />
        <div id="email-error" className="form-error" data-formrun-show-if-error="メールアドレス">メールアドレスを正しく入力してください</div>
      </div>
      <div className="form-field">
        <label htmlFor="phone">電話番号<span className="optional">任意</span></label>
        <input id="phone" name="電話番号" type="tel" autoComplete="tel" maxLength={30} placeholder="092-000-0000" />
      </div>
      <div className="form-field">
        <label htmlFor="message">お問い合わせ<span className="required">必須</span></label>
        <textarea id="message" name="お問い合わせ" rows={6} required data-formrun-required maxLength={5000} placeholder={"いまお困りのことや、相談したい内容をお聞かせください\nまだ具体的でなくても大丈夫です"} aria-describedby="message-error" />
        <div id="message-error" className="form-error" data-formrun-show-if-error="お問い合わせ">お問い合わせ内容を入力してください</div>
      </div>
      <label className="consent"><input type="checkbox" name="個人情報利用同意" value="同意する" required data-formrun-required aria-describedby="consent-error" /><span><a href={privacyUrl} target="_blank" rel="noopener noreferrer">プライバシーポリシー</a>に同意する</span></label>
      <div id="consent-error" className="form-error consent-error" data-formrun-show-if-error="個人情報利用同意">同意してください</div>
      <div className="_formrun_gotcha" aria-hidden="true"><label htmlFor="_formrun_gotcha">If you are a human, ignore this field</label><input type="text" name="_formrun_gotcha" id="_formrun_gotcha" tabIndex={-1} autoComplete="off" /></div>
      <button type="submit" className="button dark form-submit" data-formrun-error-text="未入力の項目があります" data-formrun-submitting-text="送信中...">送信する</button>
      {scriptError && <p className="form-load-error" role="alert">フォームの読み込みに失敗しました<br />ページを再読み込みするか、<a href="mailto:info@mogcia.jp">info@mogcia.jp</a>までお問い合わせください</p>}
    </form>
    <Script id="formrun-sdk" src="https://sdk.form.run/js/v2/formrun.js" strategy="afterInteractive" onReady={initializeForm} onError={() => setScriptError(true)} />
  </div>;
}
