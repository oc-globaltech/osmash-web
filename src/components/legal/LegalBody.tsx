import Link from "next/link";
import { Fragment } from "react";

import { SUPPORT_EMAIL, SUPPORT_MAILTO } from "@/components/shared/osmash";

import type { LegalBlock, LegalContent, TextRun } from "./legalContent";

type LegalBodyProps = {
  content: LegalContent;
};

// Flat children only: .text > :last-child in LegalDocument.module.css relies on no wrappers.
// Section headings are h3 to fit this layout.
export function LegalBody({ content }: LegalBodyProps) {
  return (
    <>
      {content.intro.map((block, index) => (
        <Block key={index} block={block} />
      ))}
      {content.sections.map((section) => (
        <Fragment key={section.heading}>
          <h3>{section.heading}</h3>
          {section.blocks.map((block, index) => (
            <Block key={index} block={block} />
          ))}
        </Fragment>
      ))}
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.kind) {
    case "paragraph":
      return (
        <p>
          <Runs runs={block.runs} />
        </p>
      );
    case "list":
      return (
        <ul>
          {block.items.map((item, index) => (
            <li key={index}>
              <Runs runs={item} />
            </li>
          ))}
        </ul>
      );
  }
}

function Runs({ runs }: { runs: TextRun[] }) {
  return runs.map((run, index) => <Fragment key={index}>{renderRun(run)}</Fragment>);
}

function renderRun(run: TextRun) {
  if (typeof run === "string") return run;
  switch (run.kind) {
    case "strong":
      return <strong>{run.text}</strong>;
    case "link":
      return <Link href={run.href}>{run.text}</Link>;
    case "supportEmail":
      return <a href={SUPPORT_MAILTO}>{SUPPORT_EMAIL}</a>;
  }
}
