import Image from "next/image";
import RevealLine from "@/components/home/RevealLine";
import ToolChips from "@/components/home/ToolChips";
import { about } from "@/content/site";
import { mono, split, wrap } from "@/components/case/layout";

// "Workshop to go-live": the heading and a portrait pinned on the left, the
// story on the right, then the tech stack as grouped chips.
export default function AboutStory() {
  const { story } = about;
  return (
    <section className={`${wrap} mt-28 lg:mt-44`} aria-labelledby="story-heading">
      <div className={split}>
        <div>
          <div className="lg:sticky lg:top-28">
            <h2
              id="story-heading"
              className="font-heading text-[clamp(2.4rem,4.6vw,4.75rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-ink"
            >
              <RevealLine text={story.heading} />
            </h2>
            <div className="relative mt-8 aspect-[4/5] max-w-[22rem] overflow-hidden rounded-[1.25rem] bg-[#e9e1d4]">
              <Image
                src={story.photo.src}
                alt={story.photo.alt}
                fill
                placeholder="blur"
                sizes="22rem"
                className="object-cover object-[50%_30%]"
              />
            </div>
          </div>
        </div>

        <div>
          <p className="max-w-[30ch] font-heading text-[clamp(1.45rem,2.3vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.03em] text-ink">
            {story.lead}
          </p>
          <div className="mt-8 max-w-[60ch] space-y-5 text-[1.05rem] leading-relaxed text-ink/70">
            {story.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <p className={`${mono} mt-14`}>{story.toolsLabel}</p>
          <div className="mt-5 border-t border-ink pt-6">
            <ToolChips compact />
          </div>
        </div>
      </div>
    </section>
  );
}
