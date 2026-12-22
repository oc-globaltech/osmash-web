import type { LEGAL_LINKS } from "@/components/shared/osmash";

export type LegalPath = (typeof LEGAL_LINKS)[number]["href"];

// A run of sentence text: plain, bold lead-in, a link to another legal page, or the support email.
export type TextRun =
  | string
  | { kind: "strong"; text: string }
  | { kind: "link"; href: LegalPath; text: string }
  | { kind: "supportEmail" };

export type LegalBlock = { kind: "paragraph"; runs: TextRun[] } | { kind: "list"; items: TextRun[][] };

export type LegalSection = { heading: string; blocks: LegalBlock[] };

// Blocks before the first heading, then the headed sections.
export type LegalContent = { intro: LegalBlock[]; sections: LegalSection[] };

export const strong = (text: string): TextRun => ({ kind: "strong", text });
export const link = (href: LegalPath, text: string): TextRun => ({ kind: "link", href, text });
export const SUPPORT_EMAIL_LINK: TextRun = { kind: "supportEmail" };
export const paragraph = (...runs: TextRun[]): LegalBlock => ({ kind: "paragraph", runs });
export const list = (...items: TextRun[][]): LegalBlock => ({ kind: "list", items });
