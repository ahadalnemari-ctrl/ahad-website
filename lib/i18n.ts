export const langs = ['en', 'ar'] as const;
export type Lang = (typeof langs)[number];
export type T = { en: string; ar: string };

export const isLang = (x: string): x is Lang => (langs as readonly string[]).includes(x);
export const dir = (l: Lang) => (l === 'ar' ? 'rtl' : 'ltr');
export const tr = (v: T, l: Lang) => v[l];
export const other = (l: Lang): Lang => (l === 'ar' ? 'en' : 'ar');
export const arrow = (l: Lang) => (l === 'ar' ? '←' : '→');
export const num = (n: number, l: Lang) => {
  const s = String(n).padStart(2, '0');
  return l === 'ar' ? s.replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]) : s;
};

// Interface text. Page content lives in /content.
export const ui = {
  nav: {
    home: { en: 'Home', ar: 'الرئيسية' },
    about: { en: 'About Me', ar: 'عنّي' },
    areas: { en: 'Areas of Work', ar: 'مجالات العمل' },
    work: { en: 'My Work', ar: 'أعمالي' },
    blog: { en: 'Articles', ar: 'المقالات' },
    connect: { en: 'Contact', ar: 'تواصل معي' },
  },
  menu: { en: 'Menu', ar: 'القائمة' },
  close: { en: 'Close', ar: 'إغلاق' },
  switchTo: { en: 'العربية', ar: 'English' },
  switchAria: { en: 'التبديل إلى العربية', ar: 'Switch to English' },
  skip: { en: 'Skip to content', ar: 'تخطَّ إلى المحتوى' },
  all: { en: 'All', ar: 'الكل' },
  filterPillar: { en: 'Filter by area', ar: 'التصفية حسب المجال' },
  readCase: { en: 'Read the case study', ar: 'اقرأ دراسة الحالة' },
  readMore: { en: 'Read more', ar: 'اقرأ المزيد' },
  backToWork: { en: 'All work', ar: 'جميع الأعمال' },
  backToBlog: { en: 'All articles', ar: 'كل المقالات' },
  relatedPillars: { en: 'Related areas', ar: 'مجالات مرتبطة' },
  status: { ongoing: { en: 'Ongoing', ar: 'جارٍ' }, completed: { en: 'Completed', ar: 'مكتمل' }, planned: { en: 'Planned', ar: 'مخطط' } },
  minRead: { en: 'min read', ar: 'دقائق قراءة' },
  contents: { en: 'Contents', ar: 'المحتويات' },
  references: { en: 'References', ar: 'المراجع' },
  share: { en: 'Share', ar: 'شارك' },
  relatedArticles: { en: 'Related articles', ar: 'مقالات ذات صلة' },
  relatedWork: { en: 'Related work', ar: 'أعمال ذات صلة' },
  search: { en: 'Search articles', ar: 'ابحث في المقالات' },
  noArticlesYet: {
    en: 'The first articles are being written. They will appear here, organized by area.',
    ar: 'المقالات الأولى قيد الكتابة، وستظهر هنا مصنّفة حسب المجالات.',
  },
  noMatch: { en: 'Nothing matches. Try another word or area.', ar: 'لا نتائج مطابقة. جرّب كلمة أو مجالاً آخر.' },
  noWork: { en: 'No work is linked to this pillar yet.', ar: 'لا توجد أعمال مرتبطة بهذه الركيزة بعد.' },
  caseInProgress: {
    en: 'This case study is being written. More detail, outcomes and photographs will be added.',
    ar: 'دراسة الحالة قيد الكتابة، وستُضاف تفاصيل ونتائج وصور أكثر.',
  },
  notFoundTitle: { en: 'This page does not exist (yet).', ar: 'هذه الصفحة غير موجودة (بعد).' },
  notFoundBody: { en: 'It may have moved, or it may still be in the making.', ar: 'ربما نُقلت، أو ما زالت قيد الإعداد.' },
  home: { en: 'Back to home', ar: 'العودة للرئيسية' },
  privacy: { en: 'Privacy', ar: 'الخصوصية' },
  rights: { en: '© 2026 Ahad Alnemari', ar: '© ٢٠٢٦ عهد النمري' },
};
