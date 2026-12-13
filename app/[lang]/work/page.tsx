import type { Metadata } from 'next';
import Link from 'next/link';
import { PillarTags, SectionHead } from '@/components/bits';
import { visibleProjects as projects } from '@/content/projects';
import { ui, type Lang } from '@/lib/i18n';

const copy = {
  title: { en: 'Projects', ar: 'مشاريع' },
  sub: {
    en: 'Initiatives I have founded, alongside innovation mentoring and facilitation, international representation, and speaking, hosting and voice-over.',
    ar: 'مبادرات أسّستها، إلى جانب الإرشاد والتيسير في الابتكار، والتمثيل الدولي، والإلقاء والتقديم والتعليق الصوتي.',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: ui.nav.work[lang], alternates: { canonical: `/${lang}/work/`, languages: { en: '/en/work/', ar: '/ar/work/' } } };
}

export default async function Work({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-24 pt-16 md:px-8">
      <SectionHead kicker={ui.nav.work[lang]} title={copy.title[lang]} sub={copy.sub[lang]} lang={lang} />
      <div className="mt-10 border-t border-navy">
        {projects.map((p) => (
          <Link key={p.slug} href={`/${lang}/work/${p.slug}/`} className="group flex flex-wrap items-start gap-x-8 gap-y-3 border-b border-line py-8 text-charcoal no-underline">
            <span className="flex min-w-0 flex-[1_1_320px] flex-col gap-1.5">
              <span className="eyebrow">{p.kind[lang]}{p.status ? ` · ${ui.status[p.status][lang]}` : ''}</span>
              <span className="display text-[34px] text-navy group-hover:underline group-hover:underline-offset-[5px]">{p.name[lang]}</span>
              <span className="text-[16px] leading-[1.65] text-body">{p.summary[lang]}</span>
            </span>
            <span className="min-w-0 flex-[1_1_260px]"><PillarTags ids={p.pillars} lang={lang} /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
