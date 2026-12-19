import type { T } from '@/lib/i18n';
import type { PillarId } from './pillars';

// One entry per project. Leave a section out (or set it to undefined) and its heading is not shown.
// status: leave undefined until confirmed; it is then hidden rather than guessed.
// image: put the file in /public/images and write '/images/name.jpg'.
export type Project = {
  slug: string;
  name: T;
  kind: T;
  summary: T;
  pillars: PillarId[];
  status?: 'ongoing' | 'completed' | 'planned';
  featured?: boolean;
  short?: T; // one-line description for the homepage card
  visual?: string; // approved project visual (logo), shown on a warm ivory panel
  gallery?: Photo[]; // authentic photographs, shown only on the project page
  hidden?: boolean; // true = kept here but not shown on the site
  image?: string;
  program?: { name: T; description: T };
  sections?: Partial<Record<'context' | 'challenge' | 'role' | 'approach' | 'activities' | 'outcomes' | 'lessons', T>>;
  links?: { label: T; href: string }[];
};

// Web copies live in /public/images/work as NAME-800.webp and NAME-1600.webp;
// the untouched originals are kept in /media/originals.
export type Photo = { src: string; width: number; height: number; position?: string; alt: T; caption?: T };

export const sectionTitles: Record<string, T> = {
  context: { en: 'Context and purpose', ar: 'السياق والهدف' },
  challenge: { en: 'Challenge or opportunity', ar: 'التحدّي أو الفرصة' },
  role: { en: 'My role', ar: 'دوري' },
  approach: { en: 'Approach and methodology', ar: 'النهج والمنهجية' },
  activities: { en: 'Activities and deliverables', ar: 'الأنشطة والمخرجات' },
  outcomes: { en: 'Verified outcomes', ar: 'النتائج الموثّقة' },
  lessons: { en: 'Lessons learned', ar: 'الدروس المستفادة' },
};

export const projects: Project[] = [
  {
    slug: 'healthpath',
    name: { en: 'HealthPath', ar: 'هيلث باث' },
    kind: { en: 'Initiative · Founder', ar: 'مبادرة · المؤسِّسة' },
    summary: {
      en: 'A healthcare-focused initiative supporting knowledge, professional development, innovation and meaningful opportunities.',
      ar: 'مبادرة صحية تدعم المعرفة والتطوير المهني والابتكار وصناعة الفرص ذات المعنى.',
    },
    pillars: ['ai', 'innovation', 'change', 'initiatives', 'impact'],
    featured: true,
    short: { en: 'Professional development and innovation in healthcare.', ar: 'التطوير المهني والابتكار في القطاع الصحي.' },
    visual: '/logos/healthpath.png',
    program: {
      name: { en: 'AI for Healthcare Leaders', ar: 'الذكاء الاصطناعي لقادة الرعاية الصحية' },
      description: {
        en: 'An initiative focused on developing AI literacy and capabilities among healthcare professionals and leaders.',
        ar: 'مبادرة تُعنى بتنمية الإلمام بالذكاء الاصطناعي وقدراته لدى المهنيين والقادة في القطاع الصحي.',
      },
    },
    sections: {
      role: { en: 'Founder.', ar: 'المؤسِّسة.' },
    },
  },
  {
    slug: 'saudi-youth-opportunities',
    name: { en: 'Saudi Youth Opportunities', ar: 'فرص الشباب السعودي' },
    kind: { en: 'Initiative · Founder', ar: 'مبادرة · المؤسِّسة' },
    summary: {
      en: 'A youth-focused initiative dedicated to connecting young people with opportunities, knowledge and community development.',
      ar: 'مبادرة شبابية تربط الشباب بالفرص والمعرفة وتنمية المجتمع.',
    },
    pillars: ['initiatives', 'innovation', 'impact', 'speaking', 'international'],
    featured: true,
    short: { en: 'Youth empowerment and access to meaningful opportunities.', ar: 'تمكين الشباب وإتاحة الفرص النوعية.' },
    visual: '/logos/syo.svg',
    sections: {
      role: { en: 'Founder.', ar: 'المؤسِّسة.' },
    },
  },
  {
    slug: 'management-consulting',
    name: { en: 'Management Consulting', ar: 'الاستشارات الإدارية' },
    kind: { en: 'Professional experience', ar: 'خبرة مهنية' },
    summary: {
      en: 'Consulting work on organizational change, culture and innovation, including stakeholder engagement, change communication and employee engagement. Client names are not disclosed.',
      ar: 'أعمال استشارية في التغيير والثقافة المؤسسية والابتكار، تشمل إشراك أصحاب المصلحة والتواصل في التغيير وارتباط الموظفين، دون الإفصاح عن أسماء العملاء.',
    },
    short: { en: 'Organizational change, culture, and innovation.', ar: 'التغيير والثقافة المؤسسية والابتكار.' },
    gallery: [{
      src: '/images/work/management-consulting', width: 1536, height: 1024,
      alt: { en: 'Ahad Alnemari taking notes during a professional meeting', ar: 'عهد النمري تدوّن ملاحظاتها خلال اجتماع عمل' },
      caption: { en: 'During a professional meeting.', ar: 'خلال اجتماع عمل.' },
    }],
    pillars: ['change', 'innovation', 'initiatives'],
  },
  {
    slug: 'professional-engagement',
    name: { en: 'Professional Engagement', ar: 'المشاركات المهنية' },
    kind: { en: 'Mentoring, speaking & international engagement', ar: 'الإرشاد والإلقاء والمشاركات الدولية' },
    summary: {
      en: 'Mentoring and facilitating innovation teams and programs, hosting and speaking at events, and taking part in international conferences and exchange programs.',
      ar: 'إرشاد فرق الابتكار وتيسير برامجه، وتقديم الفعاليات والإلقاء فيها، والمشاركة في المؤتمرات وبرامج التبادل الدولية.',
    },
    short: { en: 'Mentoring, public speaking, and international engagement.', ar: 'الإرشاد والإلقاء والمشاركات الدولية.' },
    gallery: [{
      src: '/images/work/professional-engagement', width: 1280, height: 853,
      alt: { en: 'Ahad Alnemari speaking with a microphone during a panel discussion', ar: 'عهد النمري تتحدث خلال جلسة حوارية' },
      caption: { en: 'Speaking in a panel discussion.', ar: 'متحدثةً في جلسة حوارية.' },
    }],
    pillars: ['innovation', 'speaking', 'international'],
    sections: {
      activities: {
        en: 'Innovation mentoring and facilitation: mentoring teams and facilitating innovation programs, including ideation labs and hackathons.\n\nPublic speaking and hosting: hosting and presenting events, delivering talks and speaking in public.\n\nInternational engagement: international conferences and exchange programs in the United States, Morocco, Switzerland, the United Arab Emirates, Oman and China.',
        ar: 'الإرشاد والتيسير في الابتكار: إرشاد الفرق وتيسير برامج الابتكار، ومنها مختبرات الأفكار والهاكاثونات.\n\nالإلقاء والتقديم: تقديم الفعاليات، وإلقاء الكلمات، والتحدّث أمام الجمهور.\n\nالمشاركات الدولية: مؤتمرات وبرامج تبادل دولية في الولايات المتحدة والمغرب وسويسرا والإمارات وعُمان والصين.',
      },
    },
  },
  {
    slug: 'innovation-mentoring-facilitation',
    hidden: true, // folded into professional-engagement
    name: { en: 'Innovation Mentoring & Facilitation', ar: 'الإرشاد والتيسير في الابتكار' },
    kind: { en: 'Mentor & facilitator', ar: 'مرشدة وميسّرة' },
    summary: {
      en: 'Mentoring teams and facilitating innovation programs, including ideation labs and hackathons.',
      ar: 'إرشاد الفرق وتيسير برامج الابتكار، ومنها مختبرات الأفكار والهاكاثونات.',
    },
    pillars: ['innovation', 'initiatives', 'speaking'],
  },
  {
    slug: 'international-representation',
    hidden: true, // folded into professional-engagement
    name: { en: 'International Representation', ar: 'التمثيل الدولي' },
    kind: { en: 'International engagement', ar: 'مشاركة دولية' },
    summary: {
      en: 'Taking part in international conferences and exchange programs, including the AFS Youth Assembly in Geneva (2026), the Saudi Young Leaders exchange in the USA, and youth and cultural exchanges in Morocco, China and the GCC.',
      ar: 'مشاركات في مؤتمرات وبرامج تبادل دولية، منها منتدى AFS للشباب في جنيف (2026)، وبرنامج القادة الشباب السعوديين في الولايات المتحدة، وتبادلات شبابية وثقافية في المغرب والصين ودول الخليج.',
    },
    pillars: ['international', 'speaking'],
  },
  {
    slug: 'healthcare-policy-value-based-care',
    hidden: true,
    name: { en: 'Healthcare Policy & Value-Based Healthcare', ar: 'السياسات الصحية والرعاية القائمة على القيمة' },
    kind: { en: 'Early professional experience', ar: 'خبرة مهنية مبكرة' },
    summary: {
      en: 'Early professional experience and learning related to healthcare policy, health insurance and value-based healthcare.',
      ar: 'خبرة مهنية مبكرة وتعلّم في مجال السياسات الصحية والتأمين الصحي والرعاية القائمة على القيمة.',
    },
    pillars: ['impact'],
  },
  {
    slug: 'public-speaking',
    hidden: true, // folded into professional-engagement
    name: { en: 'Public Speaking, Hosting & Voice-over', ar: 'الإلقاء والتقديم والتعليق الصوتي' },
    kind: { en: 'Speaking & presenting', ar: 'إلقاء وتقديم' },
    summary: {
      en: 'Hosting and presenting events, delivering talks and speaking in public. Voice-over is a skill I am currently developing.',
      ar: 'تقديم الفعاليات، وإلقاء الكلمات، والتحدّث أمام الجمهور. والتعليق الصوتي مهارة أعمل على تطويرها حالياً.',
    },
    pillars: ['speaking'],
  },
];

// Portfolio order on the homepage and the work page.
const order = ['management-consulting', 'healthpath', 'saudi-youth-opportunities', 'professional-engagement'];
const rank = (slug: string) => (order.includes(slug) ? order.indexOf(slug) : order.length);
export const visibleProjects = projects.filter((p) => !p.hidden).sort((a, b) => rank(a.slug) - rank(b.slug));
