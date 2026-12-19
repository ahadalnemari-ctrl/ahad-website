import Link from 'next/link';
import {
  ArrowDownWideNarrow, ClipboardList, LayoutDashboard, Lightbulb, ListChecks, Megaphone, MessagesSquare,
  Network, Search, Sparkles, Target, Users, Workflow, type LucideIcon,
} from 'lucide-react';
import { consultingLabels as t, type CaseStudy, type Contribution, type IconName, type Metric } from '@/content/consulting';
import { arrow, type Lang } from '@/lib/i18n';

type T = { en: string; ar: string };

const icons: Record<IconName, LucideIcon> = {
  network: Network, megaphone: Megaphone, workflow: Workflow, users: Users, target: Target,
  lightbulb: Lightbulb, dashboard: LayoutDashboard, messages: MessagesSquare, clipboard: ClipboardList,
  search: Search, listOrdered: ArrowDownWideNarrow, listChecks: ListChecks, sparkles: Sparkles,
};

/** Small circular outline icon (sage circle, navy stroke). */
export function IconCircle({ name, size = 44 }: { name: IconName; size?: number }) {
  const Icon = icons[name];
  return (
    <span className="inline-flex flex-none items-center justify-center rounded-full bg-sage text-navy" style={{ width: size, height: size }}>
      <Icon aria-hidden="true" size={Math.round(size * 0.45)} strokeWidth={1.5} />
    </span>
  );
}

/** Thin editorial section heading. */
export function SectionLabel({ children, id }: { children: React.ReactNode; id?: string }) {
  return <h2 id={id} className="text-[13px] font-bold uppercase tracking-[0.12em] text-slate-deep rtl:tracking-normal rtl:text-[15px]">{children}</h2>;
}

export function CapabilityTags({ items, lang, small }: { items: T[]; lang: Lang; small?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((c) => (
        <li key={c.en} className={`border border-line bg-ivory text-charcoal ${small ? 'px-2.5 py-1 text-[12px]' : 'px-3 py-1.5 text-[14px]'}`}>{c[lang]}</li>
      ))}
    </ul>
  );
}

/** Landing-page card for one case study. */
export function ProjectCard({ c, lang }: { c: CaseStudy; lang: Lang }) {
  return (
    <Link href={`/${lang}/work/management-consulting/${c.slug}/`} className="group flex h-full flex-col border-t-2 border-navy pt-6 text-charcoal no-underline">
      <IconCircle name={c.icon} />
      <p className="mt-5 text-[13px] font-semibold text-slate-deep">{c.sector[lang]}</p>
      <h3 className="mt-1.5 text-[21px] font-bold leading-snug text-navy group-hover:underline group-hover:underline-offset-[5px]">{c.title[lang]}</h3>
      <p className="mt-3 text-[15px] leading-[1.7] text-body">{c.description[lang]}</p>
      <div className="mt-5"><CapabilityTags items={c.tags} lang={lang} small /></div>
      <span className="mt-auto pt-6 text-[14px] font-semibold text-navy">
        {t.explore[lang]} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">{arrow(lang)}</span>
      </span>
    </Link>
  );
}

/** Quantitative or qualitative outcomes in one strip. */
export function MetricStrip({ items, lang, note }: { items: Metric[]; lang: Lang; note?: T }) {
  const cols = items.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3';
  return (
    <div>
      <dl className={`grid grid-cols-1 border-y border-line ${cols}`}>
        {items.map((m) => (
          <div key={m.label.en} className="border-b border-line px-1 py-6 last:border-b-0 sm:border-b-0 sm:px-6 sm:[&:not(:first-child)]:border-s sm:first:ps-0">
            <dt className="sr-only">{m.label[lang]}</dt>
            <dd className="m-0">
              {m.value ? (
                <span className="display block text-[44px] leading-none text-navy md:text-[52px]" dir="ltr" style={{ textAlign: 'start', unicodeBidi: 'plaintext' }}>{m.value}</span>
              ) : (
                <span className="block h-[52px]"><IconCircle name={m.icon ?? 'sparkles'} size={48} /></span>
              )}
              <span className="mt-3 block text-[15px] leading-[1.55] text-body">{m.label[lang]}</span>
            </dd>
          </div>
        ))}
      </dl>
      {note && <p className="mt-3 text-[13px] text-slate-deep">{note[lang]}</p>}
    </div>
  );
}

/** Deliverables shown as a compact 2x2 grid. */
export function DeliverableGrid({ items, lang }: { items: { icon: IconName; label: T }[]; lang: Lang }) {
  return (
    <ul className="grid grid-cols-1 border-t border-line sm:grid-cols-2">
      {items.map((d) => (
        <li key={d.label.en} className="flex items-center gap-4 border-b border-line py-5 sm:pe-6">
          <IconCircle name={d.icon} size={40} />
          <span className="text-[16px] font-semibold text-navy">{d.label[lang]}</span>
        </li>
      ))}
    </ul>
  );
}

/** Two-stage method diagram: horizontal on desktop, vertical on mobile. */
export function MethodDiagram({ steps, lang }: { steps: NonNullable<Contribution['diagram']>; lang: Lang }) {
  return (
    <ol className="my-6 flex flex-col md:flex-row md:items-start">
      {steps.map((s, i) => (
        <li key={s.title.en} className="contents">
          {i > 0 && (
            <span aria-hidden="true" className="ms-[21.5px] h-7 w-px bg-[#687C80]/60 md:ms-0 md:mt-[22px] md:h-px md:w-14 md:flex-none" />
          )}
          <div className="flex flex-1 gap-4 md:flex-col md:gap-0">
            <IconCircle name={s.icon} />
            <div className="md:mt-4">
              <p className="text-[12px] font-semibold text-slate-deep">{s.label[lang]}</p>
              <p className="mt-0.5 text-[17px] font-bold text-navy">
                {s.title[lang]}
                {lang === 'ar' && <span className="block text-[13px] font-medium text-slate-deep" lang="en">{s.title.en}</span>}
              </p>
              <p className="mt-2 text-[15px] leading-[1.75] text-charcoal">{s.text[lang]}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** One key contribution: icon, heading, flowing text. */
export function ContributionBlock({ c, lang }: { c: Contribution; lang: Lang }) {
  const P = ({ items }: { items?: T[] }) => <>{items?.map((p) => <p key={p.en} className="mt-3 text-[16px] leading-[1.85] text-charcoal">{p[lang]}</p>)}</>;
  return (
    <section className="grid grid-cols-[44px_1fr] gap-x-5 border-b border-line py-8 last:border-b-0">
      <IconCircle name={c.icon} />
      <div className="min-w-0">
        <h3 className="pt-2 text-[19px] font-bold leading-snug text-navy">{c.title[lang]}</h3>
        <P items={c.body} />
        {c.bullets && (
          <ul className="mt-3 space-y-2">
            {c.bullets.map((b) => (
              <li key={b.en} className="relative ps-5 text-[16px] leading-[1.75] text-charcoal before:absolute before:start-0 before:top-[0.8em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#687C80]">{b[lang]}</li>
            ))}
          </ul>
        )}
        {c.diagram && <MethodDiagram steps={c.diagram} lang={lang} />}
        <P items={c.after} />
      </div>
    </section>
  );
}

/** Signature reflection at the end of each case study. */
export function EditorialQuote({ text, lang }: { text: T; lang: Lang }) {
  return (
    <figure className="relative mt-4 border-s-2 border-[#687C80] bg-sage px-7 py-9 md:px-12 md:py-11">
      <p className="text-[13px] font-semibold text-slate-deep">{t.reflection[lang]}</p>
      <span aria-hidden="true" className="display pointer-events-none absolute end-6 top-2 select-none text-[120px] leading-none text-navy/10 md:end-10">{lang === 'ar' ? '”' : '“'}</span>
      <blockquote className="m-0 mt-4 max-w-[720px]">
        <p className="display text-[24px] text-navy md:text-[28px]" style={{ lineHeight: lang === 'ar' ? 1.7 : 1.45 }}>
          {lang === 'ar' ? `«${text.ar}»` : `“${text.en}”`}
        </p>
      </blockquote>
      <figcaption className="mt-5 text-[14px] text-slate-deep">{t.author[lang]}</figcaption>
    </figure>
  );
}

/** Compact navigation to the other case studies. */
export function RelatedProjects({ items, lang }: { items: CaseStudy[]; lang: Lang }) {
  return (
    <nav aria-labelledby="others">
      <SectionLabel id="others">{t.others[lang]}</SectionLabel>
      <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {items.map((c) => (
          <li key={c.slug}>
            <Link href={`/${lang}/work/management-consulting/${c.slug}/`} className="group flex items-center gap-4 border-y border-line py-4 text-navy no-underline">
              <IconCircle name={c.icon} size={40} />
              <span className="min-w-0 flex-1">
                <span className="block text-[12px] text-slate-deep">{c.sector[lang]}</span>
                <span className="block text-[16px] font-bold group-hover:underline group-hover:underline-offset-4">{c.title[lang]}</span>
              </span>
              <span aria-hidden="true" className="text-slate-deep transition-transform group-hover:translate-x-1 group-hover:text-navy rtl:group-hover:-translate-x-1">{arrow(lang)}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href={`/${lang}/work/management-consulting/`} className="mt-6 inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold text-slate-deep no-underline hover:text-navy hover:underline">
        <span aria-hidden="true">{lang === 'ar' ? '→' : '←'}</span> {t.back[lang]}
      </Link>
    </nav>
  );
}

/** Breadcrumb shared by the landing and case pages. */
export function Crumbs({ lang, trail }: { lang: Lang; trail: { label: string; href?: string }[] }) {
  const sep = lang === 'ar' ? '‹' : '›';
  return (
    <nav aria-label={lang === 'ar' ? 'مسار التنقل' : 'Breadcrumb'}>
      <ol className="flex flex-wrap items-center gap-2 text-[14px] text-slate-deep">
        {trail.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">{sep}</span>}
            {c.href ? (
              <Link href={c.href} className="text-slate-deep no-underline hover:text-navy hover:underline">{c.label}</Link>
            ) : (
              <span aria-current="page" className="font-semibold text-navy">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
