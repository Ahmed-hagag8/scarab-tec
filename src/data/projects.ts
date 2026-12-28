export interface ProjectVisual {
  src: string;
  caption: string;
  captionAr: string;
  isLogo?: boolean;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  year: string;
  discipline: string;
  disciplineAr: string;
  summary: string;
  summaryAr: string;
  image: string;
  gallery: ProjectVisual[];
  overview: string;
  overviewAr: string;
  challenge: string;
  challengeAr: string;
  solution: string;
  solutionAr: string;
  highlights: string[];
  highlightsAr: string[];
  tech: string[];
  repoUrl?: string;
  liveUrl?: string;
  lightLogoBg?: boolean;
}

export const PROJECTS: Project[] = [
  {
    slug: "sigma-safe",
    title: "Sigma-Safe",
    client: "Sigma-Safe",
    year: "2026",
    discipline: "Security-Hardened Web Platform",
    disciplineAr: "منصة ويب مؤمّنة للشركات",
    summary:
      "Bilingual (Arabic RTL / English LTR) web platform for general contracting and fire-fighting, alarm & protection systems — built with Next.js 16, Prisma SQLite, WhatsApp integration, and Docker.",
    summaryAr:
      "منصة رسمية باللغتين العربية والإنجليزية لشركة سيجما سيف للمقاولات العامة وأنظمة الإطفاء والإنذار — مبنية بـ Next.js 16 مع قاعدة بيانات Prisma SQLite وربط فوري بالواتساب ونشر عبر Docker.",
    image: "/images/projects/sigma-safe-logo.jpg",
    lightLogoBg: true,
    gallery: [
      {
        src: "/images/projects/sigma-safe-ui-hero.jpg",
        caption: "Bilingual Arabic RTL homepage — fire-fighting & alarm systems hero",
        captionAr: "الصفحة الرئيسية بالعربية — واجهة أنظمة الإطفاء والإنذار",
      },
      {
        src: "/images/projects/sigma-safe-ui-services.jpg",
        caption: "Interactive 8-service catalog — sprinklers, pumps, alarms & safety",
        captionAr: "دليل الخدمات التفاعلي — الرشاشات والمضخات والإنذار والأمن الصناعي",
      },
    ],
    overview:
      "Sigma-Safe is a general contracting, public supplies, and fire-fighting, alarm, and protection systems company. Scarab Tec engineered their production web platform (segma-safe.com) with Next.js 16 (Turbopack), React 19, Tailwind CSS v4, Framer Motion, and Prisma ORM (SQLite) — deployed via multi-stage Docker and PM2.",
    overviewAr:
      "تعمل شركة سيجما سيف في مجال المقاولات العامة والتوريدات وأنظمة مكافحة الحريق والإنذار. طوّر فريق Scarab Tec منصتها الرسمية (segma-safe.com) باستخدام Next.js 16 و React 19 و Tailwind CSS v4 و Prisma ORM مع تشغيل مستقر عبر Docker و PM2.",
    challenge:
      "The company needed a fast, bilingual digital flagship (default Arabic RTL with seamless English LTR switching) capable of capturing real customer inquiries securely while protecting against spam and automated attacks.",
    challengeAr:
      "كانت الشركة بحاجة إلى واجهة رقمية سريعة واحترافية باللغتين العربية والإنجليزية لاستقبال طلبات المقايسات والتوريدات من العملاء مباشرة، مع حماية النماذج من الرسائل المزعجة والسبام.",
    solution:
      "We built a security-hardened full-stack platform with strict CSP/HSTS/X-Frame-Options/Permissions-Policy headers, in-memory rate limiting (5 requests / 10 min per IP), honeypot & submission-timing bot protection, Zod validation, SQLite persistence, a `/api/health` endpoint, and instant WhatsApp inquiry dispatch (with Cloud API support).",
    solutionAr:
      "بنينا منصة متكاملة بتأمين مشدد يشمل إعدادات حماية المتصفح (CSP و HSTS)، وتحديد عدد الطلبات لكل مستخدم لمنع السبام، والتحقق الدقيق من البيانات عبر Zod، مع حفظ جميع الطلبات في SQLite وتحويلها فوراً إلى واتساب المبيعات.",
    highlights: [
      "Full bilingual support: Arabic (default RTL) & English (LTR) with zero-flicker switching",
      "Security-hardened: CSP, HSTS, rate limiting, honeypot anti-spam & Zod sanitization",
      "Direct WhatsApp inquiry dispatch + Cloud API notification support",
      "Lightweight SQLite + Prisma persistence with `/api/health` monitoring",
      "Multi-stage Docker & PM2 production deployment live at segma-safe.com",
    ],
    highlightsAr: [
      "واجهة كاملة بالعربية والإنجليزية مع تبديل فوري وسلس بين الاتجاهين",
      "تأمين متقدم للنماذج والسيرفر ضد السبام والطلبات الوهمية باستخدام CSP و HSTS و Zod",
      "إرسال طلبات العملاء مباشرة إلى واتساب مع دعم إشعارات WhatsApp Cloud API",
      "حفظ الطلبات في قاعدة بيانات SQLite + Prisma مع مسار فحص جاهزية السيرفر `/api/health`",
      "نشر وتشغيل فعلي ومستقر عبر Docker و PM2 على نطاق segma-safe.com",
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "Tailwind CSS v4",
      "Framer Motion",
      "Prisma ORM",
      "SQLite",
      "Zod",
      "WhatsApp API",
      "Docker",
      "PM2",
    ],
    repoUrl: "https://github.com/Ahmed-hagag8/segma-safe",
    liveUrl: "https://segma-safe.com/",
  },
  {
    slug: "sarhan",
    title: "Sarhan",
    client: "Sarhan Co.",
    year: "2026",
    discipline: "Trilingual Export Platform",
    disciplineAr: "منصة استيراد وتصدير بـ 3 لغات",
    summary:
      "A trilingual (English, Arabic RTL, Chinese) import & export platform for Sarhan Co. featuring interactive shipping quotes, Egyptian flax & linen showcase, dark/light themes, and direct WhatsApp/Email dispatch.",
    summaryAr:
      "منصة استيراد وتصدير بثلاث لغات (العربية، الإنجليزية، والصينية) لشركة سرحان — تضم طلب عروض شحن دولي تفاعلي، وكتالوج لمنتجات الكتان المصري، ووضع ليلي/نهاري، وتواصل مباشر عبر واتساب والبريد.",
    image: "/images/projects/sarhan-logo.png",
    gallery: [
      {
        src: "/images/projects/sarhan-ui-hero.jpg",
        caption: "Sarhan Import & Export flagship — dark/light theme & metallic-gold identity",
        captionAr: "الواجهة الرئيسية لشركة سرحان — هوية ذهبية مع الوضع الليلي والنهاري",
      },
      {
        src: "/images/projects/sarhan-ui-flax.jpg",
        caption: "Egyptian Flax Fiber export showcase & inquiry portal",
        captionAr: "صفحة عرض منتجات الكتان المصري وطلبات التصدير",
      },
    ],
    overview:
      "Scarab Tec designed and built the official import & export flagship for Sarhan Co. (www.sarhanco.com) using Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and shadcn/ui (Radix). It showcases their signature Egyptian Flax & Linen export commodities alongside global freight inquiry tools.",
    overviewAr:
      "صممنا وطورنا المنصة الرسمية لشركة سرحان للاستيراد والتصدير (www.sarhanco.com) باستخدام Next.js 16 و TypeScript و Tailwind CSS v4 لعرض منتجات الكتان المصري وتسهيل طلبات الشحن والتوريد للعملاء حول العالم.",
    challenge:
      "Serving international buyers across Egypt, the Middle East, Europe, and China required effortless multilingual navigation (including mirrored Arabic RTL), fast quoting for Air/Sea/Express freight, and an executive metallic-gold identity that adapts across dark and light modes.",
    challengeAr:
      "للتعامل مع مستوردين في مصر وأوروبا والصين والشرق الأوسط، احتاجت الشركة إلى موقع يعمل بثلاث لغات بكفاءة تامة، ويسهّل طلب عروض أسعار الشحن الجوي والبحري والسريع بهوية بصرية فخمة تدعم الوضعين الليلي والنهاري.",
    solution:
      "We engineered a custom `oklch` metallic-gold design system with dark/light theme switching, full i18n across English (LTR), Arabic (RTL), and Chinese (LTR), an interactive ‘Ship For You’ quote modal with 1-click WhatsApp/Email dispatch, a flax & linen product showcase modal, and a floating contact dock.",
    solutionAr:
      "بنينا هوية رقمية ذهبية متجاوبة مع الوضع الليلي والنهاري، مع دعم كامل للعربية والإنجليزية والصينية، ونموذج تفاعلي لحساب وطلب الشحن يرسل التفاصيل بضغطة واحدة عبر واتساب أو البريد الإلكتروني، بالإضافة إلى عرض تفصيلي لمنتجات الكتان.",
    highlights: [
      "Full trilingual i18n: English (LTR), العربية (RTL mirroring) & 中文 (LTR)",
      "Interactive ‘Ship For You’ freight quote modal (Air / Sea / Express) with 1-click WhatsApp & Email dispatch",
      "Featured Egyptian Flax & Linen showcase with interactive product modal",
      "Dark / Light theme switcher with executive metallic-gold `oklch` brand palette",
      "Floating frosted-glass contact dock with live status & 1-click number copy",
    ],
    highlightsAr: [
      "تجربة متكاملة بثلاث لغات: العربية (RTL)، الإنجليزية، والصينية",
      "نموذج تفاعلي لطلب عروض الشحن (جوي / بحري / سريع) مع إرسال فوري عبر واتساب أو الإيميل",
      "عرض مخصص لمنتجات الكتان المصري ومواصفات التصدير بنافذة تفاعلية",
      "تبديل سلس بين الوضع الليلي والنهاري بهوية ذهبية احترافية",
      "شريط تواصل عائم يوضّح أوقات العمل ويتيح نسخ الرقم أو المراسلة بضغطة واحدة",
    ],
    tech: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS v4",
      "shadcn/ui",
      "Radix UI",
      "i18n (EN / AR / ZH)",
      "Vercel",
    ],
    repoUrl: "https://github.com/Ahmed-hagag8/sarhan-homepage",
    liveUrl: "https://www.sarhanco.com/",
  },
  {
    slug: "view-tech",
    title: "View-Tech",
    client: "ViewTec Medical Technology",
    year: "2026",
    discipline: "Full-Stack Medical CRM & FieldOps",
    disciplineAr: "نظام CRM وإدارة عمليات ميدانية طبية",
    summary:
      "Enterprise medical technology management & field operations CRM built with Next.js + Laravel 13 REST API — powering ophthalmic device sales, field engineering, installment billing, analytics, and Voice AI transcription.",
    summaryAr:
      "نظام متكامل لإدارة مبيعات الأجهزة الطبية وفرق الصيانة الميدانية مبني بـ Next.js و Laravel 13 — يغطي الأطباء والمراكز، والزيارات، وحسابات التقسيط والتحصيل، والتقارير، وتسجيل الملاحظات الصوتية بالذكاء الاصطناعي.",
    image: "/images/projects/view-tech-logo-v2.png",
    lightLogoBg: true,
    gallery: [
      {
        src: "/images/projects/view-tech-dashboard.png",
        caption: "Executive Analytics Dashboard — revenue trend, coverage, visits & demo outcomes",
        captionAr: "لوحة المؤشرات والتحليلات — الإيرادات والتحصيل والزيارات ونتائج العروض",
      },
      {
        src: "/images/projects/view-tech-sales.png",
        caption: "Guided Create Sale & live payment summary — pricing, installments & collections",
        captionAr: "شاشة تسجيل المبيعات وملخص الدفع المباشر — التسعير والتقسيط والتحصيل",
      },
    ],
    overview:
      "ViewTec FieldOps is a full-stack CRM and field operations platform engineered by Scarab Tec for ophthalmic medical device distribution, clinical demos, hospital client relationships, and field engineering teams across Egypt. It combines a responsive Next.js frontend (viewtec.vercel.app) with a pure Laravel 13 REST API (`/api/v1`) and voice-transcription AI microservice.",
    overviewAr:
      "طوّرت Scarab Tec نظام ViewTec FieldOps لإدارة شركات توزيع أجهزة طب وجراحة العيون في مصر؛ حيث يربط المبيعات والمهندسين الميدانيين والإدارة في منصة واحدة تجمع بين واجهة Next.js سريعة وخادم Laravel 13 مع ميزة تحويل الملاحظات الصوتية إلى نصوص تلقائياً بالذكاء الاصطناعي.",
    challenge:
      "Field engineers, sales teams, and administrators needed one unified system covering doctors, eye centers, equipment demos, private visits, multi-leg travel expenses, conferences, exact EGP installment plans (1–60 installments), and auditable RBAC permissions — without spreadsheets or floating-point rounding drift.",
    challengeAr:
      "كانت الإدارة بحاجة إلى الاستغناء عن ملفات الإكسل المتفرقة وجمع بيانات الأطباء ومراكز العيون والعروض التجريبية والزيارات ومصاريف السفر وخطط التقسيط (حتى 60 قسطاً) في نظام واحد بصلاحيات دقيقة وحسابات مالية خالية تماماً من فروق التقريب.",
    solution:
      "We architected a decoupled Next.js (App Router, TypeScript) executive dashboard paired with PHP 8.5 / Laravel 13, MySQL 8, Redis, Horizon, Pulse, and Sanctum SPA authentication. Using `brick/math` for `DECIMAL(14,2)` precision, asynchronous XLSX/PDF exports, OpenAPI Scramble docs, permanent Spatie activity logs, and an HMAC-signed Voice AI transcription webhook, ViewTec runs its entire commercial and field operation from one platform.",
    solutionAr:
      "بنينا لوحة تحكم سريعة بـ Next.js متصلة بواجهة برمجية Laravel 13 وقاعدة بيانات MySQL 8 مع Redis و Horizon، واعتمدنا مكتبة `brick/math` لضمان دقة الأقساط والتحصيلات بالجنيه المصري، مع تصدير تقارير Excel و PDF في الخلفية، وسجل مراجعة كامل لكل حركة، وتحويل الملاحظات الصوتية للمناديب إلى نصوص تلقائياً.",
    highlights: [
      "Executive Analytics Dashboard with live SVG charts for revenue, collections, center activity & sales funnel",
      "Full CRM modules: Doctors, Centers, Products, Demos, Visits, Trips, Tasks, Calendar & Conferences",
      "Sales & Payment Plans supporting 1–60 custom installments with `brick/math` precision & 1-click Mark Paid auto-split",
      "HMAC-signed Voice AI transcription pipeline with 30-day automated audio retention pruning",
      "Laravel Sanctum RBAC with per-module permissions, soft-delete trash/restore & permanent audit logs",
      "Automated XLSX/PDF reporting via Horizon queues, scheduled backups & OpenAPI docs at `/docs/api`",
    ],
    highlightsAr: [
      "لوحة مؤشرات للإدارة تعرض المبيعات والتحصيلات ونشاط المراكز الطبية لحظة بلحظة",
      "أقسام متكاملة لإدارة الأطباء، والمراكز، والأجهزة، والزيارات، ومأموريات السفر، والمهام، والمؤتمرات",
      "نظام تقسيط مرن من قسط واحد حتى 60 قسطاً بدقة مالية تامة وتسجيل السداد وتوزيع المتبقي بضغطة واحدة",
      "تحويل التسجيلات الصوتية بعد الزيارات إلى تقارير نصية بالذكاء الاصطناعي مع أرشفة آمنة",
      "نظام صلاحيات مفصّل لكل دور وظيفي مع سلة محذوفات وسجل مراجعة يحفظ كل تعديل",
      "استخراج تقارير Excel و PDF في الخلفية عبر Horizon مع نسخ احتياطي مجدول وتوثيق كامل للـ API",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Laravel 13",
      "PHP 8.5",
      "MySQL 8",
      "Redis",
      "Horizon",
      "Sanctum",
      "Voice AI",
      "OpenAPI",
      "Vercel",
    ],
    repoUrl: "https://github.com/A7med-7abib/viewtec",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return PROJECTS[0];
  return PROJECTS[(index + 1) % PROJECTS.length];
}
