import type { Metadata } from "next";

import { LegalBody } from "@/components/legal/LegalBody";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { REFUND_POLICY } from "@/components/legal/refundPolicy";

const TITLE = "Refund and Cancellation Policy — O'Smash";

export const metadata: Metadata = {
  title: TITLE,
  openGraph: { title: TITLE },
  twitter: { title: TITLE },
};

export default function RefundPolicyPage() {
  return (
    <LegalDocument title="Refund and Cancellation Policy" path="/refund-policy">
      <LegalBody content={REFUND_POLICY} />
    </LegalDocument>
  );
}
