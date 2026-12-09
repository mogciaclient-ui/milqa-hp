import { Fragment } from "react";

export function InlineLogo() {
  return <img className="inline-logo" src="/images/milqa_logo_black.svg" alt="milqa." width="584" height="204" />;
}

export function BrandText({ text }: { text: string }) {
  return text.split(/(milqa\.)/g).map((part, index) => (
    <Fragment key={index}>{part === "milqa." ? <InlineLogo /> : part}</Fragment>
  ));
}
