import Link from 'next/link';
import { pillarById, pillarIndex, type PillarId } from '@/content/pillars';
import { num, type Lang } from '@/lib/i18n';

export function SectionHead({ n, kicker, title, sub, lang, dark }: { n?: number; kicker?: string; title: string; sub?: string; lang: Lang; dark?: boolean }) {
  return (
    <div className="max-w-[760px]">
      {(n || kicker) && <p className={`eyebrow ${dark ? '!text-[#C9D3D4]' : ''}`}>{n ? `${num(n, lang)} · ` : ''}{kicker}</p>}
      <h2 className={`display mt-4 text-[36px] md:text-[52px] ${dark ? 'text-ivory' : 'text-navy'}`}>{title}</h2>
      {sub && <p className={`mt-4 text-[17px] leading-[1.7] ${dark ? 'text-[#DCE3E4]' : 'text-body'}`}>{sub}</p>}
    </div>
  );
}

export function PillarTags({ ids, lang }: { ids: PillarId[]; lang: Lang }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {ids.map((id) => (
        <li key={id} className="bg-sage px-2.5 py-1 text-[12px] font-semibold text-navy">
          {num(pillarIndex(id) + 1, lang)} {pillarById(id).short[lang]}
        </li>
      ))}
    </ul>
  );
}

export function ArrowLink({ href, children, lang, light }: { href: string; children: React.ReactNode; lang: Lang; light?: boolean }) {
  return (
    <Link href={href} className={`mt-3 inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-[6px] hover:underline ${light ? 'text-ivory' : 'text-navy'}`}>
      {children} <span aria-hidden="true">{lang === 'ar' ? '←' : '→'}</span>
    </Link>
  );
}

export function PicturePlaceholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div className={`flex items-end bg-sage p-4 text-[13px] text-slate-deep ${className}`} role="img" aria-label={label}>
      {label}
    </div>
  );
}
