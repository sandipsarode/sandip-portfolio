import Link from "next/link";
import { ArrowDown, ArrowRight } from "@phosphor-icons/react/ssr";
import RollText, { rollMotion } from "@/components/ui/RollText";

// Cream pill with a teal arrow circle (Download CV, View my work). On hover
// the label and the arrow both move the way the arrow points: the arrow leaves
// its circle and a new one slides in behind it, while the label rolls the same
// way. Soft glow in the pill's colour. tone="teal" is the coloured CTA.

const sizes = {
  md: { pill: "gap-3 py-1.5 pl-5 pr-1.5 text-[15px]", circle: "size-9", icon: 18 },
  lg: { pill: "gap-4 py-2 pl-7 pr-2 text-[17px]", circle: "size-12", icon: 22 },
  sm: { pill: "gap-2.5 py-1 pl-4 pr-1 text-sm", circle: "size-7", icon: 14 },
};

const tones = {
  cream: { pill: "bg-fg text-accent-ink hover:bg-white", circle: "bg-accent text-accent-ink", glow: "" },
  teal: { pill: "bg-accent text-accent-ink hover:bg-accent-strong", circle: "bg-fg text-accent-ink", glow: "[--glow:51_171_156]" },
  ink: { pill: "bg-ink text-fg hover:bg-ink-2", circle: "bg-fg text-ink", glow: "[--glow:16_35_43] [--glow-alpha:0.35]" },
  coral: { pill: "bg-coral text-ink hover:bg-[#ec7f62]", circle: "bg-ink text-coral", glow: "[--glow:231_111_81]" },
};

const arrows = {
  down: {
    Icon: ArrowDown,
    out: "group-hover/roll:translate-y-[160%] group-focus-visible/roll:translate-y-[160%]",
    in: "-translate-y-[160%] group-hover/roll:translate-y-0 group-focus-visible/roll:translate-y-0",
  },
  right: {
    Icon: ArrowRight,
    out: "group-hover/roll:translate-x-[160%] group-focus-visible/roll:translate-x-[160%]",
    in: "-translate-x-[160%] group-hover/roll:translate-x-0 group-focus-visible/roll:translate-x-0",
  },
};

export default function ArrowPillButton({
  href,
  label,
  arrow,
  size = "md",
  tone = "cream",
  download = false,
  sheet = false,
  className = "",
}: {
  href: string;
  label: string;
  arrow: keyof typeof arrows;
  size?: keyof typeof sizes;
  tone?: keyof typeof tones;
  download?: boolean;
  /** Open with the sheet page transition (components/PageTransitions). */
  sheet?: boolean;
  className?: string;
}) {
  const s = sizes[size];
  const a = arrows[arrow];
  const t = tones[tone];
  const cls = `group/roll btn-glow flex items-center justify-between rounded-full font-semibold ${t.pill} ${t.glow} ${s.pill} ${className}`;
  const inner = (
    <>
      <RollText direction={arrow}>{label}</RollText>
      <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full ${t.circle} ${s.circle}`}>
        <a.Icon size={s.icon} weight="bold" aria-hidden className={`${rollMotion} ${a.out}`} />
        <a.Icon size={s.icon} weight="bold" aria-hidden className={`absolute ${rollMotion} ${a.in}`} />
      </span>
    </>
  );
  // Files (the CV), mail and external links need a plain <a>; pages use Link.
  return download || !href.startsWith("/") ? (
    <a href={href} download={download || undefined} className={cls}>
      {inner}
    </a>
  ) : (
    // Case-study links prefetch in full: with partial prefetching a plain Link
    // only loads the route's shared shell, which has none of a case study's
    // (slug-specific) content, so the sheet transition would wait on the click.
    <Link
      href={href}
      data-sheet={sheet || undefined}
      prefetch={href.startsWith("/work/") || undefined}
      className={cls}
    >
      {inner}
    </Link>
  );
}

// The same pill as a form's submit button (the contact form's "Send").
export function ArrowPillSubmit({
  label,
  size = "md",
  tone = "ink",
  disabled = false,
  className = "",
}: {
  label: string;
  size?: keyof typeof sizes;
  tone?: keyof typeof tones;
  disabled?: boolean;
  className?: string;
}) {
  const s = sizes[size];
  const a = arrows.right;
  const t = tones[tone];
  return (
    <button
      type="submit"
      disabled={disabled}
      className={`group/roll btn-glow flex items-center justify-between rounded-full font-semibold disabled:cursor-wait disabled:opacity-70 ${t.pill} ${t.glow} ${s.pill} ${className}`}
    >
      <RollText direction="right">{label}</RollText>
      <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full ${t.circle} ${s.circle}`}>
        <a.Icon size={s.icon} weight="bold" aria-hidden className={`${rollMotion} ${a.out}`} />
        <a.Icon size={s.icon} weight="bold" aria-hidden className={`absolute ${rollMotion} ${a.in}`} />
      </span>
    </button>
  );
}
