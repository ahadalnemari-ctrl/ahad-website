import type { Metadata } from 'next';
import { ArrowLink } from '@/components/bits';
import { profile } from '@/content/profile';
import { pillars } from '@/content/pillars';
import { num, ui, type Lang } from '@/lib/i18n';

const copy = {
  title: { en: 'About Me', ar: 'عنّي' },
  lead: { en: 'A multidisciplinary path, one direction.', ar: 'مسار متعدد التخصصات، باتجاه واحد.' },
  who: { en: 'Who I am', ar: 'من أنا' },
  edu: { en: 'Education & professional development', ar: 'التعليم والتطوير المهني' },
  journey: { en: 'Professional journey', ar: 'رحلتي المهنية' },
  focus: { en: 'My interests', ar: 'اهتماماتي' },
  next: { en: 'See my projects', ar: 'اطّلع على مشاريعي' },
  connect: { en: 'Connect with me', ar: 'تواصل معي' },
};

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: copy.title[lang], alternates: { canonical: `/${lang}/about/`, languages: { en: '/en/about/', ar: '/ar/about/' } } };
}

export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const L = (o: { en: string; ar: string }) => o[lang];
  return (
    <>
      <section className="mx-auto max-w-[1280px] px-6 pb-16 pt-16 md:px-8">
        <p className="eyebrow">{L(copy.title)}</p>
        <div className="mt-5 flex flex-wrap items-end gap-12">
          <h1 className="display min-w-0 max-w-[980px] text-[44px] text-navy md:text-[72px]">{L(copy.lead)}</h1>
        </div>
      </section>

      <section className="border-t border-line px-6 py-16 md:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-wrap gap-12">
          <h2 className="eyebrow flex-[1_1_240px]">{L(copy.who)}</h2>
          <div className="min-w-0 max-w-[760px] flex-[999_1_560px]">
            {profile.about.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-[21px] font-medium leading-[1.6] text-navy' : 'mt-5 text-[17px] leading-[1.8] text-body'}>{L(p)}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sage px-6 py-16 md:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-wrap gap-12">
          <h2 className="eyebrow flex-[1_1_240px]">{L(copy.journey)}</h2>
          <ol className="min-w-0 max-w-[760px] flex-[999_1_560px] border-s-2 border-navy">
            {profile.timeline.map((t, i) => (
              <li key={i} className="relative ps-7 pb-7 last:pb-0">
                <span aria-hidden="true" className="absolute -start-[7px] top-2 h-3 w-3 rounded-full bg-navy" />
                {t.year && <p className="text-[13px] font-bold text-slate-deep">{lang === 'ar' ? t.year.replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]) : t.year}</p>}
                <p className="text-[18px] font-semibold text-navy">{L(t.title)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 py-16 md:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-wrap gap-12">
          <h2 className="eyebrow flex-[1_1_240px]">{L(copy.edu)}</h2>
          <ul className="flex min-w-0 max-w-[760px] flex-[999_1_560px] flex-wrap gap-2">
            {profile.foundations.map((f, i) => (
              <li key={i} className="border border-stone px-4 py-2.5 text-[15px] text-navy">{L(f)}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line px-6 py-16 md:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-wrap gap-12">
          <h2 className="eyebrow flex-[1_1_240px]">{L(copy.focus)}</h2>
          <ul className="grid min-w-0 max-w-[760px] flex-[999_1_560px] grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-x-8">
            {pillars.map((p, i) => (
              <li key={p.id} className="flex items-baseline gap-3 border-b border-line py-3.5">
                <span className="text-[12px] font-bold text-slate-deep">{num(i + 1, lang)}</span>
                <span className="flex-1 text-[16px] font-semibold text-navy">{p.name[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto mt-12 flex max-w-[1280px] flex-wrap gap-6">
          <ArrowLink href={`/${lang}/work/`} lang={lang}>{L(copy.next)}</ArrowLink>
          <ArrowLink href={`/${lang}/connect/`} lang={lang}>{L(copy.connect)}</ArrowLink>
        </div>
      </section>
    </>
  );
}
