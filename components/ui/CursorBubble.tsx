"use client";

import { useState, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";

// A round label that replaces the mouse cursor over a card ("View case",
// "Next case") and trails it on a spring. Mouse only: touch and pen see the
// card as usual. Spread `handlers` on the card (which needs `relative` and
// `overflow-hidden`), render `bubble` inside it.

export function useCursorBubble({ label, color }: { label: ReactNode; color: string }) {
  const [hover, setHover] = useState(false);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const bx = useSpring(px, { stiffness: 500, damping: 40, mass: 0.5 });
  const by = useSpring(py, { stiffness: 500, damping: 40, mass: 0.5 });

  const at = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };

  const handlers = {
    onPointerEnter: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType !== "mouse") return;
      const [x, y] = at(e);
      px.jump(x);
      py.jump(y);
      bx.jump(x);
      by.jump(y);
      setHover(true);
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType !== "mouse") return;
      const [x, y] = at(e);
      px.set(x);
      py.set(y);
    },
    onPointerLeave: () => setHover(false),
  };

  const bubble = (
    <AnimatePresence>
      {hover && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-20 -ml-11 -mt-11 grid size-22 place-items-center rounded-full text-center text-[13px] font-semibold leading-tight text-accent-ink shadow-[0_10px_30px_-6px_rgba(0,0,0,0.45)]"
          style={{ x: bx, y: by, background: color }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
        >
          {label}
        </motion.span>
      )}
    </AnimatePresence>
  );

  return { handlers, bubble };
}
