import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLink, PillarTags } from '@/components/bits';
import { Cover } from '@/components/Cover';
import { visibleProjects as projects, sectionTitles } from '@/content/projects';
import { allArticles } from '@/lib/articles';
import { langs, ui, type Lang } from '@/lib/i18n';

export const dynamicParams = false;
export function generateStaticParams() {
  return langs.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.name[lang],
    description: p.summary[lang],
    alternates: { canonical: `/${lang}/work/${slug}/`, languages: { en: `/en/work/${slug}/`, ar: `/ar/work/${slug}/` } },
  };
}

export default async function Project({ params }: { params: Promise<{ lang: Lang; slug: string }> }) {
  const { lang, slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const sections = Object.entries(p.sections ?? {}).filter(([, v]) => v);
  const complete = ['context', 'challenge', 'approach', 'outcomes'].every((k) => (p.sections as Record<string, unknown> | undefined)?.[k]);
  const related = allArticles().filter((a) => a.lang === lang && a.projects.includes(slug));
  const featuredProgram = { en: 'Featured program', ar: 'البرنامج المميّز' };

  return (
    <article className="mx-auto max-w-[1280px] px-6 pb-24 pt-12 md:px-8">
      <Link href={`/${lang}/work/`} className="inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold text-navy no-underline hover:underline">
        <span aria-hidden="true">{lang === 'ar' ? '→' : '←'}</span> {ui.backToWork[lang]}
      </Link>
      <header className="mt-6 flex flex-wrap items-end gap-10">
        <div className="min-w-0 flex-[999_1_520px]">
          <p className="eyebrow">{p.kind[lang]}{p.status ? ` · ${ui.status[p.status][lang]}` : ''}</p>
          <h1 className="display mt-4 text-[44px] text-navy md:text-[68px]">{p.name[lang]}</h1>
          <p className="mt-5 max-w-[680px] text-[19px] leading-[1.7] text-body">{p.summary[lang]}</p>
        </div>
        <div className="min-w-0 flex-[1_1_300px]">
          <p className="eyebrow mb-3">{ui.relatedPillars[lang]}</p>
          <PillarTags ids={p.pillars} lang={lang} />
        </div>
      </header>

      {(p.cover || p.visual) && (
        <div className="mt-12 border border-line">
          <Cover p={p} lang={lang} sizes="(min-width: 1280px) 1216px, 100vw" />
        </div>
      )}

      {p.program && (
        <div className="mt-10 bg-navy px-7 py-6 text-ivory">
          <p className="eyebrow !text-[#C9D3D4]">{featuredProgram[lang]}</p>
          <p className="mt-2 text-[22px] font-semibold">{p.program.name[lang]}</p>
          <p className="mt-2 max-w-[760px] text-[16px] leading-relaxed text-[#DCE3E4]">{p.program.description[lang]}</p>
        </div>
      )}

      <div className="mt-12 max-w-[820px]">
        {sections.map(([k, v]) => (
          <section key={k} className="border-t border-line py-7">
            <h2 className="eyebrow">{sectionTitles[k][lang]}</h2>
            <p className="mt-3 whitespace-pre-line text-[17px] leading-[1.8] text-charcoal">{v![lang]}</p>
          </section>
        ))}
        {!complete && (
          <p className="mt-4 border-s-[3px] border-slate bg-sage px-5 py-4 text-[15px] text-body">{ui.caseInProgress[lang]}</p>
        )}
        {p.links && p.links.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-4">
            {p.links.map((l) => (
              <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy">{l.label[lang]}</a></li>
            ))}
          </ul>
        )}
        {p.gallery && p.gallery.length > 0 && (
          <section className="mt-10 border-t border-line pt-7">
            <h2 className="eyebrow">{lang === 'ar' ? 'من الصور' : 'Gallery'}</h2>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {p.gallery.map((g) => (
                <figure key={g.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${g.src}-1600.webp`} srcSet={`${g.src}-800.webp 800w, ${g.src}-1600.webp ${Math.min(1600, g.width)}w`} sizes="(min-width: 640px) 50vw, 100vw"
                    width={g.width} height={g.height} alt={g.alt[lang]} loading="lazy" decoding="async" className="h-auto w-full" />
                  {g.caption && <figcaption className="mt-2 text-[14px] text-body">{g.caption[lang]}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}
        {related.length > 0 && (
          <section className="mt-10 border-t border-line pt-7">
            <h2 className="eyebrow">{ui.relatedArticles[lang]}</h2>
            <ul className="mt-3">
              {related.map((a) => (
                <li key={a.slug}><ArrowLink href={`/${lang}/blog/${a.slug}/`} lang={lang}>{a.title}</ArrowLink></li>
              ))}
            </ul>
          </section>
        )}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 bg-sage px-6 py-6">
          <p className="text-[17px] font-semibold text-navy">{lang === 'ar' ? 'مهتم بالتعاون في هذا المجال؟' : 'Interested in collaborating in this area?'}</p>
          <ArrowLink href={`/${lang}/connect/`} lang={lang}>{lang === 'ar' ? 'تواصل معي' : 'Get in Touch'}</ArrowLink>
        </div>
      </div>
    </article>
  );
}
