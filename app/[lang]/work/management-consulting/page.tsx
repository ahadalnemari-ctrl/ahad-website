import type { Metadata } from 'next';
import { ArrowLink } from '@/components/bits';
import { Crumbs, ProjectCard, SectionLabel } from '@/components/consulting';
import { caseStudies, consultingIntro, consultingLabels as t } from '@/content/consulting';
import { projects } from '@/content/projects';
import { langs, ui, type Lang } from '@/lib/i18n';

export const dynamicParams = false;
export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: t.title[lang],
    description: consultingIntro[lang],
    alternates: { canonical: `/${lang}/work/management-consulting/`, languages: { en: '/en/work/management-consulting/', ar: '/ar/work/management-consulting/' } },
  };
}

export default async function ManagementConsulting({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const photo = projects.find((p) => p.slug === 'management-consulting')?.gallery?.[0];
  const collab = { en: 'Interested in collaborating in this area?', ar: 'مهتم بالتعاون في هذا المجال؟' };
  const touch = { en: 'Get in Touch', ar: 'تواصل معي' };

  return (
    <article className="mx-auto max-w-[1200px] px-6 pb-20 pt-10 md:px-8">
      <Crumbs lang={lang} trail={[
        { label: ui.nav.home[lang], href: `/${lang}/` },
        { label: ui.nav.work[lang], href: `/${lang}/work/` },
        { label: t.title[lang] },
      ]} />

      <header className="flex flex-wrap items-start gap-x-14 gap-y-8 border-b border-navy pb-10 pt-8">
        <div className="min-w-0 flex-[999_1_520px]">
          <h1 className="display text-[36px] text-navy md:text-[48px]" style={{ lineHeight: 1.15 }}>{t.title[lang]}</h1>
          <p className="mt-5 max-w-[760px] text-[18px] leading-[1.8] text-body">{consultingIntro[lang]}</p>
        </div>
        {photo && (
          <figure className="w-full max-w-[320px] flex-[1_1_260px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${photo.src}-800.webp`} srcSet={`${photo.src}-800.webp 800w, ${photo.src}-1600.webp ${Math.min(1600, photo.width)}w`} sizes="320px"
              width={photo.width} height={photo.height} alt={photo.alt[lang]} decoding="async" className="h-auto w-full" />
          </figure>
        )}
      </header>

      <section className="pt-10" aria-labelledby="cases">
        <SectionLabel id="cases">{t.selected[lang]}</SectionLabel>
        <ul className="mt-7 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((c) => (
            <li key={c.slug}><ProjectCard c={c} lang={lang} /></li>
          ))}
        </ul>
        <p className="mt-10 text-[13px] text-slate-deep">{t.confidential[lang]}</p>
      </section>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-navy pt-6">
        <p className="text-[17px] font-semibold text-navy">{collab[lang]}</p>
        <ArrowLink href={`/${lang}/connect/`} lang={lang}>{touch[lang]}</ArrowLink>
      </div>
    </article>
  );
}
