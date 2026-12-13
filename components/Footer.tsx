import Link from 'next/link';
import { profile } from '@/content/profile';
import { ui, type Lang } from '@/lib/i18n';
import { navItems } from '@/lib/nav';

export default function Footer({ lang }: { lang: Lang }) {
  const { email, linkedin } = profile.contact;
  return (
    <footer className="on-dark bg-charcoal px-6 pb-7 pt-14 text-ivory md:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-start justify-between gap-8">
        <div>
          <p className="m-0 font-sans text-[16px] font-bold tracking-[0.22em]">AHAD ALNEMARI</p>
          <p className="m-0 mt-1 font-arabic text-[14px] text-[#C9D3D4]">عهد النمري</p>
          <p className="mt-3.5 max-w-[360px] text-[14px] leading-relaxed text-[#C9D3D4]">
            {lang === 'ar' ? 'الربط بين المعرفة والابتكار والإمكانات البشرية لصناعة أثر حقيقي.' : 'Connecting knowledge, innovation and human potential to create meaningful impact.'}
          </p>
        </div>
        <ul className="m-0 flex list-none flex-col gap-0.5 p-0 text-[14px]">
          {navItems(lang).map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="inline-flex min-h-9 items-center text-ivory no-underline hover:underline">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="m-0 flex list-none flex-col gap-0.5 p-0 text-[14px]">
          {email && (
            <li><a href={`mailto:${email}`} className="inline-flex min-h-9 items-center text-ivory">{email}</a></li>
          )}
          {linkedin && (
            <li><a href={linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center text-ivory">LinkedIn</a></li>
          )}
        </ul>
      </div>
      <div className="mx-auto mt-10 flex max-w-[1280px] flex-wrap items-center justify-between gap-3 border-t border-[#4A4A4A] pt-4 text-[13px] text-[#C9D3D4]">
        <span>{ui.rights[lang]}</span>
        <Link href={`/${lang}/privacy/`} className="text-ivory">{ui.privacy[lang]}</Link>
      </div>
    </footer>
  );
}
