import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { privacy } from "@/content/legal";

export const metadata: Metadata = {
  title: privacy.title,
  description: privacy.description,
};

// Text is in content/legal.ts.
export default function Page() {
  return <LegalPage doc={privacy} />;
}
