import type { Locale } from '@/types/index';

/** Icon keys resolved to lucide components in page.tsx (keeps content serial). */
export type AboutIconKey =
  | 'bug'
  | 'building'
  | 'fileText'
  | 'eye'
  | 'target'
  | 'shield'
  | 'check'
  | 'userCheck'
  | 'refresh'
  | 'users';

export interface AboutAction {
  label: string;
  href: string;
  /** true → opens an external site in a new tab. */
  external?: boolean;
}

export interface AboutFeature {
  icon: AboutIconKey;
  title: string;
  desc: string;
}

export interface AboutContent {
  hero: {
    kicker: string;
    title: string;
    desc: string;
    primary: AboutAction; // Explore MasrBounty → /programs
    secondary: AboutAction; // Contact Us → #contact
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
  };
  vision: {
    kicker: string;
    title: string;
    text: string;
  };
  mission: {
    kicker: string;
    title: string;
    text: string;
  };
  whatWeDo: {
    kicker: string;
    title: string;
    lead: string;
    items: AboutFeature[];
  };
  values: {
    kicker: string;
    title: string;
    lead: string;
    items: AboutFeature[];
  };
  founder: {
    kicker: string;
    title: string;
    name: string;
    nameLatin: string;
    role: string;
    bio: string;
    photoAlt: string;
    initials: string;
  };
  contact: {
    kicker: string;
    title: string;
    desc: string;
    whatsappLabel: string;
    callLabel: string;
    directLabel: string;
    directDesc: string;
    hiddenNote: string;
  };
  finalCta: {
    title: string;
    desc: string;
    researcher: AboutAction; // → /register (role picker inside)
    organization: AboutAction; // → /register (role picker inside)
  };
}

/* ------------------------------------------------------------------ */
/* Arabic (default site language) — copy stays consistent with the     */
/* existing pages (footer, previous /about, /register panels).         */
/* ------------------------------------------------------------------ */

const ar: AboutContent = {
  hero: {
    kicker: 'عن المنصة',
    title: 'نبني مصرًا رقمية أكثر أمانًا',
    desc: 'MasrBounty منصة مصرية لبرامج مكافآت الثغرات تربط الباحثين الأمنيين بالشركات عبر برامج اختبار مصرّح بها ومنظمة — بنطاق معلن وقواعد واضحة ومكافآت عادلة.',
    primary: { label: 'استعرض المنصة', href: '/programs' },
    secondary: { label: 'تواصل معنا', href: '#contact' },
  },
  about: {
    kicker: 'من نحن',
    title: 'عن MasrBounty',
    paragraphs: [
      'MasrBounty منصة مصرية لبرامج مكافآت الثغرات (Bug Bounty) تربط الباحثين الأمنيين بالشركات والمؤسسات عبر برامج اختبار مصرّح بها ومنظمة. كل برنامج يُنشر بنطاق معلن وقواعد واضحة وجدول مكافآت لكل درجة خطورة، بحيث يحدث الاختبار داخل الحدود المصرّح بها فقط.',
      'للباحثين: تقارير موثقة ومسار معالجة واضح (استلام، فرز، معالجة، مكافأة)، ومحفظة وسجل مهني يبني سمعة حقيقية. وللشركات: نشر برامج عامة أو خاصة (بالدعوة)، وفرق بأدوار وصلاحيات محددة، ومسار مالي موثق بضمان المنصة وسجلات تدقيق كاملة.',
      'قاعدتنا الذهبية: الاختبار المصرّح فقط. أي مسح أو هجوم على أنظمة خارج نطاق البرنامج المعلن ممنوع ويُعد مخالفة، والنزاعات تُحسم عبر مسار مراجعة موثق يضمن حق الطرفين.',
    ],
  },
  vision: {
    kicker: 'رؤيتنا',
    title: 'رؤيتنا — Our Vision',
    text: 'أن نكون البيئة المصرية الموثوقة التي يجتمع فيها الباحثون الأمنيون والشركات لبناء إنترنت أكثر أمانًا — بيئة يجد فيها كل ثغرة طريقها إلى من يصلحها، ويُكافأ فيها الالتزام والعمل المنهجي قبل كل شيء.',
  },
  mission: {
    kicker: 'مهمتنا',
    title: 'مهمتنا — Our Mission',
    text: 'تمكين الباحثين الأمنيين من الإبلاغ عن الثغرات عبر مسار موثق وآمن، وتمكين الشركات من استقبال هذه التقارير وإدارتها ومعالجتها بمنهجية واضحة — مع شفافية كاملة في النطاق والقواعد والمكافآت.',
  },
  whatWeDo: {
    kicker: 'ماذا نفعل',
    title: 'ماذا نفعل — What We Do',
    lead: 'مسارات عمل تغطي دورة الإبلاغ عن الثغرات كاملة: من أول بلاغ إلى الإصلاح والمكافأة.',
    items: [
      {
        icon: 'bug',
        title: 'الإبلاغ عن الثغرات — Vulnerability Reporting',
        desc: 'تقارير ثغرات على برامج منشورة بنطاق معلن، وتابع حالة تقريرك خطوة بخطوة: استلام، فرز، معالجة، ثم مكافأة.',
      },
      {
        icon: 'building',
        title: 'التعاون عبر برامج المكافآت — Bug Bounty Collaboration',
        desc: 'برامج عامة أو خاصة (بالدعوة) بنطاق وقواعد وجدول مكافآت واضح لكل درجة خطورة، وتوثيق النطاق عبر DNS.',
      },
      {
        icon: 'users',
        title: 'مجتمع الباحثين الأمنيين — Security Researcher Community',
        desc: 'نقاط تُحسب تلقائيًا من التقارير المقبولة، وشارات إنجاز، ولوحة متصدرين، وقاعة مشاهير بموافقتك.',
      },
      {
        icon: 'fileText',
        title: 'إدارة تقارير الثغرات — Vulnerability Report Management',
        desc: 'فرق بأدوار وصلاحيات محددة (مالك، مسؤول، فرز، مشاهد)، ومسار مالي موثق بضمان المنصة وسجلات تدقيق كاملة.',
      },
      {
        icon: 'shield',
        title: 'الإفصاح المسؤول — Responsible Disclosure',
        desc: 'مسار مراجعة موثق يحسم النزاعات ويضمن حق الطرفين، وسياسة إفصاح مسؤول معلنة للمنصة نفسها.',
      },
    ],
  },
  values: {
    kicker: 'قيمنا',
    title: 'قيمنا — Our Values',
    lead: 'مبادئ تحكم كل برنامج وتقرير وتفاعل على المنصة.',
    items: [
      {
        icon: 'shield',
        title: 'الأمان — Security',
        desc: 'الاختبار المصرّح فقط، داخل نطاق معلن، وباحترام كامل لحدود الأنظمة وخصوصية بياناتها.',
      },
      {
        icon: 'eye',
        title: 'الشفافية — Transparency',
        desc: 'نطاق وقواعد وجداول مكافآت معلنة، وحالة واضحة لكل تقرير في كل مرحلة.',
      },
      {
        icon: 'check',
        title: 'المسؤولية — Responsibility',
        desc: 'إبلاغ مسؤول يحفظ بيانات الشركات، وحقوق محفوظة للباحث والشركة عبر مسار مراجعة موثق.',
      },
      {
        icon: 'userCheck',
        title: 'التعاون — Collaboration',
        desc: 'بيئة تجمع الباحثين والشركات والفرق حول هدف واحد: إصلاح الثغرات قبل استغلالها.',
      },
      {
        icon: 'refresh',
        title: 'التحسين المستمر — Continuous Improvement',
        desc: 'تطوير مستمر للمنصة والعمليات بناءً على ملاحظات المجتمع والدروس المستفادة من كل تقرير.',
      },
    ],
  },
  founder: {
    kicker: 'المؤسس',
    title: 'المؤسس — Founder',
    name: 'حازم الشاذلي',
    nameLatin: 'Hazem El Shazly',
    role: 'المؤسس ومدير المنصة — Founder & Platform Director',
    bio: 'حازم الشاذلي مؤسس منصة MasrBounty ومديرها. أطلق المنصة ليمنح الباحثين الأمنيين في مصر مسارًا موثقًا وآمنًا للإبلاغ عن الثغرات، ولكي تجد الشركات بيئة منظمة في مكان واحد لاستقبال التقارير ومعالجتها ومكافأة أصحابها — بنطاق معلن وقواعد واضحة واختبار مصرّح فقط. يقود رؤية المنصة وتطويرها، والتعاون المباشر مع الباحثين والشركات.',
    photoAlt: 'مكان مخصص لصورة المؤسس — تُضاف عند توفرها',
    initials: 'ح',
  },
  contact: {
    kicker: 'التواصل',
    title: 'تواصل مع المؤسس ومدير المنصة — Contact the Founder & Platform Director',
    desc: 'للقضايا المهمة المتعلقة بالمنصة أو للاستفسارات المباشرة، تواصل عبر القنوات التالية.',
    whatsappLabel: 'واتساب — WhatsApp',
    callLabel: 'اتصال مباشر',
    directLabel: 'قناة التواصل المباشر',
    directDesc: 'افتح تذكرة دعم يتابعها فريق المنصة عبر صفحة التواصل الرسمية.',
    hiddenNote:
      'قنوات التواصل المباشر مع المؤسس قيد التثبيت — استخدم قناة التواصل الرسمية في الوقت الحالي.',
  },
  finalCta: {
    title: 'لنبنِ مستقبلًا رقميًا أكثر أمانًا — معًا',
    desc: 'سواء كنت باحثًا يكتشف الثغرات أو جهة تريد حماية أنظمتها، مكانك هنا.',
    researcher: { label: 'انضم كباحث أمني — Join as a Researcher', href: '/register' },
    organization: { label: 'سجّل مؤسستك — Register Your Organization', href: '/register' },
  },
};

/* ------------------------------------------------------------------ */
/* English (cookie mb-locale=en) — headings and calls-to-action use the */
/* exact strings specified for this page.                              */
/* ------------------------------------------------------------------ */

const en: AboutContent = {
  hero: {
    kicker: 'About the platform',
    title: 'Building a Safer Digital Egypt',
    desc: 'MasrBounty is an Egyptian bug bounty platform connecting security researchers with organizations through authorized, well-structured testing programs — declared scope, clear rules, and fair rewards.',
    primary: { label: 'Explore MasrBounty', href: '/programs' },
    secondary: { label: 'Contact Us', href: '#contact' },
  },
  about: {
    kicker: 'About us',
    title: 'About MasrBounty',
    paragraphs: [
      'MasrBounty is an Egyptian bug bounty platform that connects security researchers with companies and institutions through authorized, structured testing programs. Every program is published with a declared scope, clear rules, and a reward table per severity level — so testing happens inside authorized boundaries only.',
      'For researchers: documented reports and a clear lifecycle (received, triaged, fixed, rewarded), a wallet, and a professional track record that builds real reputation. For companies: public or private (invite-only) programs, teams with defined roles and permissions, and a documented financial path backed by the platform with full audit logs.',
      "Our golden rule: authorized testing only. Any scan or attack on systems outside a program's declared scope is prohibited and treated as a violation, and disputes are settled through a documented review path that protects both sides.",
    ],
  },
  vision: {
    kicker: 'Our vision',
    title: 'Our Vision',
    text: "To be Egypt's trusted home where security researchers and organizations work together toward a safer internet — a place where every vulnerability finds its way to the people who can fix it, and where commitment and methodical work are rewarded above all.",
  },
  mission: {
    kicker: 'Our mission',
    title: 'Our Mission',
    text: 'To empower security researchers to report vulnerabilities through a documented, safe channel — and to empower organizations to receive, manage, and resolve those reports with a clear methodology, with full transparency in scope, rules, and rewards.',
  },
  whatWeDo: {
    kicker: 'What we do',
    title: 'What We Do',
    lead: 'Work streams that cover the full vulnerability reporting lifecycle: from the first report to the fix and the reward.',
    items: [
      {
        icon: 'bug',
        title: 'Vulnerability Reporting',
        desc: 'Submit vulnerability reports on published programs with a declared scope, and follow your report step by step: received, triaged, fixed, then rewarded.',
      },
      {
        icon: 'building',
        title: 'Bug Bounty Collaboration',
        desc: 'Public or private (invite-only) programs with clear scope, rules, and a reward table per severity level, with scope verified through DNS.',
      },
      {
        icon: 'users',
        title: 'Security Researcher Community',
        desc: 'Points counted automatically from accepted reports, achievement badges, a leaderboard, and a hall of fame — with your consent.',
      },
      {
        icon: 'fileText',
        title: 'Vulnerability Report Management',
        desc: 'Teams with defined roles and permissions (owner, admin, triage, viewer), and a documented financial path backed by the platform with full audit logs.',
      },
      {
        icon: 'shield',
        title: 'Responsible Disclosure',
        desc: 'A documented review path that settles disputes and protects both sides, and a published responsible disclosure policy for the platform itself.',
      },
    ],
  },
  values: {
    kicker: 'Our values',
    title: 'Our Values',
    lead: 'Principles that govern every program, every report, and every interaction on the platform.',
    items: [
      {
        icon: 'shield',
        title: 'Security',
        desc: 'Authorized testing only, inside a declared scope, with full respect for system boundaries and data privacy.',
      },
      {
        icon: 'eye',
        title: 'Transparency',
        desc: 'Declared scope, rules, and reward tables — and a clear status for every report at every stage.',
      },
      {
        icon: 'check',
        title: 'Responsibility',
        desc: 'Responsible reporting that protects company data, and rights preserved for both researcher and company through a documented review path.',
      },
      {
        icon: 'userCheck',
        title: 'Collaboration',
        desc: 'An environment that brings researchers, companies, and teams together around one goal: fixing vulnerabilities before they are exploited.',
      },
      {
        icon: 'refresh',
        title: 'Continuous Improvement',
        desc: 'Continuous development of the platform and its processes based on community feedback and the lessons learned from every report.',
      },
    ],
  },
  founder: {
    kicker: 'Founder',
    title: 'Founder',
    name: 'Hazem El Shazly',
    nameLatin: 'Hazem El Shazly',
    role: 'Founder & Platform Director',
    bio: "Hazem El Shazly is the founder of MasrBounty and leads the platform. He launched MasrBounty to give security researchers in Egypt a documented, safe channel for reporting vulnerabilities — and to give organizations one structured place to receive those reports, act on them, and reward the people behind them, under declared scope, clear rules, and authorized testing only. He leads the platform's vision, its development, and its direct collaboration with researchers and organizations.",
    photoAlt: "Placeholder reserved for the founder's photo — added once available",
    initials: 'H',
  },
  contact: {
    kicker: 'Contact',
    title: 'Contact the Founder & Platform Director',
    desc: 'For important platform matters or direct inquiries, reach out through the following channels.',
    whatsappLabel: 'WhatsApp',
    callLabel: 'Direct call',
    directLabel: 'Direct contact channel',
    directDesc: 'Open a support ticket followed by the platform team on the official contact page.',
    hiddenNote:
      'Direct channels to the founder are being finalized — please use the official contact channel for now.',
  },
  finalCta: {
    title: "Let's Build a Safer Digital Future Together",
    desc: 'Whether you are a researcher who discovers vulnerabilities or an organization that wants to protect its systems — there is a place for you here.',
    researcher: { label: 'Join as a Researcher', href: '/register' },
    organization: { label: 'Register Your Organization', href: '/register' },
  },
};

export const aboutContent: Record<Locale, AboutContent> = { ar, en };
