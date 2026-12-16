import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/legal/LegalPage";
import { privacy } from "@/content/legal";

export const metadata: Metadata = pageMeta({
  title: privacy.title,
  description: privacy.description,
  path: "/privacy",
});

// Text is in content/legal.ts.
export default function Page() {
  return <LegalPage doc={privacy} />;
}
