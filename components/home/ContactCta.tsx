"use client";

import Image, { type StaticImageData } from "next/image";
import RevealLine from "@/components/home/RevealLine";
import ArrowPillButton from "@/components/ui/ArrowPillButton";
import { contact, site } from "@/content/site";

// Home: the last section before the footer, a contact card and Sandip's
// portrait. It scrolls normally; the footer below it rises with its content
// lagging (see Footer.tsx).

type Props = {
  headline?: string;
  accent?: string;
  image?: string | StaticImageData;
  imageAlt?: string;
  imageBg?: string;
};

// The About page passes its own words and photo; the home page uses the defaults.
export default function ContactCta({
  headline = contact.headline,
  accent = contact.accent,
  image = contact.image,
  imageAlt = contact.imageAlt,
  imageBg = contact.imageBg,
}: Props) {
  return (
    <section aria-labelledby="contact-heading" className="relative bg-fg px-2 pb-14 pt-6 sm:px-4 lg:px-[2.5%] lg:pb-20">
      <div className="grid gap-3 lg:h-[min(calc(100svh-122px),660px)] lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col justify-between rounded-[1.75rem] bg-ink p-7 text-fg sm:p-10 lg:p-12">
          <h2
            id="contact-heading"
            className="font-heading text-[clamp(2.6rem,5vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
          >
            <RevealLine text={headline} />
            <RevealLine text={accent} className="text-highlight" />
          </h2>
          <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <ArrowPillButton
              href="/contact"
              sheet
              label={contact.button}
              arrow="right"
              tone="teal"
              size="lg"
              className="self-start"
            />
            <div className="font-mono text-[12.5px] leading-relaxed sm:text-right">
              <p className="flex items-center gap-2 sm:justify-end">
                <span aria-hidden className="size-2 rounded-full bg-[#3ecf72] shadow-[0_0_10px_#3ecf72]" />
                {contact.availability}
              </p>
              <a href={`mailto:${site.email}`} className="text-fg/60 transition-colors hover:text-fg">
                {site.email}
              </a>
            </div>
          </div>
        </div>

        {/* Desktop only: below lg it would stack under the card as a second
            full-screen photo, so phones and tablets get the card alone. */}
        <div
          className="relative hidden overflow-hidden rounded-[1.75rem] lg:block"
          style={{ background: imageBg }}
        >
          <Image
            src={image}
            alt={imageAlt}
            placeholder={typeof image === "string" ? "empty" : "blur"}
            fill
            sizes="45vw"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
