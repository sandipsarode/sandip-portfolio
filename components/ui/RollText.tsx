import type { ReactNode } from "react";

// Button label that rolls on hover: the text slides out of view while an
// identical copy slides in behind it. Put `group/roll` on the button (or on
// whatever element should trigger it, e.g. a whole card). CSS only, so it works
// in server and client components. The copy is hidden from screen readers.
// direction="down" / "right" roll that way instead, to match an arrow.

export const rollMotion =
  "transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.25,1)] motion-reduce:transition-none";

const dirs = {
  up: {
    out: "group-hover/roll:-translate-y-full group-focus-visible/roll:-translate-y-full",
    in: "translate-y-full group-hover/roll:translate-y-0 group-focus-visible/roll:translate-y-0",
  },
  down: {
    out: "group-hover/roll:translate-y-full group-focus-visible/roll:translate-y-full",
    in: "-translate-y-full group-hover/roll:translate-y-0 group-focus-visible/roll:translate-y-0",
  },
  right: {
    // A gap between the copies, so mid-slide it reads as a marquee rather than
    // the two halves of the label run together.
    out: "group-hover/roll:translate-x-[calc(100%+1.5em)] group-focus-visible/roll:translate-x-[calc(100%+1.5em)]",
    in: "-translate-x-[calc(100%+1.5em)] group-hover/roll:translate-x-0 group-focus-visible/roll:translate-x-0",
  },
};

export default function RollText({
  children,
  className = "",
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  direction?: keyof typeof dirs;
}) {
  const d = dirs[direction];
  return (
    <span className={`relative inline-flex overflow-hidden whitespace-nowrap ${className}`}>
      <span className={`block ${rollMotion} ${d.out}`}>{children}</span>
      <span aria-hidden className={`absolute inset-0 block ${rollMotion} ${d.in}`}>
        {children}
      </span>
    </span>
  );
}
