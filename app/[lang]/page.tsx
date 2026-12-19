import Link from 'next/link';
import { GroupIcon } from '@/components/AboutArt';
import { BriefcaseBusiness, HeartPulse, Mic, Users, type LucideIcon } from 'lucide-react';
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
};

// One outline icon per portfolio item (Lucide, same size and stroke for all).
const workIcons: Record<string, LucideIcon> = {
  'management-consulting': BriefcaseBusiness,
  healthpath: HeartPulse,
  'saudi-youth-opportunities': Users,
  'professional-engagement': Mic,
};

function ArrowText({ children, lang }: { children: React.ReactNode; lang: Lang }) {
  return <>{children} <span aria-hidden="true">{arrow(lang)}</span></>;
}

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const L = (o: { en: string; ar: string }) => o[lang];
  const work = visibleProjects.slice(0, 4);
  const latest = articles(lang).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="mx-auto max-w-[1200px] px-6 pb-12 pt-10 md:px-8 md:pb-14 md:pt-12">
        <div className="flex flex-wrap-reverse items-center gap-10 md:gap-14">
          <div className="min-w-0 flex-[999_1_520px]">
            <p className="text-[22px] font-bold text-navy md:text-[26px]">{L(profile.name)}</p>
            <h1 className="display mt-3 text-[34px] text-navy md:text-[46px]" style={{ lineHeight: 1.15 }}>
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
            <div className="w-full max-w-[200px] flex-[1_1_200px] md:max-w-[300px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.portrait} alt={L(profile.name)} width={1254} height={1254} fetchPriority="high" className="h-auto w-full" />
            </div>
          )}
        </div>
      </section>

      {/* AREAS OF WORK */}
      <section id="areas" className="border-t border-line px-6 py-12 md:px-8 md:py-14">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="display text-[30px] text-navy md:text-[40px]">{L(copy.areas)}</h2>
          <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-3">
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
      <section id="work" className="border-t border-line px-6 py-12 md:px-8 md:py-14">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-[30px] text-navy md:text-[40px]">{L(copy.work)}</h2>
            <Link href={`/${lang}/work/`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline-offset-[6px] hover:underline">
              <ArrowText lang={lang}>{L(copy.workAll)}</ArrowText>
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 xl:grid-cols-4">
            {work.map((p) => {
              const Icon = workIcons[p.slug];
              return (
                <li key={p.slug}>
                  <Link href={`/${lang}/work/${p.slug}/`} className="group block text-charcoal no-underline">
                    <span className="flex h-[110px] items-center justify-center bg-sage transition-colors group-hover:bg-[#DCE0DA]">
                      {Icon && <Icon aria-hidden="true" size={36} strokeWidth={1.5} color="#192F38" />}
                    </span>
                    <span className="mt-4 flex items-start justify-between gap-3">
                      <span className="min-w-0">
                        <span className="block text-[16px] font-bold text-navy group-hover:underline group-hover:underline-offset-[5px] sm:text-[18px]">{L(p.name)}</span>
                        <span className="mt-1 block text-[13px] leading-[1.6] text-body sm:text-[14px]">{L(p.short ?? p.summary)}</span>
                      </span>
                      <span aria-hidden="true" className="mt-1 hidden text-[16px] text-slate-deep transition-transform group-hover:translate-x-1 group-hover:text-navy sm:inline rtl:group-hover:-translate-x-1">{arrow(lang)}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* INSIGHTS & ARTICLES: shown only when at least one article is published */}
      {latest.length > 0 && (
        <section className="border-t border-line px-6 py-12 md:px-8 md:py-14">
          <div className="mx-auto max-w-[1200px]">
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

    </>
  );
}
