import Link from 'next/link';

// Shown for unknown pages inside a language. Bilingual because the language is not known here.
export default function NotFound() {
  return (
    <section className="mx-auto max-w-[900px] px-6 py-28 md:px-8">
      <p className="eyebrow">404</p>
      <h1 className="display mt-4 text-[44px] text-navy">This page does not exist (yet).</h1>
      <p className="mt-3 font-arabic text-[24px] font-semibold text-navy" dir="rtl" lang="ar">هذه الصفحة غير موجودة (بعد).</p>
      <div className="mt-8 flex gap-6">
        <Link href="/en/" className="font-semibold text-navy">Home →</Link>
        <Link href="/ar/" className="font-arabic font-semibold text-navy" lang="ar">الرئيسية ←</Link>
      </div>
    </section>
  );
}
