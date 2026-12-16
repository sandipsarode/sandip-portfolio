import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseHero from "@/components/case/CaseHero";
import DeepSections from "@/components/case/DeepSections";
import FactsRow from "@/components/case/FactsRow";
import HeroVisual from "@/components/case/HeroVisual";
import LiveSite from "@/components/case/LiveSite";
import MoreScreens from "@/components/case/MoreScreens";
import NextProject from "@/components/case/NextProject";
import ResultBand from "@/components/case/ResultBand";
import ShotPanel from "@/components/case/ShotPanel";
import Statement from "@/components/case/Statement";
import { wrap } from "@/components/case/layout";
import { caseStudies, getCaseStudy } from "@/content/work";
import JsonLd from "@/components/JsonLd";
import { caseStudyLd, pageMeta } from "@/lib/seo";

// The whole page (and the 404 decision) depends on the slug, so there is no
// slug-independent shell to prefetch; let this route render per navigation.
export const instant = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return pageMeta({
    title: study.showcase?.name ?? study.title,
    description: study.summary,
    path: `/work/${slug}`,
    ownImage: true,
  });
}

export default async function CaseStudyPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const study = getCaseStudy(slug);
  if (!study || !study.page || !study.showcase) notFound();

  const { page, showcase } = study;
  const index = caseStudies.findIndex((c) => c.slug === study.slug);
  const nextIndex = (index + 1) % caseStudies.length;
  const host = page.live.href ? new URL(page.live.href).host : undefined;
  const sections = study.sections.filter((s) => !page.skip?.includes(s.id));

  return (
    <article>
        <JsonLd data={caseStudyLd({
            name: showcase.name,
            description: study.summary,
            slug: study.slug,
            image: showcase.visual.main.src,
          })} />
        <CaseHero study={study} index={index} total={caseStudies.length} />
        <HeroVisual visual={showcase.visual} />
        <FactsRow meta={page.meta} />

        <Statement label="The brief" text={page.brief} />
        <div className={`${wrap} mt-14 lg:mt-20`}>
          <ShotPanel shot={page.briefShot} bg={showcase.visual.bg} url={host} />
        </div>

        <Statement label="My approach" text={page.approach}>
          <ul className="mt-8 flex flex-wrap gap-2">
            {study.tags.map((t) => (
              <li key={t} className="rounded-full border border-ink/20 px-3.5 py-1.5 text-[13px] font-medium text-ink/75">
                {t}
              </li>
            ))}
          </ul>
        </Statement>
        <div className={`${wrap} mt-14 lg:mt-20`}>
          <ShotPanel shot={page.approachShot} bg="#f1e3c8" url={host} align="left" />
        </div>

        <LiveSite live={page.live} />
        <ResultBand result={page.result} highlights={study.highlights} />
        <MoreScreens more={page.more} url={host} />
        <DeepSections sections={sections} />
        <NextProject study={caseStudies[nextIndex]} index={nextIndex} total={caseStudies.length} />
    </article>
  );
}
