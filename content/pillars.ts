import type { T } from '@/lib/i18n';

// The eight pillars, in the fixed order from the brief.
// level: 'demonstrated' = practical experience; 'primary' / 'emerging' / 'growing' = areas being developed.
export type PillarId = 'ai' | 'innovation' | 'change' | 'behavior' | 'initiatives' | 'impact' | 'speaking' | 'international';
export type Level = 'primary' | 'demonstrated' | 'emerging' | 'growing';

export type Pillar = {
  id: PillarId;
  name: T;
  short: T;
  level: Level;
  description: T;
  role: T;
  focus: { en: string[]; ar: string[] };
  asset?: T; // future intellectual asset (concept only)
};

export const levels: Record<Level, { label: T; solid: boolean }> = {
  primary: { label: { en: 'Primary emerging specialization', ar: 'تخصّصي الناشئ الأساسي' }, solid: false },
  demonstrated: { label: { en: 'Demonstrated experience', ar: 'خبرة عملية' }, solid: true },
  emerging: { label: { en: 'Emerging specialization, actively developing', ar: 'تخصّص ناشئ أعمل على تطويره' }, solid: false },
  growing: { label: { en: 'Growing knowledge and applied development', ar: 'معرفة نامية وتطبيق متدرّج' }, solid: false },
};

export const pillars: Pillar[] = [
  {
    id: 'ai',
    name: { en: 'AI in Healthcare', ar: 'الذكاء الاصطناعي في الرعاية الصحية' },
    short: { en: 'AI in Healthcare', ar: 'الذكاء الاصطناعي الصحي' },
    level: 'primary',
    description: {
      en: 'Exploring the applications, adoption, readiness, governance and human dimensions of artificial intelligence in healthcare.',
      ar: 'أستكشف تطبيقات الذكاء الاصطناعي في الرعاية الصحية، وتبنّيه، والجاهزية له، وحوكمته، وأبعاده الإنسانية.',
    },
    role: { en: 'The domain of application.', ar: 'مجال التطبيق.' },
    focus: {
      en: ['AI adoption in healthcare', 'AI literacy for healthcare leaders', 'Organizational readiness', 'Responsible AI', 'Human factors in AI implementation', 'AI-enabled healthcare innovation'],
      ar: ['تبنّي الذكاء الاصطناعي في الرعاية الصحية', 'الإلمام بالذكاء الاصطناعي لقادة القطاع الصحي', 'الجاهزية المؤسسية', 'الذكاء الاصطناعي المسؤول', 'العوامل البشرية في تطبيق الذكاء الاصطناعي', 'الابتكار الصحي المدعوم بالذكاء الاصطناعي'],
    },
    asset: {
      en: 'Healthcare AI Adoption Readiness Toolkit · AI Literacy Framework for Healthcare Leaders',
      ar: 'أداة جاهزية تبنّي الذكاء الاصطناعي في الرعاية الصحية · إطار الإلمام بالذكاء الاصطناعي لقادة القطاع الصحي',
    },
  },
  {
    id: 'innovation',
    name: { en: 'Innovation Management', ar: 'إدارة الابتكار' },
    short: { en: 'Innovation', ar: 'الابتكار' },
    level: 'demonstrated',
    description: {
      en: 'Exploring how organizations and communities generate, develop and implement meaningful ideas.',
      ar: 'كيف تولّد المؤسسات والمجتمعات أفكاراً ذات معنى، وتطوّرها، وتحوّلها إلى واقع.',
    },
    role: { en: 'Develops new ideas and solutions.', ar: 'تطوير الأفكار والحلول الجديدة.' },
    focus: {
      en: ['Innovation management', 'Design thinking', 'Ideation labs', 'Hackathons', 'Innovation facilitation', 'Innovation ecosystems', 'Creative problem-solving'],
      ar: ['إدارة الابتكار', 'التفكير التصميمي', 'مختبرات الأفكار', 'الهاكاثونات', 'تيسير الابتكار', 'منظومات الابتكار', 'حلّ المشكلات بإبداع'],
    },
    asset: { en: 'Ideation Lab Playbook', ar: 'دليل مختبرات الأفكار' },
  },
  {
    id: 'change',
    name: { en: 'Change Management', ar: 'إدارة التغيير' },
    short: { en: 'Change', ar: 'التغيير' },
    level: 'demonstrated',
    description: {
      en: 'Understanding and enabling organizational change through human-centered approaches.',
      ar: 'فهم التغيير المؤسسي وتمكينه بمناهج تضع الإنسان في المركز.',
    },
    role: { en: 'Enables implementation and adoption.', ar: 'تمكين التطبيق والتبنّي.' },
    focus: {
      en: ['Organizational culture', 'Change adoption', 'Stakeholder engagement', 'Change communication', 'Change readiness', 'Employee engagement', 'Human-centered transformation'],
      ar: ['الثقافة المؤسسية', 'تبنّي التغيير', 'إشراك أصحاب المصلحة', 'التواصل في التغيير', 'الجاهزية للتغيير', 'ارتباط الموظفين', 'التحوّل المتمحور حول الإنسان'],
    },
    asset: { en: 'Human-Centered Change Toolkit', ar: 'حقيبة التغيير المتمحور حول الإنسان' },
  },
  {
    id: 'behavior',
    name: { en: 'Behavioral Science', ar: 'العلوم السلوكية' },
    short: { en: 'Behavioral Science', ar: 'العلوم السلوكية' },
    level: 'emerging',
    description: {
      en: 'Exploring human behavior and the factors that influence decisions, actions and responses to change.',
      ar: 'أستكشف السلوك الإنساني والعوامل التي تؤثر في القرارات والأفعال والاستجابة للتغيير.',
    },
    role: { en: 'Helps understand human behavior.', ar: 'فهم السلوك الإنساني.' },
    focus: {
      en: ['Behavioral insights', 'Decision-making', 'Cognitive biases', 'Behavioral barriers', 'Organizational psychology', 'Behavior change', 'Evidence-informed interventions'],
      ar: ['الرؤى السلوكية', 'اتخاذ القرار', 'التحيّزات المعرفية', 'العوائق السلوكية', 'علم النفس التنظيمي', 'تغيير السلوك', 'تدخّلات مستنيرة بالأدلة'],
    },
    asset: { en: 'Behavioral Barriers Diagnostic Tool', ar: 'أداة تشخيص العوائق السلوكية' },
  },
  {
    id: 'initiatives',
    name: { en: 'Initiative Design & Execution', ar: 'تصميم المبادرات وتنفيذها' },
    short: { en: 'Initiatives', ar: 'المبادرات' },
    level: 'demonstrated',
    description: {
      en: 'Transforming ideas into structured, actionable and meaningful initiatives.',
      ar: 'تحويل الأفكار إلى مبادرات منظّمة وقابلة للتنفيذ وذات معنى.',
    },
    role: { en: 'Turns ideas into action.', ar: 'تحويل الأفكار إلى فعل.' },
    focus: {
      en: ['Initiative design', 'Program development', 'Strategic planning', 'Partnership development', 'Community building', 'Program execution', 'Implementation planning', 'Sustainability'],
      ar: ['تصميم المبادرات', 'تطوير البرامج', 'التخطيط الاستراتيجي', 'بناء الشراكات', 'بناء المجتمعات', 'تنفيذ البرامج', 'تخطيط التنفيذ', 'الاستدامة'],
    },
    asset: { en: 'Initiative Design & Execution Canvas', ar: 'لوحة تصميم المبادرات وتنفيذها' },
  },
  {
    id: 'impact',
    name: { en: 'Impact Measurement', ar: 'قياس الأثر' },
    short: { en: 'Impact', ar: 'قياس الأثر' },
    level: 'growing',
    description: {
      en: 'Exploring how initiatives, programs and interventions can demonstrate meaningful and measurable outcomes.',
      ar: 'كيف تُثبت المبادرات والبرامج والتدخّلات نتائج ذات معنى وقابلة للقياس.',
    },
    role: { en: 'Evaluates outcomes and informs improvement.', ar: 'تقييم النتائج وتوجيه التحسين.' },
    focus: {
      en: ['Theory of Change', 'Logic models', 'Social impact measurement', 'Program evaluation', 'Outcome measurement', 'Performance indicators', 'Learning and improvement'],
      ar: ['نظرية التغيير', 'النماذج المنطقية', 'قياس الأثر الاجتماعي', 'تقييم البرامج', 'قياس النتائج', 'مؤشرات الأداء', 'التعلّم والتحسين'],
    },
    asset: { en: 'Community Impact Measurement Framework', ar: 'إطار قياس الأثر المجتمعي' },
  },
  {
    id: 'speaking',
    name: { en: 'Public Speaking', ar: 'الخطابة والإلقاء' },
    short: { en: 'Speaking', ar: 'الإلقاء' },
    level: 'demonstrated',
    description: {
      en: 'Using communication and storytelling to share knowledge, facilitate dialogue and inspire meaningful conversations.',
      ar: 'توظيف التواصل والسرد لنقل المعرفة، وتيسير الحوار، وإثارة نقاشات ذات معنى.',
    },
    role: { en: 'Enables knowledge sharing.', ar: 'نقل المعرفة ومشاركتها.' },
    focus: {
      en: ['Public speaking', 'Panel discussions', 'Workshop facilitation', 'Knowledge sharing', 'Professional presentations', 'Storytelling', 'Moderation'],
      ar: ['التحدّث أمام الجمهور', 'الجلسات الحوارية', 'تيسير ورش العمل', 'مشاركة المعرفة', 'العروض المهنية', 'السرد القصصي', 'إدارة الحوار'],
    },
  },
  {
    id: 'international',
    name: { en: 'International Representation', ar: 'التمثيل الدولي' },
    short: { en: 'International', ar: 'الدولي' },
    level: 'demonstrated',
    description: {
      en: 'Engaging with global communities, exchanging knowledge and contributing to international dialogue.',
      ar: 'التفاعل مع المجتمعات العالمية، وتبادل المعرفة، والإسهام في الحوار الدولي.',
    },
    role: { en: 'Enables global engagement and knowledge exchange.', ar: 'التفاعل العالمي وتبادل المعرفة.' },
    focus: {
      en: ['International conferences', 'Youth representation', 'Cross-cultural communication', 'Global leadership', 'International collaboration', 'Knowledge exchange', 'Partnership building'],
      ar: ['المؤتمرات الدولية', 'تمثيل الشباب', 'التواصل بين الثقافات', 'القيادة العالمية', 'التعاون الدولي', 'تبادل المعرفة', 'بناء الشراكات'],
    },
    asset: { en: 'Global Representation Playbook', ar: 'دليل المشاركة الدولية' },
  },
];

export const pillarById = (id: PillarId) => pillars.find((p) => p.id === id)!;
export const pillarIndex = (id: PillarId) => pillars.findIndex((p) => p.id === id);
