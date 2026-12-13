import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLink, PillarTags } from '@/components/bits';
import ShareLinks from '@/components/ShareLinks';
import { visibleProjects as projects } from '@/content/projects';
import { profile } from '@/content/profile';
import { pillarById } from '@/content/pillars';
import { allArticles, article, articles } from '@/lib/articles';
import { langs, other, ui, type Lang } from '@/lib/i18n';

export const dynamicParams = false;
// Every article slug gets a page in both languages; the missing language shows a pointer to the other.
export function generateStaticParams() {
  const slugs = [...new Set(allArticles().map((a) => a.slug))];
  // Static export needs at least one path; with no articles yet this placeholder renders the 404 page.
  if (slugs.length === 0) slugs.push('coming-soon');
  return langs.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const a = article(lang, slug);
  if (!a) return { robots: { index: false } };
  const languages: Record<string, string> = { [lang]: `/${lang}/blog/${slug}/` };
  if (article(other(lang), slug)) languages[other(lang)] = `/${other(lang)}/blog/${slug}/`;
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: `/${lang}/blog/${slug}/`, languages },
    openGraph: { type: 'article', title: a.title, description: a.summary, publishedTime: a.date },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ lang: Lang; slug: string }> }) {
  const { lang, slug } = await params;
  const a = article(lang, slug);
  if (!a) {
    const alt = article(other(lang), slug);
    if (!alt) notFound();
    return (
      <section className="mx-auto max-w-[760px] px-6 py-24 md:px-8">
        <p className="text-[18px] text-body">{lang === 'ar' ? 'هذه المقالة متاحة بالإنجليزية فقط حالياً.' : 'This article is currently available in Arabic only.'}</p>
        <ArrowLink href={`/${other(lang)}/blog/${slug}/`} lang={lang}>{alt.title}</ArrowLink>
      </section>
    );
  }
  const related = articles(lang).filter((x) => x.slug !== slug && (x.pillar === a.pillar || x.pillars.includes(a.pillar))).slice(0, 3);
  const relatedWork = projects.filter((p) => a.projects.includes(p.slug));
  const url = `${profile.siteUrl}/${lang}/blog/${slug}/`;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.summary,
    datePublished: a.date, inLanguage: lang, author: { '@type': 'Person', name: profile.name[lang] }, url,
  };

  return (
    <article className="mx-auto max-w-[1180px] px-6 pb-24 pt-12 md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href={`/${lang}/blog/`} className="inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold text-navy no-underline hover:underline">
        <span aria-hidden="true">{lang === 'ar' ? '→' : '←'}</span> {ui.backToBlog[lang]}
      </Link>
      <header className="mt-6 max-w-[860px]">
        <p className="eyebrow">{pillarById(a.pillar).name[lang]}{a.type ? ` · ${a.type}` : ''}</p>
        <h1 className="display mt-4 text-[40px] text-navy md:text-[60px]">{a.title}</h1>
        {a.summary && <p className="mt-5 text-[20px] leading-[1.6] text-body">{a.summary}</p>}
        <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 border-y border-line py-3 text-[14px] text-slate-deep">
          <span>{profile.name[lang]}</span>
          <time dateTime={a.date}>{a.date}</time>
          <span>{a.minutes} {ui.minRead[lang]}</span>
        </p>
      </header>

      <div className="mt-10 flex flex-wrap items-start gap-12">
        <div className="prose-a min-w-0 max-w-[720px] flex-[999_1_560px]" dangerouslySetInnerHTML={{ __html: a.html }} />
        <aside className="min-w-0 flex-[1_1_240px] lg:sticky lg:top-6">
          {a.toc.length > 1 && (
            <nav aria-label={ui.contents[lang]} className="border-t-[3px] border-navy pt-4">
              <p className="eyebrow">{ui.contents[lang]}</p>
              <ol className="mt-3 flex flex-col gap-2 text-[14px]">
                {a.toc.map((h) => (
                  <li key={h.id}><a href={`#${h.id}`} className="text-navy no-underline hover:underline">{h.text}</a></li>
                ))}
              </ol>
            </nav>
          )}
          <div className="mt-8">
            <p className="eyebrow mb-3">{ui.relatedPillars[lang]}</p>
            <PillarTags ids={[a.pillar, ...a.pillars.filter((p) => p !== a.pillar)]} lang={lang} />
          </div>
          <div className="mt-8">
            <p className="eyebrow mb-3">{ui.share[lang]}</p>
            <ShareLinks url={url} title={a.title} />
          </div>
        </aside>
      </div>

      <div className="mt-14 max-w-[720px]">
        {a.references.length > 0 && (
          <section className="border-t border-line pt-7">
            <h2 className="eyebrow">{ui.references[lang]}</h2>
            <ol className="mt-4 list-decimal ps-5 text-[14px] leading-[1.7] text-body">
              {a.references.map((r, i) => <li key={i} className="mt-1.5 break-words">{r}</li>)}
            </ol>
          </section>
        )}
        {relatedWork.length > 0 && (
          <section className="mt-10 border-t border-line pt-7">
            <h2 className="eyebrow">{ui.relatedWork[lang]}</h2>
            <ul>{relatedWork.map((p) => <li key={p.slug}><ArrowLink href={`/${lang}/work/${p.slug}/`} lang={lang}>{p.name[lang]}</ArrowLink></li>)}</ul>
          </section>
        )}
        {related.length > 0 && (
          <section className="mt-10 border-t border-line pt-7">
            <h2 className="eyebrow">{ui.relatedArticles[lang]}</h2>
            <ul>{related.map((x) => <li key={x.slug}><ArrowLink href={`/${lang}/blog/${x.slug}/`} lang={lang}>{x.title}</ArrowLink></li>)}</ul>
          </section>
        )}
      </div>
    </article>
  );
}
