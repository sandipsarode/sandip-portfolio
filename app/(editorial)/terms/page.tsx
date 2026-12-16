import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/legal/LegalPage";
import { terms } from "@/content/legal";

export const metadata: Metadata = pageMeta({
  title: terms.title,
  description: terms.description,
  path: "/terms",
});

// Text is in content/legal.ts.
export default function Page() {
  return <LegalPage doc={terms} />;
}
