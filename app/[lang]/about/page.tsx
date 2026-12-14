import type { Metadata } from 'next';
import { AreaIcon, ExperienceGlyph } from '@/components/AboutArt';
import { PicturePlaceholder } from '@/components/bits';
import { aboutHero, aboutIntro, areasOfWork, countries, credentials, experiences, globalIntro, programs } from '@/content/about';
import { profile } from '@/content/profile';
import { ui, type Lang } from '@/lib/i18n';

const copy = {
  experiences: { en: 'Defining Experiences', ar: 'محطات شكّلت تجربتي' },
  credentials: { en: 'Education & Professional Credentials', ar: 'المؤهلات والاعتمادات المهنية' },
  programs: { en: 'Fellowships & Selected Programs', ar: 'الزمالات والبرامج النوعية' },
  global: { en: 'Global Engagement', ar: 'المشاركات الدولية' },
  areas: { en: 'Areas of Work', ar: 'مجالات العمل' },
  primary: { en: 'Primary area', ar: 'المجال الأساسي' },
  issuer: { en: 'Issuing organization', ar: 'جهة الإصدار' },
  basedOn: { en: 'Based on', ar: 'مبني على' },
  issued: { en: 'Issued', ar: 'تاريخ الإصدار' },
  details: { en: 'Details', ar: 'التفاصيل' },
  count: { en: '7 international engagements · 6 countries', ar: '٧ مشاركات دولية · ٦ دول' },
  riyadh: { en: 'Saudi Arabia', ar: 'السعودية' },
  portrait: { en: 'Portrait of Ahad Alnemari', ar: 'صورة عهد النمري' },
};

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: ui.nav.about[lang],
    description: aboutIntro[0][lang],
    alternates: { canonical: `/${lang}/about/`, languages: { en: '/en/about/', ar: '/ar/about/' } },
  };
}

function Head({ children }: { children: React.ReactNode }) {
  return <h2 className="display text-[32px] text-navy md:text-[44px]">{children}</h2>;
}

// Wordmark tile used until a verified logo file is added.
function Mark({ text, logo, alt, big }: { text: string; logo?: string; alt: string; big?: boolean }) {
  if (logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logo} alt={alt} loading="lazy" className={big ? 'h-[72px] w-auto max-w-[190px] object-contain' : 'h-14 w-auto max-w-[150px] object-contain'} />;
  }
  return (
    <span aria-hidden="true" className="inline-flex h-12 min-w-[72px] items-center justify-center border border-stone px-3 font-sans text-[14px] font-bold tracking-[0.06em] text-slate-deep">
      {text}
    </span>
  );
}

const C0 = -100, C1 = 125; // longitude range of the geography line
// Gulf countries sit close together: drop them under the line and spread them apart.
const NUDGE: Record<string, number> = { ae: -14, om: 14 };
const xOf = (lon: number) => ((lon - C0) / (C1 - C0)) * 100;

export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const L = (o: { en: string; ar: string }) => o[lang];
  const riyadhX = xOf(46.7);

  return (
    <>
      {/* HERO */}
      <section className="mx-auto max-w-[1280px] px-6 pb-20 pt-20 md:px-8 md:pb-28 md:pt-28">
        <p className="eyebrow">{ui.nav.about[lang]}</p>
        <h1 className="display mt-6 max-w-[1100px] text-[48px] text-navy md:text-[96px]" style={lang === 'ar' ? { fontSize: 'clamp(40px, 6vw, 76px)' } : undefined}>
          {L(aboutHero)}
        </h1>
      </section>

      {/* ABOUT + PORTRAIT */}
      <section className="border-t border-line px-6 py-20 md:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-start gap-12 md:gap-16">
          <div className="w-full max-w-[420px] flex-[1_1_300px]">
            {profile.portrait ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.portrait} alt={L(copy.portrait)} width={1254} height={1254} decoding="async" className="h-auto w-full" />
            ) : (
              <PicturePlaceholder label={L(copy.portrait)} className="aspect-[4/5] w-full" />
            )}
          </div>
          <div className="min-w-0 max-w-[680px] flex-[999_1_480px]">
            {aboutIntro.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-[20px] leading-[1.7] text-navy md:text-[21px]' : i === aboutIntro.length - 1 ? 'mt-6 text-[19px] font-semibold leading-[1.7] text-navy' : 'mt-6 text-[17px] leading-[1.85] text-body'}>
                {L(p)}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* DEFINING EXPERIENCES */}
      <section className="bg-sage px-6 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <Head>{L(copy.experiences)}</Head>
          <ol className="relative mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-6">
            {/* connecting line */}
            <span aria-hidden="true" className="absolute bottom-0 top-0 hidden w-px bg-slate/40 max-lg:block max-lg:start-[31px]" />
            <span aria-hidden="true" className="absolute start-[10%] end-[10%] top-[32px] hidden h-px bg-slate/40 lg:block" />
            {experiences.map((e) => (
              <li key={e.id} className="group relative flex gap-5 lg:flex-col lg:gap-0">
                <span className="relative z-10 flex h-16 w-16 flex-none items-center justify-center rounded-full border border-navy bg-ivory text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-ivory lg:mx-auto">
                  <ExperienceGlyph id={e.id} className="h-10 w-10" />
                </span>
                <div className="min-w-0 lg:mt-6 lg:text-center">
                  <p className="eyebrow">{L(e.area)}</p>
                  <h3 className="mt-2 text-[19px] font-bold leading-snug text-navy">{L(e.title)}</h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-body">{L(e.text)}</p>
                  {e.orgs && (
                    <ul className="mt-3 flex flex-wrap items-center gap-1.5 lg:justify-center">
                      {e.orgs.map((o) =>
                        o.logo ? (
                          <li key={o.name.en} className="px-1 py-1">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={o.logo} alt={L(o.name)} loading="lazy" className="h-12 w-auto" />
                          </li>
                        ) : (
                          <li key={o.name.en} className="border border-stone bg-ivory px-2.5 py-1 text-[12px] font-semibold text-navy">{L(o.name)}</li>
                        ),
                      )}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="px-6 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <Head>{L(copy.credentials)}</Head>
          <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {credentials.map((c) => (
              <li key={c.mark}>
                <details className="group h-full border border-line bg-white open:border-navy">
                  <summary className="flex cursor-pointer list-none items-center gap-5 p-5 [&::-webkit-details-marker]:hidden">
                    <Mark text={c.mark} logo={c.logo} alt={c.issuer ?? c.mark} />
                    <span className="min-w-0 flex-1 text-[16px] font-semibold leading-snug text-navy">{L(c.title)}</span>
                    <span className="flex-none text-[12px] font-semibold text-slate-deep">
                      {copy.details[lang]} <span aria-hidden="true" className="inline-block transition-transform group-open:rotate-180">▾</span>
                    </span>
                  </summary>
                  <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-t border-line px-5 py-4 text-[14px]">
                    <dt className="text-slate-deep">{lang === 'ar' ? 'المسمّى' : 'Title'}</dt><dd className="text-charcoal">{L(c.full)}</dd>
                    {c.issuer && (<><dt className="text-slate-deep">{L(copy.issuer)}</dt><dd className="text-charcoal" dir="ltr" style={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>{c.issuer}</dd></>)}
                    {c.basedOn && (<><dt className="text-slate-deep">{L(copy.basedOn)}</dt><dd className="text-charcoal" dir="ltr" style={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>{c.basedOn.join(' · ')}</dd></>)}
                    {c.issued && (<><dt className="text-slate-deep">{L(copy.issued)}</dt><dd className="text-charcoal">{L(c.issued)}</dd></>)}
                  </dl>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FELLOWSHIPS & PROGRAMS */}
      <section className="border-t border-line px-6 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <Head>{L(copy.programs)}</Head>
          <ul className="mt-10 grid grid-cols-2 border-s border-t border-line md:grid-cols-3">
            {programs.map((p) => (
              <li key={p.name} className="flex flex-col items-start gap-4 border-b border-e border-line p-6 md:p-8">
                <Mark text={p.mark} logo={p.logo} alt={p.name} big />
                <span>
                  <span className="block text-[15px] font-semibold leading-snug text-navy" lang="en" dir="ltr" style={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>{p.name}</span>
                  {lang === 'ar' && <span className="mt-1 block text-[13px] leading-snug text-slate-deep">{p.ar}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GLOBAL ENGAGEMENT */}
      <section className="on-dark bg-navy px-6 py-20 text-ivory md:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[720px]">
              <h2 className="display text-[32px] text-ivory md:text-[44px]">{L(copy.global)}</h2>
              <p className="mt-4 text-[17px] leading-[1.75] text-[#DCE3E4]">{L(globalIntro)}</p>
            </div>
            <p className="text-[13px] font-semibold text-[#C9D3D4]">{L(copy.count)}</p>
          </div>

          {/* Geographic line: west to east, with Riyadh as the point of departure */}
          <div dir="ltr" aria-hidden="true" className="relative mt-14 hidden h-[150px] md:block">
            <svg viewBox="0 0 1000 150" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none">
              <line x1="0" y1="120" x2="1000" y2="120" stroke="#4F6266" strokeDasharray="2 6" />
              {countries.map((c) => {
                const x1 = riyadhX * 10, x2 = xOf(c.lon) * 10;
                const h = Math.min(100, 30 + Math.abs(x2 - x1) * 0.18);
                return <path key={c.code} d={`M${x1} 120 Q${(x1 + x2) / 2} ${120 - h * 2} ${x2} 120`} stroke="#9AB0B4" strokeWidth="1" vectorEffect="non-scaling-stroke" />;
              })}
            </svg>
            <span className="absolute top-[88px] flex -translate-x-1/2 flex-col items-center" style={{ left: `${riyadhX}%` }}>
              <span className="whitespace-nowrap text-[11px] font-semibold text-[#C9D3D4]">{L(copy.riyadh)}</span>
              <span className="mt-1.5 block h-4 w-4 rounded-full bg-ivory" />
            </span>
            {countries.map((c) => (
              <span key={c.code} className="absolute -translate-x-1/2" style={{ left: `${xOf(c.lon)}%`, top: NUDGE[c.code] ? 128 : 111, marginLeft: NUDGE[c.code] ?? 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/flags/${c.code}.svg`} alt="" width={24} height={18} className="block h-[18px] w-6 border border-[#4F6266] object-cover" />
              </span>
            ))}
          </div>

          <ul className="mt-12 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {countries.map((c) => (
              <li key={c.code} className="flex gap-4 border-t border-[#3E5560] py-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/flags/${c.code}.svg`} alt={L(c.name)} width={40} height={30} loading="lazy" className="mt-1 h-[30px] w-10 flex-none border border-[#4F6266] object-cover" />
                <div>
                  <p className="text-[16px] font-bold">{L(c.name)}</p>
                  <ul className="mt-1.5 flex flex-col gap-1">
                    {c.programs.map((p) => (
                      <li key={p} className="text-[14px] leading-snug text-[#DCE3E4]" lang="en" dir="ltr" style={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* AREAS OF WORK */}
      <section className="px-6 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1280px]">
          <Head>{L(copy.areas)}</Head>
          <ul className="mt-10 grid grid-cols-2 border-s border-t border-line md:grid-cols-3">
            {areasOfWork.map((a, i) => (
              <li key={a.en} className={`flex flex-col justify-between gap-6 border-b border-e border-line p-6 ${i === 0 ? 'col-span-2 bg-navy text-ivory md:col-span-1 md:row-span-2 md:p-8' : 'text-navy max-md:last:col-span-2'}`}>
                <AreaIcon i={i} className={i === 0 ? 'h-12 w-12 text-ivory' : 'h-7 w-7 text-slate'} />
                <div>
                  {i === 0 && <p className="eyebrow !text-[#C9D3D4]">{L(copy.primary)}</p>}
                  <p className={i === 0 ? 'display mt-2 text-[32px] md:text-[40px]' : 'text-[16px] font-semibold leading-snug'} style={i === 0 ? { lineHeight: 1.15 } : undefined}>{L(a)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
