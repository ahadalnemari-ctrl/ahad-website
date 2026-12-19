import type { T } from '@/lib/i18n';

// Content for the About page. Approved wording: do not paraphrase.
// Logos: put the official file in /public/logos and set `logo: '/logos/name.svg'`.
// Until then a text placeholder is shown.

export const aboutHero: T = { en: 'Beyond the idea. Beyond implementation.', ar: 'ما وراء الفكرة، وما بعد التنفيذ.' };

export const aboutIntro: T[] = [
  {
    en: 'I’m Ahad Alnemari. My journey began in medicine, where I discovered my passion for turning ideas into reality and my desire to contribute to improving systems and creating impact on a broader scale. That passion led me to management consulting, where I found opportunities to explore challenges from different perspectives, design solutions, and bring them to life.',
    ar: 'أنا عهد النمري، بدأت رحلتي في الطب، وخلالها اكتشفت شغفي بتحويل الأفكار إلى واقع، ورغبتي في أن أُسهم في تطوير المنظومات وصناعة أثر على نطاق أوسع. قادني هذا الشغف إلى الاستشارات الإدارية، حيث وجدت مساحة لاستكشاف التحديات من زوايا مختلفة، وتصميم الحلول، والعمل على تحقيقها.',
  },
  {
    en: 'I enjoy exploring new ideas, asking questions, and uncovering untapped possibilities. I put this curiosity into practice by designing and implementing initiatives and exploring how innovation, technology, and an understanding of human behavior can address real challenges.',
    ar: 'أستمتع باستكشاف الأفكار الجديدة، وطرح الأسئلة، والبحث عن الإمكانات التي لم تُستثمر بعد. ويأخذ ذلك شكلاً عملياً في تصميم المبادرات وتنفيذها، واستكشاف دور الابتكار والتقنية وفهم السلوك الإنساني في معالجة التحديات.',
  },
  {
    en: 'What matters to me is what happens beyond implementation. Has something genuinely changed? Has someone gained a new opportunity? Has their quality of life improved? Have we solved a real problem?',
    ar: 'ما يشغلني دائماً هو ما يحدث بعد التنفيذ؛ هل تغيّر شيء بالفعل؟ هل أُتيحت فرصة لإنسان؟ هل تحسّنت جودة حياته؟ هل استطعنا معالجة مشكلة حقيقية؟',
  },
  {
    en: 'That is the kind of impact I aspire to create, and what gives my work meaning.',
    ar: 'هذا هو الأثر الذي أسعى إلى صناعته، وهو ما يمنح العمل معناه بالنسبة لي.',
  },
];

export type Experience = {
  id: 'medicine' | 'policy' | 'consulting' | 'initiatives' | 'global';
  area: T;
  title: T;
  text: T;
  orgs?: { name: T; logo?: string }[];
};

export const experiences: Experience[] = [
  {
    id: 'medicine',
    area: { en: 'Medicine', ar: 'الطب' },
    title: { en: 'Understanding the Human Experience', ar: 'الإنسان نقطة البداية' },
    text: {
      en: 'Medical education and clinical experience, developing a deeper understanding of human needs and healthcare challenges.',
      ar: 'دراسة الطب والتجربة السريرية، وفهم احتياجات الإنسان والتحديات الصحية عن قرب.',
    },
  },
  {
    id: 'policy',
    area: { en: 'Healthcare Policy', ar: 'السياسات الصحية' },
    title: { en: 'A Broader Systems Perspective', ar: 'نظرة أوسع للمنظومة' },
    text: { en: 'Exploring healthcare policy, health insurance, and value-based healthcare.', ar: 'التعرف على السياسات الصحية والتأمين الصحي والرعاية الصحية القائمة على القيمة.' },
    orgs: [{ name: { en: 'Council of Health Insurance (CHI)', ar: 'مجلس الضمان الصحي' }, logo: '/logos/chi.png' }],
  },
  {
    id: 'consulting',
    area: { en: 'Management Consulting', ar: 'الاستشارات الإدارية' },
    title: { en: 'Enabling Change', ar: 'تمكين التغيير' },
    text: {
      en: 'Addressing organizational challenges through change management, organizational culture, and initiative design and implementation.',
      ar: 'العمل على تحديات المؤسسات، وإدارة التغيير والثقافة المؤسسية وتصميم المبادرات وتنفيذها.',
    },
    orgs: [{ name: { en: 'North Highland', ar: 'North Highland' }, logo: '/logos/north-highland.png' }],
  },
  {
    id: 'initiatives',
    area: { en: 'Entrepreneurship & Initiative Building', ar: 'ريادة الأعمال وبناء المبادرات' },
    title: { en: 'Bringing Ideas to Life', ar: 'من الفكرة إلى الواقع' },
    text: {
      en: 'Building initiatives, developing communities, and designing programs that respond to real needs.',
      ar: 'تأسيس المبادرات وبناء المجتمعات وتصميم البرامج التي تستجيب لاحتياجات حقيقية.',
    },
    orgs: [
      { name: { en: 'HealthPath', ar: 'هيلث باث' }, logo: '/logos/healthpath.png' },
      { name: { en: 'Saudi Youth Opportunities (SYO)', ar: 'فرص الشباب السعودي (SYO)' }, logo: '/logos/syo.svg' },
    ],
  },
  {
    id: 'global',
    area: { en: 'Global Engagement', ar: 'المشاركات الدولية' },
    title: { en: 'Perspectives Beyond Borders', ar: 'آفاق تتجاوز الحدود' },
    text: {
      en: 'Cross-cultural engagement, international participation, and the exchange of knowledge and perspectives.',
      ar: 'التواصل الحضاري والمشاركات الدولية وتبادل المعرفة والتجارب.',
    },
  },
];

export type Credential = {
  title: T;
  full: T;
  issuer?: string;
  basedOn?: string[];
  issued?: T;
  logo?: string;
  mark: string; // text placeholder shown until a verified logo is added
};

export const credentials: Credential[] = [
  {
    title: { en: 'Bachelor of Medicine & Surgery (MBBS)', ar: 'بكالوريوس الطب والجراحة' },
    full: { en: 'Bachelor of Medicine & Surgery (MBBS)', ar: 'بكالوريوس الطب والجراحة (MBBS)' },
    mark: 'MBBS',
  },
  {
    title: { en: 'Prosci Certified Change Practitioner', ar: 'ممارس معتمد في إدارة التغيير' },
    full: { en: 'Prosci Certified Change Practitioner', ar: 'ممارس معتمد في إدارة التغيير (Prosci Certified Change Practitioner)' },
    issuer: 'Prosci',
    logo: '/logos/prosci.png',
    mark: 'Prosci',
  },
  {
    title: { en: 'Certified Innovation Management System Manager', ar: 'مدير معتمد في مجال نظام إدارة الابتكار' },
    full: { en: 'Certified Manager in the Field of Innovation Management System', ar: 'مدير معتمد في مجال نظام إدارة الابتكار (Certified Manager in the Field of Innovation Management System)' },
    issuer: 'Accent Technical Services (ATS)',
    basedOn: ['ISO 56001:2024', 'ISO 9004:2018'],
    issued: { en: 'December 2025', ar: 'ديسمبر ٢٠٢٥' },
    logo: '/logos/ats.png', // low-resolution source: replace with an official high-resolution file when available
    mark: 'ATS',
  },
  {
    title: { en: 'Governance, Risk & Compliance Officer (GRCO)', ar: 'مسؤول الحوكمة والمخاطر والامتثال' },
    full: { en: 'Governance, Risk & Compliance Officer (GRCO)', ar: 'مسؤول الحوكمة والمخاطر والامتثال (GRCO)' },
    issuer: 'The Association of Governance, Risk & Compliance (AGRC)',
    issued: { en: 'June 2026', ar: 'يونيو ٢٠٢٦' },
    logo: '/logos/agrc.png',
    mark: 'AGRC',
  },
];

// Original programme names are kept as they are; the Arabic line is a description for Arabic readers.
export const programs: { name: string; ar: string; mark: string; logo?: string }[] = [
  { name: 'Qimam Fellowship', ar: 'زمالة قمم', mark: 'Qimam', logo: '/logos/qimam.png' },
  { name: 'Young Leaders Program, Salam for Cultural Communication', ar: 'برنامج القادة الشباب، سلام للتواصل الحضاري', mark: 'Salam', logo: '/logos/salam.png' },
  { name: 'Saudi Young Leaders Exchange Program (SYLEP)', ar: 'برنامج تبادل القادة الشباب السعوديين', mark: 'SYLEP', logo: '/logos/sylep.png' },
  { name: 'Mawhiba Alumna', ar: 'خرّيجة موهبة', mark: 'Mawhiba', logo: '/logos/mawhiba.png' },
  { name: 'ISEF 2016', ar: 'معرض آيسف الدولي للعلوم والهندسة 2016', mark: 'ISEF', logo: '/logos/isef.jpg' },
  { name: 'Women Innovator Fellowship Program', ar: 'برنامج زمالة المرأة المبتكرة', mark: 'WIFP', logo: '/logos/atlantic-council.png' },
];

export const globalIntro: T = {
  en: 'I believe that diverse experiences broaden the way we think. My international engagements have given me opportunities to explore different cultures, exchange knowledge, and engage in conversations about innovation, leadership, and shared challenges.',
  ar: 'أؤمن بأن اتساع التجربة يثري طريقة التفكير. أتاحت لي مشاركاتي الدولية فرصة للتعرف على ثقافات مختلفة، وتبادل المعرفة، والانخراط في حوارات حول الابتكار والقيادة والتحديات المشتركة.',
};

// iso = ISO 3166 numeric code (colours the country on the map); lat/lon place the marker;
// dx/dy nudge a flag away from close neighbours.
export const countries: { code: string; iso: string; name: T; lat: number; lon: number; dx?: number; dy?: number; programs: string[] }[] = [
  { code: 'us', iso: '840', name: { en: 'United States', ar: 'الولايات المتحدة الأمريكية' }, lat: 39, lon: -98, programs: ['Saudi Young Leaders Exchange Program (SYLEP)', 'ISEF 2016'] },
  { code: 'ma', iso: '504', name: { en: 'Morocco', ar: 'المغرب' }, lat: 34.0, lon: -6.8, programs: ['Islamic Cooperation Youth Forum', 'Leadership Training for Peace and Security (ICESCO)'] },
  { code: 'ch', iso: '756', name: { en: 'Switzerland', ar: 'سويسرا' }, lat: 46.2, lon: 6.1, programs: ['AFS Youth Assembly 2026, Geneva'] },
  { code: 'ae', iso: '784', name: { en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة' }, lat: 24.45, lon: 54.4, dx: -6, dy: -14, programs: ['WE Empower Summit'] },
  { code: 'om', iso: '512', name: { en: 'Oman', ar: 'سلطنة عُمان' }, lat: 23.6, lon: 58.4, dx: 34, dy: 26, programs: ['Gulf Science Forum'] },
  { code: 'cn', iso: '156', name: { en: 'China', ar: 'الصين' }, lat: 39.9, lon: 116.4, programs: ['World Youth Development Forum'] },
];

export const areasOfWork: { id: 'innovation' | 'people' | 'communication'; title: T; items: T[] }[] = [
  {
    id: 'innovation',
    title: { en: 'Innovation & Technology', ar: 'الابتكار والتقنية' },
    items: [
      { en: 'Innovation Management', ar: 'إدارة الابتكار' },
      { en: 'AI in Healthcare', ar: 'الذكاء الاصطناعي في الرعاية الصحية' },
      { en: 'Initiative Design & Execution', ar: 'تصميم المبادرات وتنفيذها' },
    ],
  },
  {
    id: 'people',
    title: { en: 'People & Change', ar: 'الإنسان والتغيير' },
    items: [
      { en: 'Change Management', ar: 'إدارة التغيير' },
      { en: 'Organizational Culture', ar: 'الثقافة المؤسسية' },
      { en: 'Behavioral Science', ar: 'العلوم السلوكية' },
      { en: 'Impact Measurement', ar: 'قياس الأثر' },
    ],
  },
  {
    id: 'communication',
    title: { en: 'Communication & Influence', ar: 'الاتصال والتأثير' },
    items: [
      { en: 'Strategic Communication', ar: 'الاتصال الاستراتيجي' },
      { en: 'Public Speaking', ar: 'التحدث أمام الجمهور' },
      { en: 'International Representation', ar: 'التمثيل الدولي' },
      { en: 'Cultural Exchange', ar: 'التبادل الثقافي' },
    ],
  },
];
