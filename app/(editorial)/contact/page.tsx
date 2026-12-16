import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import ContactIntro from "@/components/contact/ContactIntro";
import NextSteps from "@/components/contact/NextSteps";
import { site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: `Get in touch with ${site.name}. Send a message and get a reply within one working day.`,
  path: "/contact",
});

// Contact: the intro and the form side by side, then what happens after you
// write. Text is in content/site.ts (contactPage); the form posts to
// ./actions.ts.
export default function ContactPage() {
  return (
    <>
      <ContactIntro />
      <NextSteps />
      <div className="h-32 lg:h-48" />
    </>
  );
}
