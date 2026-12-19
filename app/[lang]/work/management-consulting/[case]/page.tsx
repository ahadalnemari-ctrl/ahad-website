import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  CapabilityTags, ContributionBlock, Crumbs, DeliverableGrid, EditorialQuote, IconCircle, MetricStrip, RelatedProjects, SectionLabel,
} from '@/components/consulting';
import { caseStudies, consultingLabels as t } from '@/content/consulting';
import { langs, ui, type Lang } from '@/lib/i18n';

export const dynamicParams = false;
export function generateStaticParams() {
  return langs.flatMap((lang) => caseStudies.map((c) => ({ lang, case: c.slug })));
}

type P = { params: Promise<{ lang: Lang; case: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, case: slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  const path = `work/management-consulting/${slug}/`;
  return {
    title: c.title[lang],
    description: c.description[lang],
    alternates: { canonical: `/${lang}/${path}`, languages: { en: `/en/${path}`, ar: `/ar/${path}` } },
    openGraph: { type: 'article', title: c.title[lang], description: c.description[lang] },
  };
}

export default async function CaseStudyPage({ params }: P) {
  const { lang, case: slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();
  const others = caseStudies.filter((x) => x.slug !== slug);
  const Para = ({ items }: { items: { en: string; ar: string }[] }) => (
    <>{items.map((p) => <p key={p.en} className="mt-3 text-[17px] leading-[1.85] text-charcoal">{p[lang]}</p>)}</>
  );

  return (
    <article className="mx-auto max-w-[1064px] px-6 pb-20 pt-10 md:px-8">
      <Crumbs lang={lang} trail={[
        { label: ui.nav.home[lang], href: `/${lang}/` },
        { label: ui.nav.work[lang], href: `/${lang}/work/` },
        { label: t.title[lang], href: `/${lang}/work/management-consulting/` },
        { label: c.title[lang] },
      ]} />

      {/* Introduction */}
      <header className="border-b border-navy pb-9 pt-8">
        <div className="flex items-center gap-3">
          <IconCircle name={c.icon} size={40} />
          <p className="text-[14px] font-semibold text-slate-deep">{t.sector[lang]}: {c.sector[lang]}</p>
        </div>
        <h1 className="display mt-5 max-w-[860px] text-[34px] text-navy md:text-[46px]" style={{ lineHeight: 1.2 }}>{c.title[lang]}</h1>
        <p className="mt-4 max-w-[820px] text-[18px] leading-[1.8] text-body">{c.description[lang]}</p>
        <p className="mt-4 text-[14px] text-slate-deep"><span className="font-semibold">{t.focus[lang]}:</span> {c.focus[lang]}</p>
      </header>

      {/* Outcomes / deliverables (wider) */}
      <section className="pt-9" aria-labelledby="outcomes">
        <SectionLabel id="outcomes">{c.outcomesTitle[lang]}</SectionLabel>
        <div className="mt-5">
          {c.metrics && <MetricStrip items={c.metrics} lang={lang} note={c.outcomesNote} />}
          {c.deliverables && <DeliverableGrid items={c.deliverables} lang={lang} />}
        </div>
      </section>

      {/* Reading column */}
      <div className="max-w-[860px]">
        <section className="pt-10" aria-labelledby="context">
          <SectionLabel id="context">{t.context[lang]}</SectionLabel>
          <Para items={c.context} />
        </section>

        <section className="pt-10" aria-labelledby="role">
          <SectionLabel id="role">{t.role[lang]}</SectionLabel>
          <Para items={c.role} />
        </section>

        <section className="pt-10" aria-labelledby="contrib">
          <SectionLabel id="contrib">{t.contributions[lang]}</SectionLabel>
          <div className="mt-2">
            {c.contributions.map((x) => <ContributionBlock key={x.title.en} c={x} lang={lang} />)}
          </div>
        </section>

        <section className="border-t border-line pt-9" aria-labelledby="caps">
          <SectionLabel id="caps">{t.capabilities[lang]}</SectionLabel>
          <div className="mt-4"><CapabilityTags items={c.capabilities} lang={lang} /></div>
        </section>

        <section className="pt-12">
          <EditorialQuote text={c.quote} lang={lang} />
        </section>

        <div className="pt-12">
          <RelatedProjects items={others} lang={lang} />
        </div>
      </div>
    </article>
  );
}
