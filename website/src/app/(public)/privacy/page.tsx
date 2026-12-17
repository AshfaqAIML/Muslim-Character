import type { Metadata } from "next";

import { PolicyDocument } from "@/components/site/policy-document";
import { privacyPolicy } from "@/config/policies";

export const metadata: Metadata = {
  title: privacyPolicy.title,
  description:
    "How The Muslim Generation handles personal information: minimal collection, child-protective design, no advertising trackers.",
};

export default function PrivacyPage() {
  return <PolicyDocument policy={privacyPolicy} />;
}
