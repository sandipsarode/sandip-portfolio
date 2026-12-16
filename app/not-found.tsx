import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import StickyNav from "@/components/home/StickyNav";
import RevealLine from "@/components/home/RevealLine";
import ArrowPillButton from "@/components/ui/ArrowPillButton";
import RollText from "@/components/ui/RollText";
import { mono, wrap } from "@/components/case/layout";

// 404. It sits outside the route groups, so it brings the editorial pages'
// glass menu, cream page and footer itself.

export const metadata: Metadata = { title: "Page not found" };

const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <>
      <StickyNav alwaysOn />
      <main id="main" className="flex-1 bg-fg text-ink">
        <section className={`${wrap} flex min-h-[78svh] flex-col justify-center pb-24 pt-32 lg:pb-32 lg:pt-40`}>
          <p className={mono}>Error 404</p>
          <h1 className="mt-6 font-heading text-[clamp(2.9rem,7vw,8rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
            <RevealLine text="This page" />
            <RevealLine text="doesn't exist." className="text-accent" />
          </h1>
          <p className="mt-8 max-w-[40ch] text-[clamp(1.05rem,1.25vw,1.25rem)] leading-relaxed text-ink/75">
            The link may be old or mistyped. Start from the home page, or jump straight to one of these.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-6">
            <ArrowPillButton href="/" label="Back to home" arrow="right" tone="teal" className="w-fit" />
            <ul className="flex gap-6 text-[15px] font-semibold">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group/roll inline-flex border-b-2 border-ink/80 pb-0.5 transition-colors hover:border-accent hover:text-accent"
                  >
                    <RollText>{l.label}</RollText>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <div className="bg-fg">
        <Footer />
      </div>
    </>
  );
}
