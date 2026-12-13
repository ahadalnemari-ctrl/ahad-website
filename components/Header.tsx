'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { other, ui, type Lang } from '@/lib/i18n';
import { navItems } from '@/lib/nav';


export default function Header({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const path = usePathname() || `/${lang}/`;
  const target = other(lang);
  const switchHref = path.replace(/^\/(en|ar)(?=\/|$)/, `/${target}`);
  const remember = () => {
    try { window.localStorage.setItem('ahad-lang', target); } catch {}
  };
  const items = navItems(lang);
  return (
    <header className="border-b border-line bg-ivory">
      <nav aria-label={lang === 'ar' ? 'القائمة الرئيسية' : 'Main'} className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 py-4 md:px-8">
        <Link href={`/${lang}/`} className="flex flex-col leading-tight text-navy no-underline">
          <span className="font-sans text-[15px] font-bold tracking-[0.22em]">AHAD ALNEMARI</span>
          <span className="font-arabic text-[13px] font-medium text-slate-deep">عهد النمري</span>
        </Link>
        <ul className="hidden items-center gap-7 text-[14px] font-medium lg:flex">
          {items.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="text-navy no-underline hover:underline hover:underline-offset-8" aria-current={path === n.href ? 'page' : undefined}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={switchHref}
            onClick={remember}
            hrefLang={target}
            lang={target}
            aria-label={ui.switchAria[lang]}
            className={`inline-flex min-h-11 items-center border border-navy px-4 text-[13px] font-semibold text-navy no-underline ${target === 'ar' ? 'font-arabic' : 'font-sans'}`}
          >
            {ui.switchTo[lang]}
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex min-h-11 items-center border border-navy px-4 text-[13px] font-semibold text-navy lg:hidden"
          >
            {open ? ui.close[lang] : ui.menu[lang]}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="flex flex-col px-6 pb-5 lg:hidden">
          {items.map((n) => (
            <li key={n.href} className="border-t border-line">
              <Link href={n.href} onClick={() => setOpen(false)} className="block py-3.5 text-[18px] font-semibold text-navy no-underline">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
