import type { Metadata } from "next";

import { LegalBody } from "@/components/legal/LegalBody";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { TERMS } from "@/components/legal/terms";

const TITLE = "Terms of Use — O'Smash";

export const metadata: Metadata = {
  title: TITLE,
  openGraph: { title: TITLE },
  twitter: { title: TITLE },
};

export default function TermsPage() {
  return (
    <LegalDocument title="Terms of Use" path="/terms">
      <LegalBody content={TERMS} />
    </LegalDocument>
  );
}
