import type { Metadata } from 'next';
import BlogList from '@/components/BlogList';
import { SectionHead } from '@/components/bits';
import { articles } from '@/lib/articles';
import { ui, type Lang } from '@/lib/i18n';

const copy = {
  title: { en: 'Perspectives and insights', ar: 'رؤى ووجهات نظر' },
  sub: {
    en: 'Evidence-informed articles, reflections and frameworks, organized by the eight pillars.',
    ar: 'مقالات مستنيرة بالأدلة، وتأملات، وأطر عمل، مصنّفة حسب الركائز الثماني.',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: ui.nav.blog[lang], alternates: { canonical: `/${lang}/blog/`, languages: { en: '/en/blog/', ar: '/ar/blog/' } } };
}

export default async function Blog({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const items = articles(lang).map(({ slug, title, summary, pillar, pillars, date, minutes, featured }) => ({ slug, title, summary, pillar, pillars, date, minutes, featured }));
  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-24 pt-16 md:px-8">
      <SectionHead kicker={ui.nav.blog[lang]} title={copy.title[lang]} sub={copy.sub[lang]} lang={lang} />
      {items.length === 0 ? (
        <p className="mt-10 max-w-[640px] border-s-[3px] border-navy bg-sage px-5 py-4 text-[16px] leading-relaxed text-body">{ui.noArticlesYet[lang]}</p>
      ) : (
        <BlogList items={items} lang={lang} />
      )}
    </section>
  );
}
