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
  hidden?: boolean; // true = kept here but not shown on the site
  image?: string;
  program?: { name: T; description: T };
  sections?: Partial<Record<'context' | 'challenge' | 'role' | 'approach' | 'activities' | 'outcomes' | 'lessons', T>>;
  links?: { label: T; href: string }[];
};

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
    sections: {
      role: { en: 'Founder.', ar: 'المؤسِّسة.' },
    },
  },
  {
    slug: 'organizational-culture-change',
    hidden: true,
    name: { en: 'Organizational Culture & Change Management', ar: 'الثقافة المؤسسية وإدارة التغيير' },
    kind: { en: 'Consulting experience', ar: 'خبرة استشارية' },
    summary: {
      en: 'Selected consulting experience involving organizational culture, stakeholder engagement, communication, change initiatives and employee engagement. Client names are not disclosed.',
      ar: 'خبرة استشارية مختارة في الثقافة المؤسسية وإشراك أصحاب المصلحة والتواصل ومبادرات التغيير وارتباط الموظفين، دون الإفصاح عن أسماء العملاء.',
    },
    pillars: ['change', 'initiatives'],
  },
  {
    slug: 'innovation-mentoring-facilitation',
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
    name: { en: 'Public Speaking, Hosting & Voice-over', ar: 'الإلقاء والتقديم والتعليق الصوتي' },
    kind: { en: 'Speaking & presenting', ar: 'إلقاء وتقديم' },
    summary: {
      en: 'Hosting and presenting events, delivering talks and speaking in public. Voice-over is a skill I am currently developing.',
      ar: 'تقديم الفعاليات، وإلقاء الكلمات، والتحدّث أمام الجمهور. والتعليق الصوتي مهارة أعمل على تطويرها حالياً.',
    },
    pillars: ['speaking'],
  },
];

export const visibleProjects = projects.filter((p) => !p.hidden);
