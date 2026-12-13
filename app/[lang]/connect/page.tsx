import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { SectionHead } from '@/components/bits';
import { connectAreas, profile } from '@/content/profile';
import { ui, type Lang } from '@/lib/i18n';

const copy = {
  title: { en: 'Let’s connect ideas and create meaningful impact.', ar: 'لنربط الأفكار ونصنع أثراً حقيقياً.' },
  sub: {
    en: 'I am interested in meaningful collaborations that bring together knowledge, innovation, human-centered thinking and practical execution.',
    ar: 'يهمّني التعاون الذي يجمع المعرفة والابتكار والتفكير المتمحور حول الإنسان والتنفيذ العملي.',
  },
  advisory: {
    en: 'Selected advisory collaborations are possible, mainly in change management, with exploratory collaborations in behavioral science.',
    ar: 'التعاون الاستشاري متاح بشكل انتقائي، في إدارة التغيير أساساً، مع تعاون استكشافي في العلوم السلوكية.',
  },
  inquiries: { en: 'Speaking, research and partnership inquiries are all welcome through the form.', ar: 'يسعدني استقبال دعوات التحدّث وطلبات التعاون البحثي والشراكات عبر النموذج.' },
};

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: ui.nav.connect[lang], alternates: { canonical: `/${lang}/connect/`, languages: { en: '/en/connect/', ar: '/ar/connect/' } } };
}

export default async function Connect({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const { email, linkedin, formspreeId } = profile.contact;
  return (
    <section className="on-dark bg-navy px-6 pb-24 pt-16 text-ivory md:px-8">
      <div className="mx-auto max-w-[1280px]">
        <SectionHead kicker={ui.nav.connect[lang]} title={copy.title[lang]} sub={copy.sub[lang]} lang={lang} dark />
        <div className="mt-12 flex flex-wrap items-start gap-14">
          <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-7">
            {connectAreas.map((g) => (
              <div key={g.title.en} className="border-t border-slate-deep pt-4">
                <p className="eyebrow !text-[#C9D3D4]">{g.title[lang]}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {g.items[lang].map((i) => (
                    <li key={i} className="border border-[#9AB0B4] px-3 py-1.5 text-[13px]" style={{ borderStyle: g.style }}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="text-[14px] leading-relaxed text-[#DCE3E4]">{copy.advisory[lang]} {copy.inquiries[lang]}</p>
            {(email || linkedin) && (
              <div className="flex flex-wrap gap-2.5">
                {email && <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center border border-[#9AB0B4] px-4 text-[14px] font-semibold text-ivory no-underline">{email}</a>}
                {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center border border-[#9AB0B4] px-4 text-[14px] font-semibold text-ivory no-underline">LinkedIn</a>}
              </div>
            )}
          </div>
          <ContactForm lang={lang} formspreeId={formspreeId} />
        </div>
      </div>
    </section>
  );
}
