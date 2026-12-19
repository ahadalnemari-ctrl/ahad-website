import '../globals.css';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { dir, isLang, langs, ui, type Lang } from '@/lib/i18n';
import { profile } from '@/content/profile';

export const dynamicParams = false;
export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const l = (isLang(lang) ? lang : 'en') as Lang;
  const title = l === 'ar' ? 'عهد النمري' : 'Ahad Alnemari';
  const description = profile.intro[l];
  return {
    metadataBase: new URL(profile.siteUrl),
    title: { default: title, template: `%s | ${title}` },
    description,
    alternates: { canonical: `/${l}/`, languages: { en: '/en/', ar: '/ar/', 'x-default': '/ar/' } },
    openGraph: {
      title, description, type: 'website', siteName: title, url: `/${l}/`,
      locale: l === 'ar' ? 'ar_SA' : 'en_US', alternateLocale: l === 'ar' ? 'en_US' : 'ar_SA',
      images: [{ url: profile.portrait, width: 1254, height: 1254, alt: title }],
    },
    twitter: { card: 'summary', title, description, images: [profile.portrait] },
  };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name[lang],
    alternateName: profile.name[lang === 'ar' ? 'en' : 'ar'],
    url: `${profile.siteUrl}/${lang}/`,
    image: `${profile.siteUrl}${profile.portrait}`,
    sameAs: [profile.contact.linkedin].filter(Boolean),
  };
  return (
    <html lang={lang} dir={dir(lang)}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:bg-navy focus:text-ivory focus:px-4 focus:py-2">
          {ui.skip[lang]}
        </a>
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
