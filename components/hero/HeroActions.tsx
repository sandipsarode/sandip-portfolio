import Link from "next/link";
import ArrowPillButton from "@/components/ui/ArrowPillButton";
import RollText from "@/components/ui/RollText";
import { site } from "@/content/site";

// Bottom-left of the home hero: role line, the main call to action and a
// quieter contact link.
export default function HeroActions() {
  return (
    <div>
      <p className="flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.2em] text-fg">
        <span aria-hidden className="h-px w-8 bg-fg" />
        {site.role}
      </p>
      <div className="mt-5 flex items-center gap-8">
        <ArrowPillButton href="/work" label="View my work" arrow="right" size="lg" />
        <Link
          href="/contact"
          data-sheet
          className="group/roll border-b-2 border-fg/80 pb-1 text-[17px] font-medium text-fg transition-colors hover:border-highlight hover:text-highlight"
        >
          <RollText>Get in touch</RollText>
        </Link>
      </div>
    </div>
  );
}
