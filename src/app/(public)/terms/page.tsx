import type { Metadata } from "next";

import { PolicyDocument } from "@/components/site/policy-document";
import { termsOfUse } from "@/config/policies";

export const metadata: Metadata = {
  title: termsOfUse.title,
  description:
    "The terms of use for The Muslim Generation educational platform.",
};

export default function TermsPage() {
  return <PolicyDocument policy={termsOfUse} />;
}
