import type { Metadata } from "next";

import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";

const LOCALE = "ko";

export const metadata: Metadata = buildPageMetadata(LOCALE, "privacy", getDictionary(LOCALE));

export default function Page() {
  return <PrivacyPage locale={LOCALE} />;
}
