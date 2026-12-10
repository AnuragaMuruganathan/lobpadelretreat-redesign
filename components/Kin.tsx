import { Fragment } from "react";

type Part = string | { b: string };

/**
 * Kinetic heading text: each word sits in its own mask so it can rise into
 * place without ever leaving its line box. Bold parts follow the brand's
 * original "**What** You'll Experience" heading style.
 */
export default function Kin({ parts }: { parts: Part[] }) {
  const words: { w: string; b: boolean }[] = [];
  parts.forEach((p) => {
    const bold = typeof p !== "string";
    const text = typeof p === "string" ? p : p.b;
    text.split(/\s+/).filter(Boolean).forEach((w) => words.push({ w, b: bold }));
  });
  return (
    <>
      {words.map((x, i) => (
        <Fragment key={i}>
          <span className="kw">
            <span>{x.b ? <b>{x.w}</b> : x.w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
