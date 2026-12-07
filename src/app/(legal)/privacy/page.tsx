import type { Metadata } from "next";

import { LegalBody } from "@/components/legal/LegalBody";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { PRIVACY } from "@/components/legal/privacy";

const TITLE = "Privacy Notice — O'Smash";

export const metadata: Metadata = {
  title: TITLE,
  openGraph: { title: TITLE },
  twitter: { title: TITLE },
};

export default function PrivacyPage() {
  return (
    <LegalDocument title="Privacy Notice" path="/privacy">
      <LegalBody content={PRIVACY} />
    </LegalDocument>
  );
}
