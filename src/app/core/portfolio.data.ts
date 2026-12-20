import { BiText } from './i18n.service';

export type TechIconId =
  | 'angular'
  | 'dotnet'
  | 'csharp'
  | 'flutter'
  | 'typescript'
  | 'postgresql'
  | 'redis'
  | 'signalr'
  | 'docker'
  | 'cloudinary'
  | 'railway'
  | 'cloudflare'
  | 'github'
  | 'figma'
  | 'design-to-code'
  | 'illustrator'
  | 'photoshop'
  | 'premiere'
  | 'brand'
  | 'stickers'
  | 'whatsapp';

export type TierId = 'engineering' | 'uiux' | 'creative';

export interface ToolItem {
  id: TechIconId;
  name: string;
  role: BiText;
}

export interface PyramidTier {
  id: TierId;
  accent: 'code' | 'ui' | 'craft';
  levelTag: BiText;
  title: BiText;
  tagline: BiText;
  targetSection: string;
  tools: ToolItem[];
}

export interface FigmaProject {
  id: string;
  mockupType: 'mobile' | 'storefront';
  badge: BiText;
  title: BiText;
  description: BiText;
  highlights: BiText[];
  tools: TechIconId[];
  figmaUrl: string;
}

export interface CreativePillar {
  icon: TechIconId;
  title: BiText;
  description: BiText;
  tag: BiText;
}

export interface JourneyStep {
  phase: string;
  accent: 'craft' | 'ui' | 'code';
  icon: TechIconId;
  title: BiText;
  description: BiText;
  bridge: BiText;
  tools: string[];
}

export const PORTFOLIO_PROFILE = {
  name: { en: 'Moath Ragab', ar: 'معاذ رجب' },
  avatarUrl: 'images/moath-avatar.jpg',
  email: 'moathragab1234@gmail.com',
  whatsappNumber: '+201117062034',
  whatsappUrl: 'https://wa.me/201117062034',
  githubUrl: 'https://github.com/moathragab',
  creativeSiteUrl: 'https://morawork.mystrikingly.com/',
  clinicFlowWebUrl: 'https://clinicflow-production-45becd96.up.railway.app/',
  clinicFlowMobileUrl: 'https://clinicflow-mobile.moathragab1234.workers.dev/',
  clinicFlowGithubUrl: 'https://github.com/moathragab/ClinicFlow',
  headlineRole: {
    en: 'Full-Stack Developer & UI/UX Design Engineer',
    ar: 'مطوّر أنظمة شاملة ومهندس تصميم واجهات (UI/UX)'
  },
  navSubtitle: {
    en: 'Full-Stack & UI/UX Engineer',
    ar: 'مبرمج شامل ومصمم واجهات'
  },
  availabilityBadge: {
    en: 'Open to Opportunities',
    ar: 'متاح للعمل والمشاريع'
  }
} as const;

export const PYRAMID_TIERS: PyramidTier[] = [
  {
    id: 'engineering',
    accent: 'code',
    levelTag: { en: 'TIER 01 · APEX', ar: 'القمة · المستوى الأول' },
    title: {
      en: 'Full-Stack Systems & Multi-Platform Engineering',
      ar: 'البرمجة الشاملة وبناء الأنظمة المتكاملة'
    },
    tagline: {
      en: 'Production-grade web, mobile, real-time APIs, concurrency safety, and cloud deployment.',
      ar: 'بناء تطبيقات الويب والجوال، السيرفرات اللحظية، حماية التزامن، والنشر السحابي الكامل.'
    },
    targetSection: '#engineering',
    tools: [
      { id: 'angular', name: 'Angular 22', role: { en: 'Web SPA', ar: 'واجهات الويب' } },
      { id: 'dotnet', name: '.NET 10', role: { en: 'Modular API', ar: 'الخادم الخلفي' } },
      { id: 'flutter', name: 'Flutter', role: { en: 'Android & Web', ar: 'تطبيقات الجوال' } },
      { id: 'typescript', name: 'TypeScript', role: { en: 'Strict Types', ar: 'تطوير الويب' } },
      { id: 'postgresql', name: 'PostgreSQL', role: { en: 'EF Core & Dapper', ar: 'قواعد البيانات' } },
      { id: 'redis', name: 'Redis', role: { en: 'Live Caching', ar: 'الكاش السريع' } },
      { id: 'signalr', name: 'SignalR', role: { en: 'WebSockets', ar: 'التحديث اللحظي' } },
      { id: 'docker', name: 'Docker', role: { en: 'Containers', ar: 'الحاويات والنشر' } }
    ]
  },
  {
    id: 'uiux',
    accent: 'ui',
    levelTag: { en: 'TIER 02 · INTERFACE ARCHITECTURE', ar: 'المستوى الثاني · هندسة الواجهات' },
    title: {
      en: 'UI/UX Design & Interactive Systems',
      ar: 'تصميم الواجهات وتجربة المستخدم (UI/UX)'
    },
    tagline: {
      en: 'Structured component libraries, user journeys, design tokens, and pixel-faithful web & mobile prototypes.',
      ar: 'أنظمة تصميم متكاملة، تدفقات مستخدم دقيقة، ونماذج تفاعلية للمواقع وتطبيقات الجوال.'
    },
    targetSection: '#uiux',
    tools: [
      { id: 'figma', name: 'Figma', role: { en: 'UI/UX & Systems', ar: 'تصميم الواجهات' } },
      { id: 'brand', name: 'Design Systems', role: { en: 'Tokens & Grids', ar: 'أنظمة التصميم' } },
      { id: 'design-to-code', name: 'Design-to-Code', role: { en: 'Pixel Fidelity', ar: 'تحويل التصميم لكود' } }
    ]
  },
  {
    id: 'creative',
    accent: 'craft',
    levelTag: { en: 'TIER 03 · CREATIVE FOUNDATION', ar: 'الأساس الإبداعي · الهوية والمونتاج' },
    title: {
      en: 'Visual Identity, Vector Art & Video Editing',
      ar: 'الهوية البصرية، الرسم الفيكتور والمونتاج'
    },
    tagline: {
      en: 'Where my visual eye was forged — Illustrator vector logos, Photoshop artwork, stickers, and Premiere Pro edits.',
      ar: 'الأساس الذي صقل عيني البصرية: شعارات وهويات فيكتور على Illustrator، أعمال Photoshop، الاستيكرات، والمونتاج على Premiere Pro.'
    },
    targetSection: '#creative',
    tools: [
      { id: 'illustrator', name: 'Adobe Illustrator', role: { en: 'Vector & Logos', ar: 'الفيكتور والشعارات' } },
      { id: 'photoshop', name: 'Adobe Photoshop', role: { en: 'Graphics & Art', ar: 'التصميم الجرافيكي' } },
      { id: 'premiere', name: 'Premiere Pro', role: { en: 'Video Editing', ar: 'المونتاج والفيديو' } },
      { id: 'brand', name: 'Brand Identity', role: { en: 'Visual Systems', ar: 'الهوية البصرية' } },
      { id: 'stickers', name: 'Stickers & Vector Art', role: { en: 'Illustration', ar: 'الاستيكرات والرسم' } }
    ]
  }
];

export const CLINICFLOW_HIGHLIGHTS: BiText[] = [
  {
    en: 'Zero Double-Booking Concurrency (SlotEngine + PostgreSQL unique index)',
    ar: 'منع الحجز المزدوج نهائياً (SlotEngine + فهرس تزامن فريد في PostgreSQL)'
  },
  {
    en: 'Real-Time SignalR WebSockets across Angular Web & Flutter Mobile',
    ar: 'تحديث لحظي فوري عبر SignalR بين بوابة Angular وتطبيق Flutter'
  },
  {
    en: 'Dual Auth (HttpOnly Cookies + Bearer JWT Rotation) & Strict Role Isolation',
    ar: 'مصادقة مزدوجة آمنة (Cookies للويب + JWT للجوال) وعزل كامل للأدوار'
  },
  {
    en: 'IDOR-Protected Medical Vault with Private Cloudinary Attachments',
    ar: 'خزنة طبية محمية ضد IDOR مع رفع ومشاركة مرفقات سحابية عبر Cloudinary'
  }
];

export const CLINICFLOW_STACK: TechIconId[] = [
  'angular',
  'dotnet',
  'flutter',
  'postgresql',
  'redis',
  'signalr',
  'docker',
  'cloudinary',
  'railway',
  'cloudflare'
];

export const FIGMA_PROJECTS: FigmaProject[] = [
  {
    id: 'k8-mobile',
    mockupType: 'mobile',
    badge: { en: 'Mobile App UI/UX', ar: 'تصميم تطبيق جوال' },
    title: { en: 'K8 — Mobile App Design', ar: 'تطبيق K8 — تصميم تجربة جوال متكاملة' },
    description: {
      en: 'End-to-end mobile interface architecture designed in Figma with structured navigation flows, reusable components, crisp hierarchy, and modern dark/light visual clarity.',
      ar: 'تصميم شامل لواجهات تطبيق جوال في Figma بهيكلة تنقل واضحة، مكونات قابلة لإعادة الاستخدام، وتدرج بصري متقن ومريح للمستخدم.'
    },
    highlights: [
      { en: 'Complete multi-screen mobile user journey', ar: 'رحلة مستخدم متكاملة عبر شاشات التطبيق' },
      { en: 'Auto-Layout components & consistent spacing grid', ar: 'مكونات Auto-Layout وشبكة مسافات متناسقة' }
    ],
    tools: ['figma', 'brand'],
    figmaUrl: 'https://www.figma.com/design/PYsaZ61Sl3e9ex9TkQ1zOJ/K8---Design--mobile-app-?node-id=0-1&t=KVCTwfLVMrj8BTe5-1'
  },
  {
    id: 'fullstack-storefront',
    mockupType: 'storefront',
    badge: { en: 'E-Commerce System UI', ar: 'واجهة متجر إلكتروني متكامل' },
    title: {
      en: 'Full-Stack Storefront (Angular + .NET)',
      ar: 'متجر إلكتروني متكامل (تصميم لـ Angular + .NET)'
    },
    description: {
      en: 'Conversion-focused storefront interface architected directly for an Angular & .NET full-stack implementation — bridging product discovery, filtering, cart flows, and clean engineering handoff.',
      ar: 'تصميم واجهة متجر إلكتروني مبني هندسياً ليتكامل مباشرةً مع Angular و.NET؛ يجمع بين عرض المنتجات، التصفية، سلة الشراء، وسهولة التحويل إلى كود إنتاجي.'
    },
    highlights: [
      { en: 'Developer-ready layout built for Angular & .NET', ar: 'تخطيط جاهز للتحويل المباشر إلى Angular و.NET' },
      { en: 'Modular product cards, catalog filters & checkout UX', ar: 'بطاقات منتجات منظمة وتجربة تصفح وشراء سلسة' }
    ],
    tools: ['figma', 'design-to-code', 'angular', 'dotnet'],
    figmaUrl: 'https://www.figma.com/design/knj6HGwBHEb3CX3sKQRiJS/Full-Stack-Storefront--Angular---.NET-?node-id=5-2&t=yCFkTZv5aHI9vrpd-1'
  }
];

export const CREATIVE_PILLARS: CreativePillar[] = [
  {
    icon: 'illustrator',
    title: { en: 'Illustrator Vector & Brand Logos', ar: 'الشعارات والفيكتور عبر Illustrator' },
    description: {
      en: 'Precision vector artwork, scalable brand logos, geometric marks, and cohesive identity systems built in Adobe Illustrator.',
      ar: 'رسم فيكتور دقيق، شعارات قابلة للتكبير، وعلامات وهويات بصرية متكاملة مصممة في Adobe Illustrator.'
    },
    tag: { en: 'Illustrator (Ai)', ar: 'الستريتور (Ai)' }
  },
  {
    icon: 'photoshop',
    title: { en: 'Photoshop Graphic Works', ar: 'تصاميم Adobe Photoshop' },
    description: {
      en: 'Social campaigns, posters, visual manipulation, and refined digital artwork crafted with precision lighting and balance.',
      ar: 'تصاميم إعلانية وبوسترات ومعالجات بصرية احترافية بتوازن دقيق في الإضاءة والألوان والتكوين.'
    },
    tag: { en: 'Photoshop (Ps)', ar: 'فوتوشوب (Ps)' }
  },
  {
    icon: 'premiere',
    title: { en: 'Premiere Pro Video Editing', ar: 'المونتاج عبر Premiere Pro' },
    description: {
      en: 'Rhythmic cuts, visual pacing, motion graphics integration, and polished storytelling for promotional and product videos.',
      ar: 'تحرير فيديو احترافي بإيقاع بصري متقن وتنسيق حركة ومؤثرات لإنتاج فيديوهات دعائية واستعراضية.'
    },
    tag: { en: 'Premiere Pro (Pr)', ar: 'بريمير برو (Pr)' }
  },
  {
    icon: 'stickers',
    title: { en: 'Stickers & Vector Illustration', ar: 'الاستيكرات والرسم الإبداعي' },
    description: {
      en: 'Expressive custom sticker packs and vector illustrations — the creative spark that launched my entire design-to-code journey.',
      ar: 'تصاميم استيكرات ورسومات فيكتور مخصصة معبّرة — وهي نقطة الانطلاق الأولى لرحلتي في التصميم والبرمجة.'
    },
    tag: { en: 'Vector & Brand', ar: 'رسم وهوية' }
  }
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    phase: '01',
    accent: 'craft',
    icon: 'illustrator',
    title: {
      en: 'Vector Foundation: Stickers & Brand Logos',
      ar: 'المرحلة 01 · الأساس البصري: الاستيكرات والشعارات'
    },
    description: {
      en: 'Started with custom sticker packs and vector drawing in Adobe Illustrator, mastering clean shapes, color balance, and complete brand identities.',
      ar: 'بدأتُ بتصميم الاستيكرات والرسم المتجه على Adobe Illustrator، وأتقنتُ بناء الشعارات والهويات البصرية المتكاملة من الصفر.'
    },
    bridge: {
      en: 'Led into advanced visual composition & motion',
      ar: 'مهّد للانتقال إلى التصاميم المركّبة والمونتاج'
    },
    tools: ['Adobe Illustrator', 'Vector Art', 'Brand Logos', 'Stickers']
  },
  {
    phase: '02',
    accent: 'craft',
    icon: 'premiere',
    title: {
      en: 'Visual Production: Photoshop & Premiere Pro',
      ar: 'المرحلة 02 · الإنتاج البصري: فوتوشوب وبريمير'
    },
    description: {
      en: 'Expanded logo and vector skills into complex social artworks in Adobe Photoshop alongside dynamic video editing and storytelling in Premiere Pro.',
      ar: 'طوّرتُ أساس الهوية إلى أعمال جرافيك وإعلانات متقدمة في Adobe Photoshop مع مونتاج وسرد بصري احترافي في Premiere Pro.'
    },
    bridge: {
      en: 'Led into interactive digital product interfaces',
      ar: 'فتح الطريق نحو هندسة وتصميم واجهات المنتجات'
    },
    tools: ['Adobe Photoshop', 'Premiere Pro', 'Posters & Ads', 'Video Storytelling']
  },
  {
    phase: '03',
    accent: 'ui',
    icon: 'figma',
    title: {
      en: 'Interface Systems: UI/UX in Figma',
      ar: 'المرحلة 03 · هندسة الواجهات وتجربة المستخدم في Figma'
    },
    description: {
      en: 'Channeled visual storytelling into interactive products — designing full mobile apps and storefronts in Figma using structured design systems.',
      ar: 'نقلتُ الحس البصري إلى المنتجات الرقمية؛ فصمّمت تطبيقات جوال ومتاجر إلكترونية كاملة في Figma بأنظمة تصميم قابلة للتوسع.'
    },
    bridge: {
      en: 'Led into engineering those designs as real apps',
      ar: 'قادني لتحويل هذه الواجهات إلى أنظمة برمجية حية'
    },
    tools: ['Figma', 'Auto Layout', 'Design Systems', 'Prototyping']
  },
  {
    phase: '04',
    accent: 'code',
    icon: 'angular',
    title: {
      en: 'Full-Stack Engineering: Web, Mobile & Cloud',
      ar: 'المرحلة 04 · البرمجة الشاملة وبناء الأنظمة السحابية'
    },
    description: {
      en: 'Merged UI design with full-stack engineering — architecting, testing, and shipping complete cloud platforms across Angular, Flutter, .NET 10, PostgreSQL, and SignalR.',
      ar: 'دمجتُ التصميم بالبرمجة الكاملة لبناء واختبار ونشر منصات حقيقية متكاملة عبر Angular وFlutter و.NET 10 وPostgreSQL وSignalR.'
    },
    bridge: {
      en: 'Continuous growth · Always mastering new tech',
      ar: 'مسار مستمر · تعلّم وتطوير دائم لأحدث التقنيات'
    },
    tools: ['Angular 22', '.NET 10', 'Flutter', 'Cloud & SignalR']
  }
];
