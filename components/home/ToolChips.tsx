"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import ToolIcon from "@/components/home/ToolIcon";
import RollText from "@/components/ui/RollText";
import { tools } from "@/content/site";

// Tool chips under the statement: logo, name and how many projects used it.
// Hover (or keyboard focus) fans three screens from those projects up out of
// the chip, and a teal dot replaces the cursor inside it. Each chip opens Work.

const fan = [
  { x: -78, y: -14, rotate: -11 },
  { x: 0, y: -34, rotate: -2 },
  { x: 78, y: -10, rotate: 9 },
];

function Chip({ tool }: { tool: (typeof tools)[number] }) {
  const [open, setOpen] = useState(false);
  const [dot, setDot] = useState<{ x: number; y: number } | null>(null);
  const n = tool.projects.length;

  return (
    <li className="relative">
      <Link
        href="/work"
        aria-label={`${tool.name}: used on ${tool.projects.join(", ")}. See the work`}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => {
          setOpen(false);
          setDot(null);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          setDot({ x: e.clientX - r.left, y: e.clientY - r.top });
        }}
        className="group/roll relative flex items-center gap-2 rounded-full border border-ink/10 bg-white/75 py-2 pl-3.5 pr-4 text-[14px] font-medium text-ink shadow-[0_1px_2px_rgba(16,35,43,0.06)] transition-colors hover:border-ink/25 hover:bg-white [@media(hover:hover)]:cursor-none"
      >
        <ToolIcon name={tool.icon} />
        <RollText>{tool.name}</RollText>
        <span className="font-mono text-[11.5px] italic text-ink/50">
          {n} {n === 1 ? "project" : "projects"}
        </span>

        {/* Teal dot that stands in for the cursor */}
        {dot && (
          <span
            aria-hidden
            className="pointer-events-none absolute z-30 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_4px_12px_rgba(51,171,156,0.5)]"
            style={{ left: dot.x, top: dot.y }}
          />
        )}
      </Link>

      <AnimatePresence>
        {open && (
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-1/2 left-1/2 z-20 w-[clamp(110px,10vw,150px)] -translate-x-1/2"
          >
            {tool.screens.map((src, i) => (
              <motion.div
                key={src + i}
                className="absolute inset-x-0 bottom-0 aspect-[4/3] overflow-hidden rounded-xl bg-ink-2 shadow-[0_16px_36px_-10px_rgba(16,35,43,0.5)]"
                initial={{ opacity: 0, x: 0, y: 30, rotate: 0, scale: 0.7 }}
                animate={{ opacity: 1, ...fan[i], scale: 1 }}
                exit={{ opacity: 0, x: 0, y: 20, rotate: 0, scale: 0.8, transition: { duration: 0.2 } }}
                transition={{ type: "spring", stiffness: 380, damping: 26, delay: i * 0.03 }}
              >
                <Image src={src} alt="" fill sizes="150px" className="object-cover object-top" />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function ToolChips() {
  return (
    <ul className="flex flex-wrap gap-2 sm:gap-2.5">
      {tools.map((t) => (
        <Chip key={t.name} tool={t} />
      ))}
    </ul>
  );
}
