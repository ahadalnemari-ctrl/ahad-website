'use client';
import { useState } from 'react';
import { pillars } from '@/content/pillars';
import { num, type Lang } from '@/lib/i18n';

const t = {
  title: { en: 'Start a conversation', ar: 'لنبدأ الحديث' },
  name: { en: 'Full name', ar: 'الاسم الكامل' },
  org: { en: 'Organization', ar: 'الجهة' },
  email: { en: 'Email address', ar: 'البريد الإلكتروني' },
  type: { en: 'Type of collaboration', ar: 'نوع التعاون' },
  pillar: { en: 'Related interest', ar: 'الاهتمام المرتبط' },
  desc: { en: 'Project description', ar: 'وصف المشروع' },
  time: { en: 'Timeline (optional)', ar: 'الإطار الزمني (اختياري)' },
  send: { en: 'Send inquiry', ar: 'أرسل الطلب' },
  sending: { en: 'Sending…', ar: 'جارٍ الإرسال…' },
  required: { en: 'required', ar: 'مطلوب' },
  missing: { en: 'Please add your name, a valid email address and a short description.', ar: 'يُرجى إدخال الاسم وبريد إلكتروني صحيح ووصف مختصر.' },
  ok: { en: 'Thank you. Your message has been sent, and I will get back to you.', ar: 'شكراً لك، وصلت رسالتك وسأعود إليك.' },
  fail: { en: 'Something went wrong. Please try again, or reach me on LinkedIn.', ar: 'حدث خطأ. حاول مرة أخرى، أو تواصل معي عبر لينكدإن.' },
  off: { en: 'The form is not active yet. Please use the email or LinkedIn link on this page for now.', ar: 'النموذج غير مفعّل بعد. يُرجى التواصل عبر البريد أو لينكدإن في هذه الصفحة حالياً.' },
  privacy: { en: 'Your details are used only to reply to your inquiry.', ar: 'تُستخدم بياناتك للرد على طلبك فقط.' },
};
const types = [
  { v: 'Collaboration', en: 'General collaboration', ar: 'تعاون عام' },
  { v: 'Speaking', en: 'Speaking engagement', ar: 'دعوة للتحدّث' },
  { v: 'Research', en: 'Research collaboration', ar: 'تعاون بحثي' },
  { v: 'Partnership', en: 'Partnership', ar: 'شراكة' },
  { v: 'Advisory', en: 'Advisory', ar: 'استشارة' },
];

export default function ContactForm({ lang, formspreeId }: { lang: Lang; formspreeId: string }) {
  const [state, setState] = useState<'' | 'missing' | 'sending' | 'ok' | 'fail' | 'off'>('');
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    if (d.get('_gotcha')) return; // spam trap
    const ok = String(d.get('name') || '').trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.get('email') || '').trim()) && String(d.get('description') || '').trim();
    if (!ok) return setState('missing');
    if (!formspreeId) return setState('off');
    setState('sending');
    try {
      const r = await fetch(`https://formspree.io/f/${formspreeId}`, { method: 'POST', body: d, headers: { Accept: 'application/json' } });
      if (r.ok) { setState('ok'); form.reset(); } else setState('fail');
    } catch { setState('fail'); }
  }
  const field = 'mt-1.5 min-h-12 w-full border border-stone bg-ivory px-3.5 py-2.5 text-[15px] text-charcoal';
  const msg = state && state !== 'sending' ? t[state as 'missing' | 'ok' | 'fail' | 'off'][lang] : '';
  return (
    <form onSubmit={onSubmit} noValidate className="grid min-w-0 flex-[1_1_460px] grid-cols-1 gap-4 bg-ivory p-6 text-charcoal sm:grid-cols-2 md:p-8">
      <p className="display text-[28px] text-navy sm:col-span-2">{t.title[lang]}</p>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <input type="hidden" name="_language" value={lang} />
      <div className="sm:col-span-2"><label htmlFor="f-name" className="text-[13px] font-semibold">{t.name[lang]} <span className="text-slate-deep">({t.required[lang]})</span></label><input id="f-name" name="name" required autoComplete="name" className={field} /></div>
      <div className="sm:col-span-2"><label htmlFor="f-org" className="text-[13px] font-semibold">{t.org[lang]}</label><input id="f-org" name="organization" autoComplete="organization" className={field} /></div>
      <div className="sm:col-span-2"><label htmlFor="f-email" className="text-[13px] font-semibold">{t.email[lang]} <span className="text-slate-deep">({t.required[lang]})</span></label><input id="f-email" name="email" type="email" required autoComplete="email" className={field} /></div>
      <div><label htmlFor="f-type" className="text-[13px] font-semibold">{t.type[lang]}</label>
        <select id="f-type" name="type" className={field}>{types.map((o) => <option key={o.v} value={o.v}>{o[lang]}</option>)}</select></div>
      <div><label htmlFor="f-pillar" className="text-[13px] font-semibold">{t.pillar[lang]}</label>
        <select id="f-pillar" name="pillar" className={field}>
          <option value="Not sure">{lang === 'ar' ? 'لم أحدّد بعد' : 'Not sure yet'}</option>
          {pillars.map((p, i) => <option key={p.id} value={p.name.en}>{num(i + 1, lang)} {p.name[lang]}</option>)}
        </select></div>
      <div className="sm:col-span-2"><label htmlFor="f-desc" className="text-[13px] font-semibold">{t.desc[lang]} <span className="text-slate-deep">({t.required[lang]})</span></label><textarea id="f-desc" name="description" rows={5} required className={field} /></div>
      <div className="sm:col-span-2"><label htmlFor="f-time" className="text-[13px] font-semibold">{t.time[lang]}</label><input id="f-time" name="timeline" className={field} /></div>
      <button type="submit" disabled={state === 'sending'} className="min-h-[52px] bg-navy text-[15px] font-bold text-ivory hover:bg-[#0f2129] disabled:opacity-60 sm:col-span-2">
        {state === 'sending' ? t.sending[lang] : t.send[lang]}
      </button>
      <p role="status" aria-live="polite" className={`min-h-5 text-[14px] sm:col-span-2 ${state === 'ok' ? 'text-[#2F5D3A]' : 'text-[#8A2A2A]'}`}>{msg}</p>
      <p className="text-[12px] text-slate-deep sm:col-span-2">{t.privacy[lang]}</p>
    </form>
  );
}
