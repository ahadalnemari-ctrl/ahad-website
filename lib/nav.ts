import { ui, type Lang } from './i18n';

export const navItems = (lang: Lang) => [
  { label: ui.nav.about[lang], href: `/${lang}/about/` },
  { label: ui.nav.interests[lang], href: `/${lang}/#interests` },
  { label: ui.nav.work[lang], href: `/${lang}/work/` },
  { label: ui.nav.blog[lang], href: `/${lang}/blog/` },
  { label: ui.nav.connect[lang], href: `/${lang}/connect/` },
];
