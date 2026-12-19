import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLink } from '@/components/bits';
import { visibleProjects as projects, sectionTitles } from '@/content/projects';
import { allArticles } from '@/lib/articles';
import { langs, ui, type Lang } from '@/lib/i18n';

export const dynamicParams = false;
export function generateStaticParams() {
  // Management Consulting has its own pages under work/management-consulting/.
  return langs.flatMap((lang) => projects.filter((p) => p.slug !== 'management-consulting').map((p) => ({ lang, slug: p.slug })));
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

/** One editorial row: heading in a narrow column, content beside it (stacked on mobile). */
function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-1 gap-3 border-b border-line py-8 md:grid-cols-[220px_1fr] md:gap-10">
      <h2 className="text-[15px] font-bold text-navy md:pt-1">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default async function Project({ params }: { params: Promise<{ lang: Lang; slug: string }> }) {
  const { lang, slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const sections = Object.entries(p.sections ?? {}).filter(([, v]) => v);
  const complete = ['context', 'challenge', 'approach', 'outcomes'].every((k) => (p.sections as Record<string, unknown> | undefined)?.[k]);
  const related = allArticles().filter((a) => a.lang === lang && a.projects.includes(slug));
  const t = {
    program: { en: 'Featured program', ar: 'البرنامج المميّز' },
    gallery: { en: 'Photographs', ar: 'صور' },
    links: { en: 'Links', ar: 'روابط' },
    collab: { en: 'Interested in collaborating in this area?', ar: 'مهتم بالتعاون في هذا المجال؟' },
    touch: { en: 'Get in Touch', ar: 'تواصل معي' },
  };
  const sep = lang === 'ar' ? '‹' : '›';

  return (
    <article className="mx-auto max-w-[1064px] px-6 pb-20 pt-10 md:px-8">
      {/* Breadcrumb */}
      <nav aria-label={lang === 'ar' ? 'مسار التنقل' : 'Breadcrumb'}>
        <ol className="flex flex-wrap items-center gap-2 text-[14px] text-slate-deep">
          <li><Link href={`/${lang}/`} className="text-slate-deep no-underline hover:text-navy hover:underline">{lang === 'ar' ? 'الرئيسية' : 'Home'}</Link></li>
          <li aria-hidden="true">{sep}</li>
          <li><Link href={`/${lang}/work/`} className="text-slate-deep no-underline hover:text-navy hover:underline">{ui.nav.work[lang]}</Link></li>
          <li aria-hidden="true">{sep}</li>
          <li aria-current="page" className="font-semibold text-navy">{p.name[lang]}</li>
        </ol>
      </nav>

      {/* Introduction */}
      <header className="border-b border-navy pb-9 pt-8">
        <div className="flex items-center gap-5">
          {p.visual && (
            // Small official logo beside the title (HealthPath, Saudi Youth Opportunities); never a cover.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.visual} alt="" width={160} height={64} className="h-11 w-auto max-w-[150px] flex-none object-contain md:h-14" />
          )}
          <h1 className="display text-[36px] text-navy md:text-[48px]" style={{ lineHeight: 1.15 }}>{p.name[lang]}</h1>
        </div>
        {p.status && <p className="mt-3 text-[14px] text-slate-deep">{ui.status[p.status][lang]}</p>}
        <p className="mt-5 max-w-[760px] text-[18px] leading-[1.75] text-body">{p.summary[lang]}</p>
      </header>

      {/* Main content */}
      <div>
        {p.program && (
          <Row title={t.program[lang]}>
            <p className="text-[19px] font-semibold text-navy">{p.program.name[lang]}</p>
            <p className="mt-2 text-[16px] leading-[1.8] text-charcoal">{p.program.description[lang]}</p>
          </Row>
        )}

        {sections.map(([k, v]) => (
          <Row key={k} title={sectionTitles[k][lang]}>
            <p className="whitespace-pre-line text-[16px] leading-[1.85] text-charcoal">{v![lang]}</p>
          </Row>
        ))}

        {p.gallery && p.gallery.length > 0 && (
          <Row title={t.gallery[lang]}>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {p.gallery.map((g) => (
                <figure key={g.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${g.src}-1600.webp`} srcSet={`${g.src}-800.webp 800w, ${g.src}-1600.webp ${Math.min(1600, g.width)}w`} sizes="(min-width: 640px) 40vw, 100vw"
                    width={g.width} height={g.height} alt={g.alt[lang]} loading="lazy" decoding="async" className="h-auto w-full" />
                  {g.caption && <figcaption className="mt-2 text-[14px] text-body">{g.caption[lang]}</figcaption>}
                </figure>
              ))}
            </div>
          </Row>
        )}

        {p.links && p.links.length > 0 && (
          <Row title={t.links[lang]}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {p.links.map((l) => (
                <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy">{l.label[lang]}</a></li>
              ))}
            </ul>
          </Row>
        )}

        {related.length > 0 && (
          <Row title={ui.relatedArticles[lang]}>
            <ul>
              {related.map((a) => (
                <li key={a.slug}><ArrowLink href={`/${lang}/blog/${a.slug}/`} lang={lang}>{a.title}</ArrowLink></li>
              ))}
            </ul>
          </Row>
        )}

        {!complete && <p className="pt-6 text-[14px] text-slate-deep">{ui.caseInProgress[lang]}</p>}

        {/* Collaboration link */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-navy pt-6">
          <p className="text-[17px] font-semibold text-navy">{t.collab[lang]}</p>
          <ArrowLink href={`/${lang}/connect/`} lang={lang}>{t.touch[lang]}</ArrowLink>
        </div>
      </div>
    </article>
  );
}
