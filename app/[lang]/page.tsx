import Link from 'next/link';
import { GroupIcon } from '@/components/AboutArt';
import { areasOfWork } from '@/content/about';
import { profile } from '@/content/profile';
import { visibleProjects } from '@/content/projects';
import { pillarById } from '@/content/pillars';
import { articles } from '@/lib/articles';
import { arrow, type Lang } from '@/lib/i18n';

const copy = {
  cta1: { en: 'Explore My Work', ar: 'استكشف أعمالي' },
  cta2: { en: 'Collaborate With Me', ar: 'تعاون معي' },
  more: { en: 'More About Me', ar: 'المزيد عنّي' },
  areas: { en: 'Areas of Work', ar: 'مجالات العمل' },
  work: { en: 'Selected Work', ar: 'مختارات من أعمالي' },
  workAll: { en: 'View All Work', ar: 'عرض جميع الأعمال' },
  insights: { en: 'Insights & Articles', ar: 'رؤى ومقالات' },
  insightsAll: { en: 'View All Articles', ar: 'عرض جميع المقالات' },
  collabTitle: { en: 'Let’s Work Together.', ar: 'لنعمل معاً.' },
  collabIntro: {
    en: 'I welcome professional opportunities and partnerships that contribute to developing ideas, systems, and meaningful initiatives.',
    ar: 'أرحب بفرص التعاون المهني والشراكات التي تسهم في تطوير الأفكار والمنظومات والمبادرات.',
  },
  collabCta: { en: 'Get in Touch', ar: 'تواصل معي' },
};

const collab = [
  { en: 'Professional & Consulting Opportunities', ar: 'الفرص المهنية والاستشارية' },
  { en: 'Partnerships & Initiative Development', ar: 'الشراكات وتطوير المبادرات' },
  { en: 'Workshops & Innovation Facilitation', ar: 'ورش العمل وتيسير الابتكار' },
  { en: 'Public Speaking & Professional Engagement', ar: 'الإلقاء والمشاركات المهنية' },
  { en: 'Mentoring & Empowerment', ar: 'الإرشاد والتمكين' },
  { en: 'Knowledge & Research Collaboration', ar: 'التعاون المعرفي والبحثي' },
];

// Subtle 24px line icons for the collaboration grid (same order as `collab`).
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const collabIcons = [
  <><rect x="4" y="8" width="16" height="12" {...S} /><path d="M9 8V5h6v3M4 13h16" {...S} /></>,
  <><circle cx="8" cy="12" r="4" {...S} /><circle cx="16" cy="12" r="4" {...S} /></>,
  <><rect x="3" y="4" width="18" height="12" {...S} /><path d="M8 20h8M12 16v4M8 10l3 2 5-4" {...S} /></>,
  <><rect x="9" y="3" width="6" height="11" rx="3" {...S} /><path d="M6 11a6 6 0 0 0 12 0M12 17v4" {...S} /></>,
  <><path d="M4 20l6-6M10 14V8h6" {...S} /><path d="M10 8l10-4-4 10" {...S} /></>,
  <><path d="M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z" {...S} /></>,
];

function ArrowText({ children, lang }: { children: React.ReactNode; lang: Lang }) {
  return <>{children} <span aria-hidden="true">{arrow(lang)}</span></>;
}

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const L = (o: { en: string; ar: string }) => o[lang];
  const work = visibleProjects.slice(0, 4);
  const latest = articles(lang).slice(0, 3);
  const { email, linkedin } = profile.contact;

  return (
    <>
      {/* HERO */}
      <section className="mx-auto max-w-[1280px] px-6 pb-16 pt-12 md:px-8 md:pb-20 md:pt-16">
        <div className="flex flex-wrap-reverse items-center gap-10 md:gap-14">
          <div className="min-w-0 flex-[999_1_520px]">
            <p className="text-[20px] font-bold text-navy md:text-[22px]">{L(profile.name)}</p>
            <h1 className="display mt-4 text-[40px] text-navy md:text-[56px]" style={lang === 'ar' ? { fontSize: 'clamp(32px, 3.6vw, 48px)' } : undefined}>
              {L(profile.headline)}
            </h1>
            <p className="mt-5 max-w-[620px] text-[17px] leading-[1.75] text-body md:text-[18px]">{L(profile.intro)}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={`/${lang}/work/`} className="inline-flex min-h-[52px] items-center gap-2.5 bg-navy px-6 text-[15px] font-semibold text-ivory no-underline hover:bg-[#0f2129]">
                <ArrowText lang={lang}>{L(copy.cta1)}</ArrowText>
              </Link>
              <Link href={`/${lang}/connect/`} className="inline-flex min-h-[52px] items-center border border-navy px-6 text-[15px] font-semibold text-navy no-underline hover:bg-sage">
                {L(copy.cta2)}
              </Link>
              <Link href={`/${lang}/about/`} className="inline-flex min-h-11 items-center px-2 text-[15px] font-semibold text-navy underline underline-offset-[6px] hover:text-slate-deep">
                {L(copy.more)}
              </Link>
            </div>
          </div>
          {profile.portrait && (
            <div className="w-full max-w-[220px] flex-[1_1_220px] md:max-w-[360px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.portrait} alt={L(profile.name)} width={1254} height={1254} fetchPriority="high" className="h-auto w-full" />
            </div>
          )}
        </div>
      </section>

      {/* AREAS OF WORK */}
      <section id="areas" className="border-t border-line px-6 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="display text-[30px] text-navy md:text-[40px]">{L(copy.areas)}</h2>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
            {areasOfWork.map((g) => (
              <div key={g.id} className="border-t-2 border-navy pt-6">
                <GroupIcon id={g.id} className="h-10 w-10 text-navy" />
                <h3 className="display mt-5 text-[26px] text-navy md:text-[28px]" style={{ lineHeight: 1.2 }}>{L(g.title)}</h3>
                <ul className="mt-4">
                  {g.items.map((it) => (
                    <li key={it.en} className="border-b border-line py-2.5 text-[16px] font-medium text-charcoal last:border-b-0">{L(it)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section id="work" className="bg-sage px-6 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-[30px] text-navy md:text-[40px]">{L(copy.work)}</h2>
            <Link href={`/${lang}/work/`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline-offset-[6px] hover:underline">
              <ArrowText lang={lang}>{L(copy.workAll)}</ArrowText>
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {work.map((p) => (
              <li key={p.slug}>
                <Link href={`/${lang}/work/${p.slug}/`} className="group flex h-full flex-col bg-ivory text-charcoal no-underline transition-shadow hover:shadow-[0_0_0_1px_#192F38]">
                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
                  ) : p.visual ? (
                    <span className="flex aspect-[16/9] w-full items-center justify-center border-b border-line bg-white p-10">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.visual} alt="" loading="lazy" className="max-h-[120px] w-auto max-w-[70%] object-contain" />
                    </span>
                  ) : (
                    <span aria-hidden="true" className="flex aspect-[16/9] w-full items-end border-b border-line bg-navy p-7">
                      <span className="display text-[34px] text-ivory md:text-[40px]" style={{ lineHeight: 1.1 }}>{L(p.name)}</span>
                    </span>
                  )}
                  <span className="flex flex-1 items-start justify-between gap-4 p-6">
                    <span>
                      <span className="block text-[20px] font-bold text-navy group-hover:underline group-hover:underline-offset-[5px]">{L(p.name)}</span>
                      <span className="mt-1.5 block text-[15px] leading-[1.6] text-body">{L(p.short ?? p.summary)}</span>
                    </span>
                    <span aria-hidden="true" className="mt-1 text-[18px] text-navy transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">{arrow(lang)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* INSIGHTS & ARTICLES: shown only when at least one article is published */}
      {latest.length > 0 && (
        <section className="px-6 py-16 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1280px]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="display text-[30px] text-navy md:text-[40px]">{L(copy.insights)}</h2>
              <Link href={`/${lang}/blog/`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline-offset-[6px] hover:underline">
                <ArrowText lang={lang}>{L(copy.insightsAll)}</ArrowText>
              </Link>
            </div>
            <ul className="mt-8 grid grid-cols-1 border-t border-navy md:grid-cols-3 md:gap-8 md:border-t-0">
              {latest.map((a) => (
                <li key={a.slug} className="border-b border-line md:border-b-0 md:border-t md:border-navy">
                  <Link href={`/${lang}/blog/${a.slug}/`} className="group flex h-full flex-col gap-2 py-6 text-charcoal no-underline">
                    <span className="text-[13px] text-slate-deep">{pillarById(a.pillar)?.name[lang]} · <time dateTime={a.date}>{a.date}</time></span>
                    <span className="display text-[24px] text-navy group-hover:underline" style={{ lineHeight: 1.3 }}>{a.title}</span>
                    {a.summary && <span className="text-[15px] leading-[1.6] text-body">{a.summary}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* OPPORTUNITIES FOR COLLABORATION */}
      <section className="on-dark bg-navy px-6 py-16 text-ivory md:px-8 md:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-[680px]">
              <h2 className="display text-[34px] text-ivory md:text-[48px]">{L(copy.collabTitle)}</h2>
              <p className="mt-4 text-[17px] leading-[1.7] text-[#DCE3E4]">{L(copy.collabIntro)}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href={`/${lang}/connect/`} className="inline-flex min-h-[52px] items-center gap-2.5 bg-ivory px-6 text-[15px] font-bold text-navy no-underline hover:bg-sage">
                <ArrowText lang={lang}>{L(copy.collabCta)}</ArrowText>
              </Link>
              {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center px-2 text-[14px] font-semibold text-ivory">LinkedIn</a>}
              {email && <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center px-2 text-[14px] font-semibold text-ivory">{email}</a>}
            </div>
          </div>
          <ul className="mt-10 grid grid-cols-1 border-t border-[#3E5560] sm:grid-cols-2 lg:grid-cols-3">
            {collab.map((c, i) => (
              <li key={c.en} className="flex items-center gap-4 border-b border-[#3E5560] py-5 sm:pe-6">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 flex-none text-[#9AB0B4]">{collabIcons[i]}</svg>
                <span className="text-[16px] font-medium">{L(c)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
