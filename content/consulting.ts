// Management Consulting: landing copy and three case studies.
// Every text and figure lives here so it can be reviewed and edited in one place.
// Confidential engagements: never add client names, logos, internal project names
// or anything that identifies the institution, facility or company.

type T = { en: string; ar: string };

/** Icon names map to Lucide icons in components/consulting.tsx. */
export type IconName =
  | 'network' | 'megaphone' | 'workflow' | 'users' | 'target' | 'lightbulb' | 'dashboard'
  | 'messages' | 'clipboard' | 'search' | 'listOrdered' | 'listChecks' | 'sparkles';

export type Contribution = {
  icon: IconName;
  title: T;
  body: T[]; // paragraphs before the list / diagram
  bullets?: T[];
  diagram?: { icon: IconName; label: T; title: T; text: T }[];
  after?: T[]; // paragraphs after the list / diagram
};

/** A metric with a figure, or (no value) a qualitative output shown with an icon. */
export type Metric = { value?: string; icon?: IconName; label: T };

export type CaseStudy = {
  slug: string;
  icon: IconName;
  sector: T;
  focus: T;
  title: T;
  description: T;
  tags: T[];
  outcomesTitle: T;
  outcomesNote?: T;
  metrics?: Metric[];
  deliverables?: { icon: IconName; label: T }[];
  context: T[];
  role: T[];
  contributions: Contribution[];
  capabilities: T[];
  quote: T;
};

export const consultingIntro: T = {
  en: 'My management consulting experience spans change management, organizational culture, innovation, communication, and operational excellence. My work focuses on understanding organizational challenges, translating strategic designs into actionable plans, developing initiatives and practical frameworks, and engaging stakeholders throughout transformation journeys.',
  ar: 'عملت في الاستشارات الإدارية على مشاريع تتقاطع فيها إدارة التغيير والثقافة المؤسسية والابتكار والاتصال والتميز التشغيلي. وتركزت مساهماتي على فهم التحديات المؤسسية، وترجمة التصاميم والتوجهات إلى خطط تنفيذية، وتصميم المبادرات والأدوات، وإشراك أصحاب المصلحة في رحلة التحول.',
};

export const consultingLabels = {
  title: { en: 'Management Consulting', ar: 'الاستشارات الإدارية' },
  selected: { en: 'Selected Case Studies', ar: 'دراسات حالة مختارة' },
  explore: { en: 'Explore Case Study', ar: 'استكشف المشروع' },
  sector: { en: 'Sector', ar: 'القطاع' },
  focus: { en: 'Focus', ar: 'المجال' },
  context: { en: 'Project Context', ar: 'سياق المشروع' },
  role: { en: 'My Role', ar: 'دوري في المشروع' },
  contributions: { en: 'Key Contributions', ar: 'أبرز المساهمات' },
  capabilities: { en: 'Professional Capabilities', ar: 'القدرات المهنية' },
  reflection: { en: 'A Reflection from Practice', ar: 'رؤية من التجربة' },
  others: { en: 'Explore Other Projects', ar: 'مشاريع أخرى' },
  back: { en: 'Back to Management Consulting', ar: 'العودة إلى الاستشارات الإدارية' },
  author: { en: 'Ahad Alnemari', ar: 'عهد النمري' },
  confidential: {
    en: 'Client names and identifying details are withheld to respect confidentiality.',
    ar: 'لا تُذكر أسماء العملاء أو أي تفاصيل تكشف هويتهم، احتراماً للسرية المهنية.',
  },
};

export const caseStudies: CaseStudy[] = [
  // ───────────────────────── CASE STUDY 01 ─────────────────────────
  {
    slug: 'organizational-culture-transformation',
    icon: 'network',
    sector: { en: 'Higher Education', ar: 'التعليم العالي' },
    focus: { en: 'Organizational Culture, Change Management & Innovation', ar: 'الثقافة المؤسسية، إدارة التغيير والابتكار' },
    title: { en: 'Organizational Culture Transformation', ar: 'التحول الثقافي المؤسسي' },
    description: {
      en: 'Activating the target organizational culture through internal capability building, initiative design, and the use of design thinking to address cultural challenges.',
      ar: 'تفعيل الثقافة المؤسسية المستهدفة من خلال بناء القدرات الداخلية، وتصميم المبادرات، وتوظيف التفكير التصميمي لمعالجة التحديات الثقافية.',
    },
    tags: [
      { en: 'Organizational Culture', ar: 'الثقافة المؤسسية' },
      { en: 'Design Thinking', ar: 'التفكير التصميمي' },
      { en: 'Capability Building', ar: 'بناء القدرات' },
    ],
    outcomesTitle: { en: 'Key Project Outputs', ar: 'أبرز مخرجات المشروع' },
    metrics: [
      { value: '100', label: { en: 'Culture ambassadors in the ambassadors network', ar: 'سفير للثقافة المؤسسية ضمن شبكة السفراء' } },
      { value: '5', label: { en: 'Quick-win cultural initiatives, with charters developed and implemented', ar: 'مبادرات ثقافية سريعة التنفيذ تم تطوير مواثيقها وتنفيذها' } },
      { icon: 'lightbulb', label: { en: 'A collaborative innovation journey using Design Thinking', ar: 'رحلة ابتكار تشاركي باستخدام منهجية التفكير التصميمي' } },
    ],
    context: [{
      en: 'As part of a higher education institution’s transformation journey, there was a need to understand the prevailing organizational culture and evolve it in support of the institution’s future direction. The project covered diagnosing the current culture, designing the target culture and its pillars, and activating it through a set of initiatives and organizational interventions.',
      ar: 'في إطار رحلة تحول إحدى مؤسسات التعليم العالي، برزت الحاجة إلى فهم الثقافة المؤسسية السائدة وتطويرها بما يدعم التوجهات المستقبلية للمؤسسة. شمل المشروع تشخيص الثقافة الحالية، وتصميم الثقافة المستهدفة وركائزها، وتفعيلها من خلال مجموعة من المبادرات والتدخلات المؤسسية.',
    }],
    role: [{
      en: 'I joined the project during the implementation phase. My contribution focused on translating the approved designs and direction into clear implementation plans, building internal capabilities, designing initiatives and supporting their delivery, and applying collaborative innovation methods to address organizational challenges.',
      ar: 'انضممت إلى المشروع خلال مرحلة التنفيذ، حيث تركزت مساهمتي على ترجمة التصاميم والتوجهات المعتمدة إلى خطط تنفيذية واضحة، وبناء القدرات الداخلية، وتصميم المبادرات ودعم تنفيذها، وتوظيف منهجيات الابتكار التشاركي لمعالجة التحديات المؤسسية.',
    }],
    contributions: [
      {
        icon: 'users',
        title: { en: 'Activating the Culture Ambassadors Network', ar: 'تفعيل شبكة سفراء الثقافة المؤسسية' },
        body: [{
          en: 'I contributed to turning the approved design of the culture ambassadors network into a clear implementation plan, aimed at enabling 100 culture ambassadors through:',
          ar: 'المساهمة في تحويل التصميم المعتمد لشبكة سفراء الثقافة إلى خطة تنفيذية واضحة، تستهدف تمكين 100 سفير للثقافة المؤسسية من خلال:',
        }],
        bullets: [
          { en: 'Building the knowledge and capabilities needed to support the cultural transformation through workshops.', ar: 'بناء القدرات والمعارف اللازمة لدعم التحول الثقافي عبر ورش العمل.' },
          { en: 'Engaging ambassadors in delivering priority cultural initiatives.', ar: 'إشراك السفراء في تنفيذ المبادرات الثقافية ذات الأولوية.' },
          { en: 'Preparing ambassadors to transfer knowledge and build the capabilities of future cohorts, supporting the program’s sustainability.', ar: 'تأهيل السفراء لنقل المعرفة وبناء قدرات الدفعات المستقبلية، بما يدعم استدامة البرنامج.' },
        ],
      },
      {
        icon: 'target',
        title: { en: 'Designing and Delivering Cultural Initiatives', ar: 'تصميم وتنفيذ المبادرات الثقافية' },
        body: [
          {
            en: 'I developed the charters for five quick-win initiatives, responding to needs identified during the cultural diagnosis and through engagement with stakeholders.',
            ar: 'تطوير مواثيق خمس مبادرات سريعة التنفيذ (Quick Wins)، استجابة للاحتياجات التي تم رصدها خلال تشخيص الحالة الثقافية والتفاعل مع أصحاب المصلحة.',
          },
          {
            en: 'My contribution included defining each initiative’s objectives, scope, and deliverables, and supporting their implementation, helping translate diagnostic findings into practical organizational interventions.',
            ar: 'شملت مساهمتي تحديد أهداف المبادرات ونطاقها ومخرجاتها، ودعم تنفيذها، بما يسهم في تحويل نتائج التشخيص إلى تدخلات مؤسسية عملية.',
          },
        ],
      },
      {
        icon: 'lightbulb',
        title: { en: 'Designing and Delivering the Ideation Lab', ar: 'تصميم وتنفيذ مختبر الأفكار' },
        body: [{
          en: 'I designed and delivered an end-to-end collaborative innovation journey based on Design Thinking, a methodology that places people and their needs at the center of developing solutions.',
          ar: 'تصميم وتنفيذ رحلة متكاملة للابتكار التشاركي، بالاعتماد على منهجية التفكير التصميمي (Design Thinking)، التي تضع الإنسان واحتياجاته في صميم عملية تطوير الحلول.',
        }],
        diagram: [
          {
            icon: 'search',
            label: { en: 'Stage one', ar: 'المرحلة الأولى' },
            title: { en: 'Problem Discovery', ar: 'فهم التحديات' },
            text: {
              en: 'Exploring cultural challenges, understanding stakeholders’ experiences and needs, and analyzing the root causes of each challenge.',
              ar: 'استكشاف التحديات الثقافية، وفهم تجارب أصحاب المصلحة واحتياجاتهم، وتحليل الأسباب الجذرية للتحديات.',
            },
          },
          {
            icon: 'lightbulb',
            label: { en: 'Stage two', ar: 'المرحلة الثانية' },
            title: { en: 'Solution Ideation', ar: 'تطوير الحلول' },
            text: {
              en: 'Applying design thinking tools and collaborative ideation to develop solutions and initiatives that respond to the identified challenges.',
              ar: 'توظيف أدوات التفكير التصميمي وتوليد الأفكار بشكل تشاركي، لتطوير حلول ومبادرات تستجيب للتحديات المرصودة.',
            },
          },
        ],
        after: [{
          en: 'The journey produced a set of proposed initiatives for implementation in future phases of the program.',
          ar: 'أسهمت الرحلة في تطوير مجموعة من المبادرات المقترحة للتنفيذ خلال المراحل المستقبلية من البرنامج.',
        }],
      },
      {
        icon: 'dashboard',
        title: { en: 'Supporting Program Governance', ar: 'دعم حوكمة البرنامج' },
        body: [{
          en: 'I supported program governance by tracking the progress of initiatives and preparing presentations and materials for the steering committee to support oversight and decision-making.',
          ar: 'المساهمة في دعم أعمال حوكمة البرنامج، ومتابعة تقدم المبادرات، وإعداد العروض والمخرجات الموجهة للجنة التوجيهية لدعم المتابعة واتخاذ القرار.',
        }],
      },
    ],
    capabilities: [
      { en: 'Organizational Culture', ar: 'الثقافة المؤسسية' },
      { en: 'Change Management', ar: 'إدارة التغيير' },
      { en: 'Strategy Execution', ar: 'تنفيذ الاستراتيجية' },
      { en: 'Design Thinking', ar: 'التفكير التصميمي' },
      { en: 'Innovation Facilitation', ar: 'تيسير الابتكار' },
      { en: 'Capability Building', ar: 'بناء القدرات' },
      { en: 'Stakeholder Engagement', ar: 'إشراك أصحاب المصلحة' },
      { en: 'Initiative Design', ar: 'تصميم المبادرات' },
      { en: 'Program Governance', ar: 'حوكمة البرامج' },
    ],
    quote: {
      en: 'Organizational culture is not defined by the values an institution declares, but by the practices its people experience. Meaningful transformation begins when people become participants in shaping change, rather than simply receiving it.',
      ar: 'لا تُقاس الثقافة المؤسسية بما تعلنه المؤسسة من قيم، بل بما يعيشه أفرادها من ممارسات. ويبدأ التحول الحقيقي حين يصبح الإنسان شريكاً في صناعة التغيير، لا مجرد متلقٍ له.',
    },
  },

  // ───────────────────────── CASE STUDY 02 ─────────────────────────
  {
    slug: 'change-enablement-stakeholder-engagement',
    icon: 'megaphone',
    sector: { en: 'Higher Education & Healthcare', ar: 'التعليم العالي والرعاية الصحية' },
    focus: { en: 'Change Management, Strategic Communication & Stakeholder Engagement', ar: 'إدارة التغيير، الاتصال الاستراتيجي وإشراك أصحاب المصلحة' },
    title: { en: 'Change Enablement & Stakeholder Engagement', ar: 'تمكين التغيير وإشراك أصحاب المصلحة' },
    description: {
      en: 'Preparing the organizational community for change through strategic communication, listening to stakeholders, and activating participation in the transformation journey.',
      ar: 'تهيئة المجتمع المؤسسي للتغيير من خلال الاتصال الاستراتيجي، والاستماع لأصحاب المصلحة، وتفعيل المشاركة في رحلة التحول.',
    },
    tags: [
      { en: 'Change Management', ar: 'إدارة التغيير' },
      { en: 'Strategic Communication', ar: 'الاتصال الاستراتيجي' },
      { en: 'Stakeholder Engagement', ar: 'إشراك أصحاب المصلحة' },
    ],
    outcomesTitle: { en: 'Key Program Outcomes', ar: 'أبرز مخرجات البرنامج' },
    outcomesNote: {
      en: 'Collective program outcomes, delivered by the wider program team.',
      ar: 'مخرجات جماعية للبرنامج، تحققت بجهود فريق البرنامج.',
    },
    metrics: [
      { value: '70,000+', label: { en: 'Communication reach', ar: 'نطاق الوصول الاتصالي' } },
      { value: '2,000+', label: { en: 'Change champions in the network', ar: 'سفير للتحول ضمن الشبكة' } },
      { value: '150', label: { en: 'Hackathon teams', ar: 'فريقاً مشاركاً في الهاكاثون' } },
      { value: '2,500', label: { en: 'Town hall reach', ar: 'نطاق الوصول عبر اللقاء المفتوح' } },
    ],
    context: [
      {
        en: 'The program was built on the idea that change does not begin by waiting for a strategy, but by taking the initiative to shape it.',
        ar: 'انطلق البرنامج من مفهوم أن التغيير لا يبدأ بانتظار الاستراتيجية، بل بالمبادرة إلى صناعته.',
      },
      {
        en: 'It aimed to prepare the organizational community for change and to engage stakeholders in the transformation journey by listening to their needs, understanding the challenges they face, and activating quick-win initiatives that respond to those needs.',
        ar: 'استهدف البرنامج تهيئة المجتمع المؤسسي للتغيير، وإشراك أصحاب المصلحة في رحلة التحول من خلال الاستماع إلى احتياجاتهم، وفهم التحديات التي تواجههم، وتفعيل مبادرات سريعة التنفيذ تستجيب لهذه الاحتياجات.',
      },
      {
        en: 'The program ran across two main phases, the first within an academic environment and the second within a healthcare facility, reflecting the different nature of the stakeholders and work environments in each.',
        ar: 'امتد البرنامج عبر مرحلتين رئيسيتين، الأولى على مستوى البيئة الأكاديمية، والثانية على مستوى منشأة صحية، بما يراعي اختلاف طبيعة أصحاب المصلحة وبيئات العمل.',
      },
    ],
    role: [{
      en: 'My contribution focused on change management and organizational communication: developing and executing the communication campaign framework, supporting listening and stakeholder engagement activities, and helping to activate the activities that supported the transformation journey.',
      ar: 'تركزت مساهمتي على إدارة التغيير والاتصال المؤسسي، من خلال تطوير إطار حملة التواصل وتنفيذها، ودعم أنشطة الاستماع وإشراك أصحاب المصلحة، والمساهمة في تفعيل الأنشطة الداعمة لرحلة التحول.',
    }],
    contributions: [
      {
        icon: 'megaphone',
        title: { en: 'Designing and Executing the Communication Campaign', ar: 'تصميم وتنفيذ حملة التواصل' },
        body: [{
          en: 'I developed the framework for the communication campaign supporting the program and executed its communication deliverables, with the aim of raising awareness of the transformation journey, encouraging participation, and embedding the idea of taking the initiative in change.',
          ar: 'تطوير إطار حملة التواصل الداعمة للبرنامج وتنفيذ مخرجاتها الاتصالية، بهدف تعزيز الوعي برحلة التحول، وتحفيز المشاركة، وترسيخ مفهوم المبادرة بالتغيير.',
        }],
      },
      {
        icon: 'messages',
        title: { en: 'Listening and Stakeholder Engagement', ar: 'الاستماع وإشراك أصحاب المصلحة' },
        body: [
          {
            en: 'I contributed to delivering listening sessions and direct meetings with stakeholders across organizational units, to understand their needs, challenges, and aspirations.',
            ar: 'المساهمة في تنفيذ جلسات الاستماع واللقاءات المباشرة مع أصحاب المصلحة من مختلف الوحدات المؤسسية، بهدف فهم احتياجاتهم وتحدياتهم وتطلعاتهم.',
          },
          {
            en: 'These activities supported the identification of improvement opportunities and quick-win initiatives, helping the program respond to the actual needs of the organizational community.',
            ar: 'دعمت هذه الأنشطة عملية تحديد فرص التحسين والمبادرات سريعة التنفيذ، بما يعزز استجابة البرنامج للاحتياجات الفعلية للمجتمع المؤسسي.',
          },
        ],
      },
      {
        icon: 'lightbulb',
        title: { en: 'Enabling Collaborative Innovation', ar: 'تفعيل الابتكار التشاركي' },
        body: [{
          en: 'I contributed to delivering an organizational hackathon as one of the mechanisms for engaging stakeholders in creating solutions, encouraging innovation, and developing ideas that respond to challenges and support the transformation journey.',
          ar: 'المساهمة في تنفيذ هاكاثون مؤسسي، بوصفه إحدى آليات إشراك أصحاب المصلحة في صناعة الحلول، وتحفيز الابتكار، وتطوير الأفكار التي تستجيب للتحديات وتدعم رحلة التحول.',
        }],
      },
      {
        icon: 'network',
        title: { en: 'Activating the Change Champions Network and Organizational Engagement', ar: 'تفعيل شبكة سفراء التحول والمشاركة المؤسسية' },
        body: [{
          en: 'I supported the activities that activated the change champions network, alongside open organizational town halls, to strengthen dialogue and participation and to broaden engagement with the change journey.',
          ar: 'المساهمة في دعم الأنشطة المرتبطة بتنشيط شبكة سفراء التحول، إلى جانب دعم اللقاءات المؤسسية المفتوحة، بهدف تعزيز الحوار والمشاركة وتوسيع نطاق التفاعل مع رحلة التغيير.',
        }],
      },
    ],
    capabilities: [
      { en: 'Change Management', ar: 'إدارة التغيير' },
      { en: 'Strategic Communication', ar: 'الاتصال الاستراتيجي' },
      { en: 'Campaign Design & Execution', ar: 'تصميم الحملات وتنفيذها' },
      { en: 'Stakeholder Engagement', ar: 'إشراك أصحاب المصلحة' },
      { en: 'Change Readiness', ar: 'الجاهزية للتغيير' },
      { en: 'Change Champion Networks', ar: 'شبكات سفراء التغيير' },
      { en: 'Collaborative Innovation', ar: 'الابتكار التشاركي' },
      { en: 'Transformation Enablement', ar: 'تمكين التحول' },
    ],
    quote: {
      en: 'Change does not begin by waiting for a strategy. It begins when people recognize their role in shaping the future. Communication then becomes more than a channel for messages; it becomes a means of enabling participation and preparing people for change.',
      ar: 'التغيير لا يبدأ بانتظار الاستراتيجية، بل حين يدرك الأفراد أن لهم دوراً في صناعة المستقبل. وهنا يتحول الاتصال من وسيلة لنقل الرسائل إلى أداة لبناء المشاركة وتهيئة الإنسان للتغيير.',
    },
  },

  // ───────────────────────── CASE STUDY 03 ─────────────────────────
  {
    slug: 'executive-office-enablement',
    icon: 'workflow',
    sector: { en: 'Consumer Goods', ar: 'المنتجات الاستهلاكية' },
    focus: { en: 'Operating Models, Operational Excellence & Stakeholder Management', ar: 'النماذج التشغيلية، التميز التشغيلي وإدارة أصحاب المصلحة' },
    title: { en: 'Executive Office Enablement & Operational Excellence', ar: 'تفعيل وتطوير أعمال المكتب التنفيذي' },
    description: {
      en: 'Developing the frameworks, tools, and administrative procedures that support the activation of the executive office operating model and the organization of its work.',
      ar: 'تطوير الأطر والأدوات والإجراءات الإدارية التي تدعم تفعيل النموذج التشغيلي للمكتب التنفيذي وتنظيم أعماله.',
    },
    tags: [
      { en: 'Operational Excellence', ar: 'التميز التشغيلي' },
      { en: 'Framework Development', ar: 'تطوير الأطر' },
      { en: 'Operating Model Enablement', ar: 'تفعيل النموذج التشغيلي' },
    ],
    outcomesTitle: { en: 'Key Deliverables', ar: 'أبرز المخرجات' },
    deliverables: [
      { icon: 'network', label: { en: 'Stakeholder Management Framework', ar: 'إطار إدارة أصحاب المصلحة' } },
      { icon: 'listOrdered', label: { en: 'Events Prioritization Framework', ar: 'إطار تقييم الفعاليات وترتيب الأولويات' } },
      { icon: 'clipboard', label: { en: 'Administrative Protocols', ar: 'البروتوكولات والإجراءات الإدارية' } },
      { icon: 'listChecks', label: { en: 'Operational Tools & Checklists', ar: 'أدوات وقوائم تحقق تشغيلية' } },
    ],
    context: [
      {
        en: 'As part of building organizational capabilities, there was a need to activate the Office of the CEO and to design an operating model that defines its scope, roles, and ways of working, and strengthens its ability to coordinate across the organization and support executive leadership.',
        ar: 'في إطار تطوير القدرات المؤسسية، برزت الحاجة إلى تفعيل مكتب الرئيس التنفيذي وتصميم نموذج تشغيلي يحدد نطاق أعماله وأدواره وآليات عمله، ويعزز قدرته على التنسيق المؤسسي ودعم القيادة التنفيذية.',
      },
      {
        en: 'The project included designing the target operating model for the executive office and developing the frameworks, tools, and procedures needed to activate its work.',
        ar: 'شمل المشروع تصميم النموذج التشغيلي المستهدف للمكتب التنفيذي، وتطوير الأطر والأدوات والإجراءات اللازمة لتفعيل أعماله.',
      },
    ],
    role: [{
      en: 'My contribution focused on understanding the operational and administrative needs of the executive office and translating them into practical frameworks, tools, and procedures, supporting the activation of the target operating model and the organization of administrative and executive work.',
      ar: 'تركزت مساهمتي على فهم الاحتياجات التشغيلية والإدارية للمكتب التنفيذي وترجمتها إلى أطر عمل وأدوات وإجراءات عملية، بما يدعم تفعيل النموذج التشغيلي المستهدف وتنظيم الأعمال الإدارية والتنفيذية.',
    }],
    contributions: [
      {
        icon: 'network',
        title: { en: 'Developing the Stakeholder and Events Management Framework', ar: 'تطوير إطار إدارة أصحاب المصلحة والفعاليات' },
        body: [{
          en: 'I developed a framework to support the organization and management of executive engagements and stakeholder relationships, including:',
          ar: 'تطوير إطار عمل يدعم تنظيم وإدارة المشاركات التنفيذية والعلاقات مع أصحاب المصلحة، من خلال:',
        }],
        bullets: [
          { en: 'Mapping and categorizing stakeholders.', ar: 'حصر وتصنيف أصحاب المصلحة.' },
          { en: 'Tracking events and opportunities relevant to the organization.', ar: 'رصد الفعاليات والفرص ذات الصلة بالمؤسسة.' },
          { en: 'Developing a mechanism to assess events and prioritize participation.', ar: 'تطوير آلية لتقييم الفعاليات وترتيب أولويات المشاركة فيها.' },
          { en: 'Defining the appropriate levels of executive and organizational participation.', ar: 'تحديد مستويات المشاركة التنفيذية والمؤسسية المناسبة.' },
        ],
        after: [{
          en: 'The framework was designed to support decisions on external engagements and to direct efforts toward opportunities aligned with the organization’s priorities.',
          ar: 'استهدف الإطار دعم اتخاذ القرارات المتعلقة بالمشاركات الخارجية وتوجيه الجهود نحو الفرص ذات الصلة بأولويات المؤسسة.',
        }],
      },
      {
        icon: 'clipboard',
        title: { en: 'Developing Administrative Protocols and Procedures', ar: 'تطوير البروتوكولات والإجراءات الإدارية' },
        body: [{
          en: 'I developed administrative protocols and procedures to organize the executive office’s work and standardize operational practices, covering:',
          ar: 'تطوير بروتوكولات وإجراءات إدارية تدعم تنظيم أعمال المكتب التنفيذي وتوحيد الممارسات التشغيلية، بما يشمل:',
        }],
        bullets: [
          { en: 'Organizing executive meetings and visits.', ar: 'تنظيم الاجتماعات والزيارات التنفيذية.' },
          { en: 'Guest reception and hosting procedures.', ar: 'إجراءات استقبال واستضافة الضيوف.' },
          { en: 'Meeting preparation and coordination with relevant parties.', ar: 'التحضير للاجتماعات والتنسيق مع الأطراف المعنية.' },
          { en: 'Defining readiness and execution requirements.', ar: 'تحديد متطلبات الجاهزية والتنفيذ.' },
          { en: 'Developing supporting tools and checklists.', ar: 'تطوير الأدوات وقوائم التحقق المساندة.' },
        ],
      },
      {
        icon: 'workflow',
        title: { en: 'Supporting Operating Model Activation', ar: 'دعم تفعيل النموذج التشغيلي' },
        body: [{
          en: 'I translated operational and administrative needs into practical frameworks, tools, and procedures that support the activation of the executive office’s target operating model.',
          ar: 'ترجمة الاحتياجات التشغيلية والإدارية إلى أطر وأدوات وإجراءات عملية تدعم تفعيل النموذج التشغيلي المستهدف للمكتب التنفيذي.',
        }],
      },
    ],
    capabilities: [
      { en: 'Operating Model Enablement', ar: 'تفعيل النماذج التشغيلية' },
      { en: 'Operational Excellence', ar: 'التميز التشغيلي' },
      { en: 'Executive Office Enablement', ar: 'تفعيل المكاتب التنفيذية' },
      { en: 'Stakeholder Management', ar: 'إدارة أصحاب المصلحة' },
      { en: 'Framework Development', ar: 'تطوير الأطر' },
      { en: 'Process Design', ar: 'تصميم الإجراءات' },
      { en: 'Administrative Protocols', ar: 'البروتوكولات الإدارية' },
      { en: 'Prioritization', ar: 'ترتيب الأولويات' },
    ],
    quote: {
      en: 'Operational excellence is not about adding more procedures. It is about designing ways of working that simplify complexity, clarify responsibilities, and enable more consistent decisions.',
      ar: 'لا يكمن التميز التشغيلي في إضافة المزيد من الإجراءات، بل في تصميم آليات عمل تجعل التعقيد أكثر بساطة، والمسؤوليات أكثر وضوحاً، والقرارات أكثر اتساقاً.',
    },
  },
];
