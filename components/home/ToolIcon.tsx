import { AmazonLogo, Database, MicrosoftExcelLogo } from "@phosphor-icons/react/ssr";
import { brandPaths } from "@/components/home/brand-icons";
import type { ToolIcon as ToolIconName } from "@/content/site";

// Monochrome tool logos for the chips. Excel and AWS come from Phosphor
// (Simple Icons no longer carries those brands); plain SQL has no brand, so it
// gets Phosphor's database icon; Mendix has no free logo set, so it gets a
// small "mx" monogram.
export default function ToolIcon({ name, size = 17 }: { name: ToolIconName; size?: number }) {
  if (name === "excel") return <MicrosoftExcelLogo size={size + 2} weight="fill" aria-hidden />;
  if (name === "aws") return <AmazonLogo size={size + 2} weight="bold" aria-hidden />;
  if (name === "sql") return <Database size={size + 1} weight="bold" aria-hidden />;
  if (name === "mendix")
    return (
      <span
        aria-hidden
        className="grid place-items-center rounded-[5px] bg-current"
        style={{ width: size, height: size }}
      >
        <span className="text-[9px] font-bold leading-none tracking-tight text-fg">mx</span>
      </span>
    );
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      <path d={brandPaths[name]} />
    </svg>
  );
}
