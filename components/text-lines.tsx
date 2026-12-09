import { Fragment } from "react";
import { BrandText } from "@/components/brand";

export function TextLines({ text }: { text: string }) {
  return text.split("\n").map((line, index) => (
    <Fragment key={index}>{index > 0 && <br />}<BrandText text={line} /></Fragment>
  ));
}
