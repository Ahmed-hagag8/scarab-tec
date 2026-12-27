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
    disciplineAr: "منصة ويب عالية الأمان",
    summary:
      "Bilingual (Arabic RTL / English LTR) web platform for general contracting and fire-fighting, alarm & protection systems — built with Next.js 16, Prisma SQLite, WhatsApp integration, and Docker.",
    summaryAr:
      "منصة ويب ثنائية اللغة (عربي RTL / إنجليزي LTR) لشركة المقاولات العامة والتوريدات ونظم الإطفاء والإنذار ومكافحة الحريق — مبنية بـ Next.js 16 و Prisma SQLite وربط WhatsApp و Docker.",
    image: "/images/projects/sigma-safe-logo.jpg",
    gallery: [
      {
        src: "/images/projects/sigma-safe-hero.jpg",
        caption: "Fire-fighting diesel pump & industrial control panel",
        captionAr: "مضخة الديزل لمكافحة الحريق ولوحة التحكم الصناعية",
      },
      {
        src: "/images/projects/sigma-safe-1.jpg",
        caption: "General contracting & equipment assembly systems",
        captionAr: "أنظمة المقاولات العامة وتجميع المعدات",
      },
    ],
    overview:
      "Sigma-Safe is a general contracting, public supplies, and fire-fighting, alarm, and protection systems company. Scarab Tec engineered their production web platform (segma-safe.com) with Next.js 16 (Turbopack), React 19, Tailwind CSS v4, Framer Motion, and Prisma ORM (SQLite) — deployed via multi-stage Docker and PM2.",
    overviewAr:
      "تتخصص Sigma-Safe في المقاولات العامة والتوريدات العمومية ونظم الإطفاء والإنذار ومكافحة الحريق. طورت Scarab Tec منصتها الإنتاجية (segma-safe.com) باستخدام Next.js 16 و React 19 و Tailwind CSS v4 و Framer Motion و Prisma ORM (SQLite) مع نشر عبر Docker و PM2.",
    challenge:
      "The company needed a fast, bilingual digital flagship (default Arabic RTL with seamless English LTR switching) capable of capturing real customer inquiries securely while protecting against spam and automated attacks.",
    challengeAr:
      "احتاجت الشركة إلى منصة رقمية سريعة وثنائية اللغة (العربية افتراضياً RTL مع تبديل سلس للإنجليزية LTR) تستقبل استفسارات العملاء بأمان مع حماية قوية ضد الرسائل المزعجة والهجمات الآلية.",
    solution:
      "We built a security-hardened full-stack platform with strict CSP/HSTS/X-Frame-Options/Permissions-Policy headers, in-memory rate limiting (5 requests / 10 min per IP), honeypot & submission-timing bot protection, Zod validation, SQLite persistence, a `/api/health` endpoint, and instant WhatsApp inquiry dispatch (with Cloud API support).",
    solutionAr:
      "بنينا منصة متكاملة عالية الأمان تشمل ترويسات CSP و HSTS وتحديد معدل الطلبات وحقول مصيدة ضد البوتات والتحقق عبر Zod وقاعدة بيانات SQLite ومسار `/api/health` وتحويل الاستفسارات فورياً إلى WhatsApp (مع دعم Cloud API).",
    highlights: [
      "Full bilingual support: Arabic (default RTL) & English (LTR) with zero-flicker switching",
      "Security-hardened: CSP, HSTS, rate limiting, honeypot anti-spam & Zod sanitization",
      "Direct WhatsApp inquiry dispatch + Cloud API notification support",
      "Lightweight SQLite + Prisma persistence with `/api/health` monitoring",
      "Multi-stage Docker & PM2 production deployment live at segma-safe.com",
    ],
    highlightsAr: [
      "دعم كامل للغتين: العربية (RTL افتراضياً) والإنجليزية (LTR) بدون وميض",
      "أمان متقدم: ترويسات CSP و HSTS وتحديد معدل الطلبات ومكافحة البوتات عبر Honeypot و Zod",
      "ربط فوري بـ WhatsApp مع دعم إشعارات WhatsApp Cloud API",
      "قاعدة بيانات SQLite + Prisma مع مسار `/api/health` لمراقبة الأداء",
      "نشر إنتاجي عبر Docker و PM2 على segma-safe.com",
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
    disciplineAr: "منصة تصدير ثلاثية اللغات",
    summary:
      "A trilingual (English, Arabic RTL, Chinese) import & export platform for Sarhan Co. featuring interactive shipping quotes, Egyptian flax & linen showcase, dark/light themes, and direct WhatsApp/Email dispatch.",
    summaryAr:
      "منصة استيراد وتصدير ثلاثية اللغات (الإنجليزية، العربية RTL، الصينية) لشركة Sarhan Co. تتضمن نماذج تسعير الشحن وعرض منتجات الكتان المصري والوضع الداكن/الفاتح والتواصل المباشر.",
    image: "/images/projects/sarhan-logo.png",
    gallery: [
      {
        src: "/images/projects/sarhan-3.jpg",
        caption: "Flax spools on bobbins & export-ready inventory",
        captionAr: "بكرات الكتان والمخزون الجاهز للتصدير",
      },
      {
        src: "/images/projects/sarhan-1.jpg",
        caption: "Flax export bales prepared for global shipping",
        captionAr: "بالات الكتان المجهزة للشحن الدولي",
      },
    ],
    overview:
      "Scarab Tec designed and built the official import & export flagship for Sarhan Co. (www.sarhanco.com) using Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and shadcn/ui (Radix). It showcases their signature Egyptian Flax & Linen export commodities alongside global freight inquiry tools.",
    overviewAr:
      "صممت Scarab Tec وطورت المنصة الرسمية للاستيراد والتصدير لشركة Sarhan Co. (www.sarhanco.com) باستخدام Next.js 16 و TypeScript و Tailwind CSS v4 و shadcn/ui لاستعراض منتجات الكتان المصري وأدوات طلب عروض الشحن الدولي.",
    challenge:
      "Serving international buyers across Egypt, the Middle East, Europe, and China required effortless multilingual navigation (including mirrored Arabic RTL), fast quoting for Air/Sea/Express freight, and an executive metallic-gold identity that adapts across dark and light modes.",
    challengeAr:
      "خدمة العملاء الدوليين عبر مصر والشرق الأوسط وأوروبا والصين تطلبت تجربة سلسة بثلاث لغات (مع عكس كامل للغة العربية RTL) ونظام سريع لطلب عروض الشحن الجوي والبحري والسريع وهوية ذهبية فاخرة متوافقة مع الوضع الداكن والفاتح.",
    solution:
      "We engineered a custom `oklch` metallic-gold design system with dark/light theme switching, full i18n across English (LTR), Arabic (RTL), and Chinese (LTR), an interactive ‘Ship For You’ quote modal with 1-click WhatsApp/Email dispatch, a flax & linen product showcase modal, and a floating contact dock.",
    solutionAr:
      "طورنا نظام تصميم ذهبي باستخدام `oklch` مع التبديل بين الوضع الداكن والفاتح ودعم كامل للغات الإنجليزية والعربية والصينية، ونافذة تسعير شحن تفاعلية بإرسال فوري عبر WhatsApp والبريد، وعرض تفاعلي لمنتجات الكتان مع شريط تواصل عائم.",
    highlights: [
      "Full trilingual i18n: English (LTR), العربية (RTL mirroring) & 中文 (LTR)",
      "Interactive ‘Ship For You’ freight quote modal (Air / Sea / Express) with 1-click WhatsApp & Email dispatch",
      "Featured Egyptian Flax & Linen showcase with interactive product modal",
      "Dark / Light theme switcher with executive metallic-gold `oklch` brand palette",
      "Floating frosted-glass contact dock with live status & 1-click number copy",
    ],
    highlightsAr: [
      "دعم كامل لثلاث لغات: الإنجليزية (LTR) والعربية (RTL) والصينية (LTR)",
      "نموذج تسعير شحن تفاعلي (جوي / بحري / سريع) مع إرسال فوري عبر WhatsApp والبريد الإلكتروني",
      "قسم مميز لمنتجات الكتان المصري مع نافذة تفاصيل تفاعلية",
      "التبديل بين الوضع الداكن والفاتح بهوية بصرية ذهبية معدنية بنظام `oklch`",
      "شريط تواصل زجاجي عائم مع مؤشر حالة مباشر ونسخ الرقم بنقرة واحدة",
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
    disciplineAr: "نظام CRM طبي وإدارة عمليات ميدانية",
    summary:
      "Enterprise medical technology management & field operations CRM built with Next.js + Laravel 13 REST API — powering ophthalmic device sales, field engineering, installment billing, analytics, and Voice AI transcription.",
    summaryAr:
      "نظام مؤسسي لإدارة التكنولوجيا الطبية والعمليات الميدانية مبني بـ Next.js و Laravel 13 REST API — يدير مبيعات أجهزة العيون، والمهندسين الميدانيين، وخطط التقسيط، والتحليلات، وتفريغ الصوت بالذكاء الاصطناعي.",
    image: "/images/projects/view-tech-logo-v2.png",
    lightLogoBg: true,
    gallery: [
      {
        src: "/images/projects/view-tech-logo-v2.png",
        caption: "ViewTec Medical Technology primary brand identity",
        captionAr: "الهوية البصرية الأساسية لشركة ViewTec Medical Technology",
        isLogo: true,
      },
      {
        src: "/images/projects/view-tech-mark.png",
        caption: "ViewTec FieldOps emblem & digital icon system",
        captionAr: "شعار وأيقونة منصة ViewTec FieldOps الرقمية",
        isLogo: true,
      },
    ],
    overview:
      "ViewTec FieldOps is a full-stack CRM and field operations platform engineered by Scarab Tec for ophthalmic medical device distribution, clinical demos, hospital client relationships, and field engineering teams across Egypt. It combines a responsive Next.js frontend (viewtec.vercel.app) with a pure Laravel 13 REST API (`/api/v1`) and voice-transcription AI microservice.",
    overviewAr:
      "منصة ViewTec FieldOps هي نظام CRM وإدارة عمليات ميدانية متكامل طورته Scarab Tec لتوزيع الأجهزة الطبية للعيون والعروض السريرية وإدارة المستشفيات وفرق الهندسة الميدانية. تجمع بين واجهة Next.js سريعة (viewtec.vercel.app) وواجهة Laravel 13 REST API (`/api/v1`) وخدمة تفريغ صوت بالذكاء الاصطناعي.",
    challenge:
      "Field engineers, sales teams, and administrators needed one unified system covering doctors, eye centers, equipment demos, private visits, multi-leg travel expenses, conferences, exact EGP installment plans (1–60 installments), and auditable RBAC permissions — without spreadsheets or floating-point rounding drift.",
    challengeAr:
      "احتاج المهندسون الميدانيون وفرق المبيعات والإدارة إلى نظام موحد يغطي الأطباء والمراكز الطبية والعروض التجريبية والزيارات ومصاريف التنقل والمؤتمرات وخطط التقسيط الدقيقة (من 1 إلى 60 قسطاً) وصلاحيات RBAC قابلة للتدقيق دون أخطاء حسابية.",
    solution:
      "We architected a decoupled Next.js (App Router, TypeScript) executive dashboard paired with PHP 8.5 / Laravel 13, MySQL 8, Redis, Horizon, Pulse, and Sanctum SPA authentication. Using `brick/math` for `DECIMAL(14,2)` precision, asynchronous XLSX/PDF exports, OpenAPI Scramble docs, permanent Spatie activity logs, and an HMAC-signed Voice AI transcription webhook, ViewTec runs its entire commercial and field operation from one platform.",
    solutionAr:
      "هندسنا لوحة تحكم تنفيذية بـ Next.js و TypeScript متصلة بخادم PHP 8.5 / Laravel 13 و MySQL 8 و Redis و Horizon و Pulse و Sanctum، مع دقة مالية عبر `brick/math` وتصديرات XLSX/PDF غير متزامنة وتوثيق OpenAPI وسجلات تدقيق دائمة وخدمة تفريغ صوتي بالذكاء الاصطناعي موقّعة بـ HMAC.",
    highlights: [
      "Executive Analytics Dashboard with live SVG charts for revenue, collections, center activity & sales funnel",
      "Full CRM modules: Doctors, Centers, Products, Demos, Visits, Trips, Tasks, Calendar & Conferences",
      "Sales & Payment Plans supporting 1–60 custom installments with `brick/math` precision & 1-click Mark Paid auto-split",
      "HMAC-signed Voice AI transcription pipeline with 30-day automated audio retention pruning",
      "Laravel Sanctum RBAC with per-module permissions, soft-delete trash/restore & permanent audit logs",
      "Automated XLSX/PDF reporting via Horizon queues, scheduled backups & OpenAPI docs at `/docs/api`",
    ],
    highlightsAr: [
      "لوحة تحليلات تنفيذية برسوم بيانية تفاعلية للإيرادات والتحصيلات ونشاط المراكز ومسار المبيعات",
      "وحدات CRM متكاملة: الأطباء، المراكز، المنتجات، العروض، الزيارات، الرحلات، المهام، التقويم، والمؤتمرات",
      "خطط مبيعات وتقسيط مرنة من 1 إلى 60 قسطاً بدقة مالية `brick/math` وسداد بنقرة واحدة مع توزيع تلقائي للمتبقي",
      "خدمة تفريغ صوت بالذكاء الاصطناعي موقّعة بـ HMAC مع حذف تلقائي للملفات الصوتية بعد 30 يوماً",
      "صلاحيات RBAC دقيقة عبر Laravel Sanctum وسلة محذوفات قابلة للاستعادة وسجل تدقيق دائم",
      "تقارير XLSX/PDF تلقائية عبر Horizon ونسخ احتياطية مجدولة وتوثيق OpenAPI في `/docs/api`",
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
