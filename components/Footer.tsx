import Link from 'next/link';
import { profile } from '@/content/profile';
import { arrow, num, ui, type Lang } from '@/lib/i18n';
import { footerNavItems } from '@/lib/nav';
import { emailLabel, LinkedInIcon, linkedInLabel, MailIcon } from '@/components/SocialIcons';

const t = {
  title: { en: 'Let’s Work Together', ar: 'لنعمل معًا' },
  text: { en: 'I welcome professional opportunities, partnerships, and collaborative projects.', ar: 'أرحب بالفرص المهنية والشراكات والمشاريع المشتركة.' },
  cta: { en: 'Get in Touch', ar: 'تواصل معي' },
  footerNav: { en: 'Footer', ar: 'روابط التذييل' },
};

/** Unified closing section: contact invitation + footer, one navy block. */
export default function Footer({ lang }: { lang: Lang }) {
  const { email, linkedin } = profile.contact;
  const year = new Date().getFullYear();
  const name = lang === 'ar' ? 'عهد النمري' : 'Ahad Alnemari';
  return (
    <footer className="on-dark bg-navy px-6 text-ivory md:px-8">
      <div className="mx-auto max-w-[1200px]">
        {/* Contact invitation */}
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#687C80]/60 py-9">
          <div>
            <h2 className="display text-[28px] text-ivory md:text-[32px]" style={{ lineHeight: 1.2 }}>{t.title[lang]}</h2>
            <p className="mt-1.5 text-[15px] text-[#DCE3E4]">{t.text[lang]}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/${lang}/connect/`} className="inline-flex min-h-[48px] items-center gap-2.5 bg-ivory px-6 text-[15px] font-bold text-navy no-underline hover:bg-sage">
              {t.cta[lang]} <span aria-hidden="true">{arrow(lang)}</span>
            </Link>
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={linkedInLabel[lang]} title="LinkedIn"
                className="inline-flex h-12 w-12 items-center justify-center text-ivory hover:text-[#C9D3D4]">
                <LinkedInIcon />
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} aria-label={`${emailLabel[lang]}: ${email}`} title={email}
                className="inline-flex h-12 w-12 items-center justify-center text-ivory hover:text-[#C9D3D4]">
                <MailIcon />
              </a>
            )}
          </div>
        </div>

        {/* Name + horizontal navigation */}
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 py-6">
          <Link href={`/${lang}/`} className="text-[15px] font-bold text-ivory no-underline">
            Ahad Alnemari <span className="font-normal text-[#9AB0B4]">|</span> <span className="font-arabic">عهد النمري</span>
          </Link>
          <nav aria-label={t.footerNav[lang]}>
            <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-1 p-0 text-[14px]">
              {footerNavItems(lang).map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-flex min-h-9 items-center text-ivory no-underline hover:underline hover:underline-offset-4">{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#687C80]/60 py-4 text-[13px] text-[#C9D3D4]">
          <span>© {lang === 'ar' ? num(year, lang) : year} {name}</span>
          <Link href={`/${lang}/privacy/`} className="text-ivory">{ui.privacy[lang]}</Link>
        </div>
      </div>
    </footer>
  );
}
