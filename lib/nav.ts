import { ui, type Lang } from './i18n';

const footerContact = { en: 'Contact', ar: 'التواصل' };

/** Header navigation (includes Home). */
export const navItems = (lang: Lang) => [
  { label: ui.nav.home[lang], href: `/${lang}/` },
  ...footerNavItems(lang).slice(0, 4),
  { label: ui.nav.connect[lang], href: `/${lang}/connect/` },
];

/** Footer navigation (no Home; Contact reads as a noun in Arabic). */
export const footerNavItems = (lang: Lang) => [
  { label: ui.nav.about[lang], href: `/${lang}/about/` },
  { label: ui.nav.areas[lang], href: `/${lang}/#areas` },
  { label: ui.nav.work[lang], href: `/${lang}/work/` },
  { label: ui.nav.blog[lang], href: `/${lang}/blog/` },
  { label: footerContact[lang], href: `/${lang}/connect/` },
];
