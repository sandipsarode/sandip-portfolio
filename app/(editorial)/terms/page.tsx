import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { terms } from "@/content/legal";

export const metadata: Metadata = {
  title: terms.title,
  description: terms.description,
};

// Text is in content/legal.ts.
export default function Page() {
  return <LegalPage doc={terms} />;
}
