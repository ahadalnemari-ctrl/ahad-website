import type { Metadata } from 'next';
import { ui, type Lang } from '@/lib/i18n';

const body = {
  en: [
    'This website does not use advertising cookies or tracking tools.',
    'If you send an inquiry through the contact form, your name, organization, email address and message are delivered to me by the form service (Formspree) so that I can reply. They are not used for anything else or shared with anyone.',
    'Your language choice is stored in your own browser so the site opens in the same language next time.',
    'To ask for your details to be deleted, contact me through this website.',
  ],
  ar: [
    'لا يستخدم هذا الموقع ملفات تعريف إعلانية أو أدوات تتبّع.',
    'إذا أرسلت طلباً عبر نموذج التواصل، تصلني بياناتك (الاسم والجهة والبريد والرسالة) عبر خدمة النماذج (Formspree) لأتمكن من الرد عليك فقط، ولا تُستخدم لغير ذلك ولا تُشارك مع أحد.',
    'يُحفظ اختيارك للغة في متصفحك أنت، ليفتح الموقع باللغة نفسها في المرة القادمة.',
    'لطلب حذف بياناتك، تواصل معي عبر هذا الموقع.',
  ],
};

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: ui.privacy[lang] };
}

export default async function Privacy({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <section className="mx-auto max-w-[760px] px-6 py-20 md:px-8">
      <h1 className="display text-[44px] text-navy">{ui.privacy[lang]}</h1>
      {body[lang].map((p, i) => <p key={i} className="mt-5 text-[17px] leading-[1.8] text-body">{p}</p>)}
    </section>
  );
}
