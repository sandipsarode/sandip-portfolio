"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "@phosphor-icons/react/ssr";

// Small "Copy" button beside the email address; says "Copied" for a moment.
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={() => navigator.clipboard?.writeText(email).then(() => setCopied(true), () => {})}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/15 px-3 py-1.5 text-[13px] font-semibold text-ink/75 transition-colors hover:border-ink hover:text-ink"
    >
      {copied ? <Check size={14} weight="bold" aria-hidden /> : <Copy size={14} weight="bold" aria-hidden />}
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
