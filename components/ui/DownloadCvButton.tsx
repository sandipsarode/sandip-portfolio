import ArrowPillButton from "@/components/ui/ArrowPillButton";
import { site } from "@/content/site";

// The one Download CV button used across the site (home panel, navbar, about):
// label and arrow both roll downward on hover.
export default function DownloadCvButton({ size = "md", className = "" }: { size?: "sm" | "md"; className?: string }) {
  return <ArrowPillButton href={site.cv} label="Download CV" arrow="down" download size={size} className={className} />;
}
