import type { T } from '@/lib/i18n';

// Everything about Ahad that appears on more than one page.
// Replace each [bracketed] value when ready. Leave contact.formspreeId empty until a Formspree form exists.
export const profile = {
  name: { en: 'Ahad Alnemari', ar: 'عهد النمري' } as T,
  headline: {
    a: { en: 'Connecting knowledge, innovation', ar: 'الربط بين المعرفة والابتكار' } as T,
    b: { en: 'and human potential.', ar: 'والإمكانات البشرية لصناعة أثر حقيقي.' } as T,
  },
  intro: {
    en: 'I am Ahad Alnemari, a multidisciplinary professional exploring the intersection of healthcare, artificial intelligence, innovation, human behavior and organizational change. I build initiatives, connect ideas and work toward meaningful impact.',
    ar: 'أنا عهد النمري، مهنية متعددة التخصصات أستكشف نقاط الالتقاء بين الرعاية الصحية والذكاء الاصطناعي والابتكار والسلوك الإنساني والتغيير المؤسسي. أبني المبادرات، وأربط الأفكار، وأعمل نحو أثر حقيقي.',
  } as T,
  verbs: [
    { en: 'Exploring ideas.', ar: 'نستكشف الأفكار.' },
    { en: 'Enabling change.', ar: 'نمكّن التغيير.' },
    { en: 'Building initiatives.', ar: 'نبني المبادرات.' },
    { en: 'Creating impact.', ar: 'نصنع الأثر.' },
  ] as T[],
  // Put the portrait in /public/images and set e.g. '/images/portrait.jpg'. Empty = placeholder.
  portrait: '/images/ahad-alnemari.jpg',
  about: [
    {
      en: 'I’m Ahad Alnemari, a multidisciplinary professional with a background in medicine, management consulting, innovation and entrepreneurship.',
      ar: 'أنا عهد النمري، مهنية متعددة التخصصات، جئت من خلفية في الطب والاستشارات الإدارية والابتكار وريادة الأعمال.',
    },
    {
      en: 'I am ambitious, bold and driven by curiosity. I believe that meaningful impact happens when we connect knowledge across disciplines, challenge conventional thinking and turn ideas into action.',
      ar: 'طموحة وجريئة، ويقودني الفضول. أؤمن بأن الأثر الحقيقي يتحقق حين نربط المعرفة عبر التخصصات، ونسائل المألوف، ونحوّل الأفكار إلى فعل.',
    },
    {
      en: 'My work and intellectual interests span AI in healthcare, innovation management, change management, behavioral science, initiative building and impact measurement.',
      ar: 'تمتد أعمالي واهتماماتي الفكرية بين الذكاء الاصطناعي في الرعاية الصحية، وإدارة الابتكار، وإدارة التغيير، والعلوم السلوكية، وبناء المبادرات، وقياس الأثر.',
    },
    {
      en: 'Through my projects, writing, public speaking and international engagement, I aim to continuously learn, contribute and build things that matter. This platform is a reflection of my work, my thinking and the professional I am becoming.',
      ar: 'ومن خلال مشاريعي وكتاباتي ومشاركاتي الخطابية والدولية، أسعى إلى أن أتعلّم باستمرار، وأُسهم، وأبني ما يستحق. هذه المنصة انعكاس لعملي وتفكيري، وللمهنية التي أعمل على أن أكونها.',
    },
  ] as T[],
  // Shown as "Foundations" on Home and as "Education & professional development" on About.
  foundations: [
    { en: 'Medical education', ar: 'التعليم الطبي' },
    { en: 'Management consulting', ar: 'الاستشارات الإدارية' },
    { en: 'Prosci Change Management certification', ar: 'شهادة Prosci في إدارة التغيير' },
    { en: 'Innovation Management certification', ar: 'شهادة في إدارة الابتكار' },
    { en: 'Healthcare policy exposure', ar: 'اطّلاع على السياسات الصحية' },
  ] as T[],
  // Timeline: add `year` when confirmed. Items without a year are shown in order without one.
  timeline: [
    { year: '', title: { en: 'Medical education', ar: 'التعليم الطبي' } },
    { year: '', title: { en: 'Early experience in healthcare policy and value-based healthcare', ar: 'خبرة مبكرة في السياسات الصحية والرعاية القائمة على القيمة' } },
    { year: '', title: { en: 'Management consulting', ar: 'الاستشارات الإدارية' } },
    { year: '', title: { en: 'Founded Saudi Youth Opportunities', ar: 'تأسيس فرص الشباب السعودي' } },
    { year: '', title: { en: 'Founded HealthPath', ar: 'تأسيس هيلث باث' } },
    { year: '2026', title: { en: 'AFS Youth Assembly, Geneva', ar: 'منتدى AFS للشباب، جنيف' } },
  ] as { year: string; title: T }[],
  contact: {
    email: '', // e.g. 'hello@ahadalnemari.com'
    linkedin: '', // full URL
    formspreeId: '', // e.g. 'xyzabcd' from formspree.io/f/xyzabcd
  },
  siteUrl: 'https://example.com', // replace with the real domain once connected
};

export const connectAreas: { title: T; style: 'solid' | 'dashed' | 'dotted'; items: { en: string[]; ar: string[] } }[] = [
  {
    title: { en: 'Demonstrated capabilities', ar: 'قدرات مُثبتة' },
    style: 'solid',
    items: {
      en: ['Innovation workshops & facilitation', 'Change management', 'Initiative design & execution', 'Program development', 'Public speaking & moderation', 'International engagement'],
      ar: ['ورش الابتكار وتيسيرها', 'إدارة التغيير', 'تصميم المبادرات وتنفيذها', 'تطوير البرامج', 'الخطابة وإدارة الحوار', 'المشاركة الدولية'],
    },
  },
  {
    title: { en: 'Emerging specializations', ar: 'تخصّصات ناشئة' },
    style: 'dashed',
    items: {
      en: ['AI in healthcare knowledge initiatives', 'Behavioral science research & knowledge collaborations', 'Impact measurement'],
      ar: ['مبادرات معرفية في الذكاء الاصطناعي الصحي', 'تعاون بحثي ومعرفي في العلوم السلوكية', 'قياس الأثر'],
    },
  },
  {
    title: { en: 'Open to collaborate on', ar: 'منفتحة على التعاون في' },
    style: 'dotted',
    items: {
      en: ['Knowledge partnerships', 'Educational experiences', 'Writing & research collaborations'],
      ar: ['الشراكات المعرفية', 'التجارب التعليمية', 'التعاون في الكتابة والبحث'],
    },
  },
];
