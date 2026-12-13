import Link from 'next/link';
import { ArrowLink, PicturePlaceholder, PillarTags, SectionHead } from '@/components/bits';
import { connectAreas, profile } from '@/content/profile';
import { visibleProjects } from '@/content/projects';
import { pillars, pillarById } from '@/content/pillars';
import { articles } from '@/lib/articles';
import { arrow, num, ui, type Lang } from '@/lib/i18n';

const copy = {
  cta1: { en: 'See my projects', ar: 'اطّلع على مشاريعي' },
  cta2: { en: 'Connect with me', ar: 'تواصل معي' },
  aboutTitle: { en: 'A multidisciplinary path, one direction.', ar: 'مسار متعدد التخصصات، باتجاه واحد.' },
  foundations: { en: 'Foundations', ar: 'الأسس' },
  aboutLink: { en: 'Read the full story', ar: 'اقرأ القصة كاملة' },
  interestsTitle: { en: 'Areas of interest', ar: 'مجالات الاهتمام' },
  interestsSub: {
    en: 'The areas that connect my background in medicine, consulting and initiative building, from established practice to fields I am actively developing.',
    ar: 'المجالات التي تربط خلفيتي في الطب والاستشارات وبناء المبادرات، من الممارسة الراسخة إلى مجالات أعمل على تطويرها.',
  },
  workTitle: { en: 'Projects', ar: 'مشاريع' },
  workSub: {
    en: 'Initiatives I have founded, alongside innovation mentoring and facilitation, international representation, and speaking, hosting and voice-over.',
    ar: 'مبادرات أسّستها، إلى جانب الإرشاد والتيسير في الابتكار، والتمثيل الدولي، والإلقاء والتقديم والتعليق الصوتي.',
  },
  workAll: { en: 'All projects', ar: 'كل المشاريع' },
  featuredProgram: { en: 'Featured program', ar: 'البرنامج المميّز' },
  blogTitle: { en: 'Perspectives and insights', ar: 'رؤى ووجهات نظر' },
  blogAll: { en: 'All articles', ar: 'كل المقالات' },
  connectTitle: { en: 'Let’s connect ideas and create meaningful impact.', ar: 'لنربط الأفكار ونصنع أثراً حقيقياً.' },
  connectSub: {
    en: 'I am interested in meaningful collaborations that bring together knowledge, innovation, human-centered thinking and practical execution.',
    ar: 'يهمّني التعاون الذي يجمع المعرفة والابتكار والتفكير المتمحور حول الإنسان والتنفيذ العملي.',
  },
};

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const L = (o: { en: string; ar: string }) => o[lang];
  const latest = articles(lang).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="mx-auto max-w-[1280px] px-6 pb-20 pt-14 md:px-8 md:pt-20">
        <div>
          <div className="max-w-[980px]">
            <p className="eyebrow flex items-center gap-3"><span aria-hidden="true" className="h-px w-8 bg-slate-deep" />{L(profile.name)}</p>
            <h1 className="display mt-5 text-[46px] text-navy md:text-[clamp(52px,6.4vw,92px)]" style={lang === 'ar' ? { fontSize: 'clamp(34px,4.4vw,60px)' } : undefined}>
              {L(profile.headline.a)} <span className="em-italic italic text-slate-deep">{L(profile.headline.b)}</span>
            </h1>
            <p className="mt-7 max-w-[600px] text-[18px] leading-[1.7] text-body">{L(profile.intro)}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={`/${lang}/work/`} className="inline-flex min-h-[52px] items-center gap-2.5 bg-navy px-6 text-[15px] font-semibold text-ivory no-underline hover:bg-[#0f2129]">
                {L(copy.cta1)} <span aria-hidden="true">{arrow(lang)}</span>
              </Link>
              <Link href={`/${lang}/connect/`} className="inline-flex min-h-[52px] items-center border border-navy px-6 text-[15px] font-semibold text-navy no-underline hover:bg-sage">
                {L(copy.cta2)}
              </Link>
            </div>
          </div>
        </div>
        <ol className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] border-t border-navy">
          {profile.verbs.map((v, i) => (
            <li key={i} className="flex items-baseline gap-3.5 pe-5 pt-5">
              <span className="text-[12px] font-bold text-slate-deep">{num(i + 1, lang)}</span>
              <span className="display text-[24px] text-navy" style={{ lineHeight: 1.3 }}>{L(v)}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* 01 ABOUT */}
      <section id="about" className="bg-sage px-6 py-24 md:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-wrap gap-14">
          <div className="flex-[1_1_300px]">
            <SectionHead n={1} kicker={ui.nav.about[lang]} title={L(copy.aboutTitle)} lang={lang} />
          </div>
          <div className="min-w-0 max-w-[760px] flex-[999_1_560px]">
            <p className="text-[20px] font-medium leading-[1.65] text-navy">{L(profile.about[0])}</p>
            {profile.about.slice(1).map((p, i) => (
              <p key={i} className="mt-4 text-[17px] leading-[1.75] text-body">{L(p)}</p>
            ))}
            <p className="eyebrow mt-7">{L(copy.foundations)}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {profile.foundations.map((f, i) => (
                <li key={i} className="border border-stone bg-ivory px-3.5 py-2 text-[14px] text-navy">{L(f)}</li>
              ))}
            </ul>
            <ArrowLink href={`/${lang}/about/`} lang={lang}>{L(copy.aboutLink)}</ArrowLink>
          </div>
        </div>
      </section>

      {/* 02 INTERESTS */}
      <section id="interests" className="mx-auto max-w-[1280px] px-6 py-24 md:px-8">
        <SectionHead n={2} kicker={ui.nav.interests[lang]} title={L(copy.interestsTitle)} sub={L(copy.interestsSub)} lang={lang} />
        <ul className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(270px,1fr))] border-s border-t border-line">
          {pillars.map((p, i) => (
            <li key={p.id} className="flex flex-col gap-3 border-b border-e border-line p-6">
              <span className="font-serif text-[30px] leading-none text-slate">{num(i + 1, lang)}</span>
              <h3 className="text-[18px] font-bold leading-snug text-navy">{p.name[lang]}</h3>
              <p className="text-[14px] leading-[1.65] text-body">{p.description[lang]}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 03 WORK */}
      <section id="work" className="border-t border-line px-6 py-24 md:px-8">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHead n={3} kicker={ui.nav.work[lang]} title={L(copy.workTitle)} sub={L(copy.workSub)} lang={lang} />
                      </div>
          {visibleProjects.filter((p) => p.featured).map((p) => (
            <article key={p.slug} className="mt-10 flex flex-wrap gap-10 border border-line bg-white p-6 md:p-8">
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image} alt="" className="aspect-[4/3] min-w-0 flex-[1_1_360px] object-cover" />
              ) : (
                <PicturePlaceholder label={L(p.name) + (lang === 'ar' ? ' — صورة' : ' — photograph')} className="aspect-[4/3] min-w-0 flex-[1_1_360px]" />
              )}
              <div className="min-w-0 flex-[1_1_380px]">
                <p className="eyebrow">{L(p.kind)}{p.status ? ` · ${ui.status[p.status][lang]}` : ''}</p>
                <h3 className="display mt-3 text-[42px] text-navy">{L(p.name)}</h3>
                <p className="mt-3 text-[16px] leading-[1.7] text-body">{L(p.summary)}</p>
                {p.program && (
                  <div className="mt-5 bg-navy px-5 py-4 text-ivory">
                    <p className="eyebrow !text-[11px] !text-[#C9D3D4]">{L(copy.featuredProgram)}</p>
                    <p className="mt-1.5 text-[18px] font-semibold">{L(p.program.name)}</p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#DCE3E4]">{L(p.program.description)}</p>
                  </div>
                )}
                <div className="mt-5"><PillarTags ids={p.pillars} lang={lang} /></div>
                <ArrowLink href={`/${lang}/work/${p.slug}/`} lang={lang}>{ui.readCase[lang]}</ArrowLink>
              </div>
            </article>
          ))}
          <div className="mt-6 border-t border-navy">
            {visibleProjects.filter((p) => !p.featured).map((p) => (
              <Link key={p.slug} href={`/${lang}/work/${p.slug}/`} className="group flex flex-wrap items-start gap-x-8 gap-y-3 border-b border-line py-6 text-charcoal no-underline">
                <span className="flex min-w-0 flex-[1_1_320px] flex-col gap-1.5">
                  <span className="eyebrow">{L(p.kind)}</span>
                  <span className="display text-[28px] text-navy group-hover:underline group-hover:underline-offset-[5px]">{L(p.name)}</span>
                  <span className="text-[15px] leading-[1.65] text-body">{L(p.summary)}</span>
                </span>
                <span className="min-w-0 flex-[1_1_240px]"><PillarTags ids={p.pillars} lang={lang} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 04 BLOG */}
      <section id="blog" className="bg-sage px-6 py-24 md:px-8">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHead n={4} kicker={ui.nav.blog[lang]} title={L(copy.blogTitle)} lang={lang} />
            {latest.length > 0 && <ArrowLink href={`/${lang}/blog/`} lang={lang}>{L(copy.blogAll)}</ArrowLink>}
          </div>
          {latest.length === 0 ? (
            <p className="mt-10 max-w-[640px] border-s-[3px] border-navy bg-ivory px-5 py-4 text-[16px] leading-relaxed text-body">{ui.noArticlesYet[lang]}</p>
          ) : (
            <ul className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
              {latest.map((a) => (
                <li key={a.slug}>
                  <Link href={`/${lang}/blog/${a.slug}/`} className="flex h-full flex-col gap-3 bg-ivory p-6 text-charcoal no-underline hover:outline hover:outline-1 hover:outline-navy">
                    <span className="text-[12px] font-bold text-slate-deep">{pillarById(a.pillar)?.short[lang]}</span>
                    <span className="display text-[26px] text-navy" style={{ lineHeight: 1.25 }}>{a.title}</span>
                    <span className="text-[14px] leading-relaxed text-body">{a.summary}</span>
                    <span className="mt-auto text-[12px] text-slate-deep">{a.date} · {a.minutes} {ui.minRead[lang]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 05 CONNECT */}
      <section className="on-dark bg-navy px-6 py-24 text-ivory md:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-10">
          <div className="max-w-[820px]">
            <SectionHead n={5} kicker={ui.nav.connect[lang]} title={L(copy.connectTitle)} sub={L(copy.connectSub)} lang={lang} dark />
            <ul className="mt-8 flex flex-wrap gap-1.5">
              {connectAreas[0].items[lang].concat(connectAreas[1].items[lang]).map((i) => (
                <li key={i} className="border border-[#9AB0B4] px-3 py-1.5 text-[13px]">{i}</li>
              ))}
            </ul>
          </div>
          <Link href={`/${lang}/connect/`} className="inline-flex min-h-[56px] items-center gap-2.5 bg-ivory px-7 text-[15px] font-bold text-navy no-underline hover:bg-sage">
            {L(copy.cta2)} <span aria-hidden="true">{arrow(lang)}</span>
          </Link>
        </div>
      </section>
    </>
  );
}
