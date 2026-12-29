"use client";

import {
  createContext,
  useContext,
  useEffect,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";
import { SmoothScroll } from "@/components/SmoothScroll";

export type Lang = "en" | "ar";

interface WordItem {
  text: string;
  accent: boolean;
}

export interface LocalizedItem {
  index: string;
  title: string;
  description: string;
}

export interface LocalizedPod {
  name: string;
  role: string;
  initials: string;
  bio: string;
}

export interface Translations {
  nav: {
    home: string;
    about: string;
    works: string;
    contact: string;
  };
  footer: {
    sitemap: string;
    tagline: string;
    slogan: string;
    rights: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  workPage: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    cta: string;
  };
  manifesto: {
    eyebrow: string;
    words: WordItem[];
  };
  marquee: {
    eyebrow: string;
  };
  selectedWork: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  capabilities: {
    eyebrow: string;
    title: string;
    items: LocalizedItem[];
  };
  approach: {
    eyebrow: string;
    words: string[];
    subtitle: string;
  };
  stats: {
    eyebrow: string;
    labels: string[];
  };
  process: {
    eyebrow: string;
    stepLabel: string;
    steps: LocalizedItem[];
  };
  testimonial: {
    eyebrow: string;
    quote: string;
    role: string;
  };
  finalCta: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    cta: string;
    approachEyebrow: string;
    p1: string;
    p2: string;
    portfolioEyebrow: string;
    portfolioTitle: string;
    divisionCol: string;
    servicesCol: string;
    podsEyebrow: string;
    podsTitle: string;
    pods: LocalizedPod[];
  };
  contact: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    formTitle: string;
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    company: string;
    optional: string;
    companyPlaceholder: string;
    projectType: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    successTitle: string;
    successBody: (name: string, type: string, email: string) => string;
    sendAnother: string;
    direct: string;
    responseLabel: string;
    locations: string;
    locationList: string[];
    availability: string;
  };
  caseStudy: {
    backToWork: string;
    visitLive: string;
    client: string;
    year: string;
    discipline: string;
    overview: string;
    challenge: string;
    solution: string;
    techStack: string;
    outcomes: string;
    preview: string;
    platformVisuals: string;
    nextProject: string;
  };
  notFound: {
    eyebrow: string;
    description: string;
    cta: string;
  };
}

const DICTIONARY: Record<Lang, Translations> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      works: "Portfolio",
      contact: "Contact Us",
    },
    footer: {
      sitemap: "Sitemap",
      tagline:
        "A technology company delivering intelligent software solutions, scalable SaaS platforms, and integrated enterprise systems that help businesses innovate, automate, and grow.",
      slogan: "Engineering Digital Solutions. Empowering Businesses.",
      rights:
        "© 2026 Scarab Tec — Scarab Technology & Software Solutions. All rights reserved.",
    },
    hero: {
      eyebrow: "SCARAB TEC — EST. 2026",
      titleStart: "Engineering Digital Solutions.",
      titleAccent: "Empowering Businesses.",
      description:
        "A technology company delivering intelligent software solutions, scalable SaaS platforms, and integrated enterprise systems that help businesses innovate, automate, and grow.",
      primaryCta: "Start a project",
      secondaryCta: "Explore our work",
    },
    workPage: {
      eyebrow: "PORTFOLIO",
      titleStart: "Platforms built for",
      titleAccent: "real impact.",
      description:
        "Explore our deployed software platforms, custom web systems, and full-stack business solutions.",
      cta: "Start a project",
    },
    manifesto: {
      eyebrow: "MANIFESTO",
      words: [
        { text: "Turning", accent: false },
        { text: "complex", accent: true },
        { text: "business", accent: false },
        { text: "challenges", accent: false },
        { text: "into", accent: false },
        { text: "powerful", accent: true },
        { text: "digital", accent: false },
        { text: "solutions", accent: false },
        { text: "—", accent: false },
        { text: "engineered", accent: false },
        { text: "to", accent: false },
        { text: "help", accent: false },
        { text: "your", accent: false },
        { text: "company", accent: false },
        { text: "grow,", accent: false },
        { text: "operate", accent: false },
        { text: "smarter,", accent: true },
        { text: "and", accent: false },
        { text: "achieve", accent: false },
        { text: "more.", accent: false },
      ],
    },
    marquee: {
      eyebrow: "POWERING BUSINESSES & DIGITAL PLATFORMS",
    },
    selectedWork: {
      eyebrow: "SELECTED WORK",
      title: "Featured platforms",
      subtitle:
        "Delivered software solutions across Sigma-Safe, Sarhan, and View-Tech.",
    },
    capabilities: {
      eyebrow: "SERVICE PORTFOLIO",
      title: "Built for smarter operations",
      items: [
        {
          index: "01",
          title: "Software Solutions",
          description: "Custom Business Software",
        },
        {
          index: "02",
          title: "Enterprise Solutions",
          description: "ERP & CRM Systems",
        },
        {
          index: "03",
          title: "SaaS Development",
          description: "Cloud-Based Platforms",
        },
        {
          index: "04",
          title: "Web Development",
          description: "Corporate Websites & Web Applications",
        },
        {
          index: "05",
          title: "Mobile Development",
          description: "Android & iOS Applications",
        },
        {
          index: "06",
          title: "Business Automation",
          description: "Workflow & Process Automation",
        },
        {
          index: "07",
          title: "AI Solutions",
          description: "AI Integration & Intelligent Systems",
        },
      ],
    },
    approach: {
      eyebrow: "THE APPROACH",
      words: [
        "Turning",
        "complex",
        "challenges",
        "into",
        "powerful",
        "digital",
        "solutions.",
      ],
      subtitle:
        "Custom software, SaaS platforms, ERP & CRM systems, and automation — engineered for real business growth.",
    },
    stats: {
      eyebrow: "BY THE NUMBERS",
      labels: [
        "CORE SPECIALTIES",
        "DEPLOYED PLATFORMS",
        "TAILORED ARCHITECTURE",
        "PLATFORM RELIABILITY",
      ],
    },
    process: {
      eyebrow: "HOW WE WORK",
      stepLabel: "STEP",
      steps: [
        {
          index: "01",
          title: "Discovery",
          description:
            "We map your business goals, bottlenecks, and existing systems to turn complex operational challenges into a clear technical blueprint.",
        },
        {
          index: "02",
          title: "Architecture",
          description:
            "System architecture, database models, UI/UX flows, and API integration points are designed and validated before development begins.",
        },
        {
          index: "03",
          title: "Engineering",
          description:
            "Iterative development across backend APIs, web & mobile interfaces, ERP/CRM modules, and automation workflows with full transparency.",
        },
        {
          index: "04",
          title: "Launch & Scale",
          description:
            "Comprehensive QA, smooth deployment, team onboarding, and ongoing engineering support to keep your business operating smarter as you grow.",
        },
      ],
    },
    testimonial: {
      eyebrow: "IN THEIR WORDS",
      quote:
        "Scarab Tec transformed our complex daily operations into a single, dependable software platform — fast, intuitive, and engineered around how our business actually runs.",
      role: "ENTERPRISE SOFTWARE & DIGITAL SOLUTIONS",
    },
    finalCta: {
      eyebrow: "BUSINESS INQUIRIES & PARTNERSHIPS",
      titleStart: "Let’s build the future of your",
      titleAccent: "business.",
      description:
        "Contact us for business inquiries and partnerships — custom software, SaaS platforms, ERP & CRM systems, and automation.",
      primaryCta: "Start a project",
      secondaryCta: "Explore our work",
    },
    about: {
      eyebrow: "ABOUT SCARAB TEC",
      titleStart: "Engineering Digital Solutions.",
      titleAccent: "Empowering Businesses.",
      description:
        "A technology company delivering intelligent software solutions, scalable SaaS platforms, and integrated enterprise systems that help businesses innovate, automate, and grow.",
      cta: "Start a project",
      approachEyebrow: "OUR MISSION",
      p1: "We turn complex operational bottlenecks into reliable, scalable software. Instead of forcing your team to adapt to generic tools, we design custom business software, ERP & CRM systems, cloud SaaS platforms, and intelligent AI automation around how your organization actually operates.",
      p2: "From technical discovery and system architecture to web & mobile engineering, workflow automation, and AI integration — we act as your dedicated technology partner from blueprint to production.",
      portfolioEyebrow: "SERVICE PORTFOLIO",
      portfolioTitle: "Divisions & core services",
      divisionCol: "Division",
      servicesCol: "Services",
      podsEyebrow: "ENGINEERING CAPABILITIES",
      podsTitle: "Built by dedicated engineering pods",
      pods: [
        {
          name: "Software Engineering",
          role: "Backend & Cloud Architecture",
          initials: "SE",
          bio: "Building scalable SaaS platforms, ERP/CRM systems, and secure, high-throughput APIs.",
        },
        {
          name: "Web & Mobile Product",
          role: "Frontend & UX Engineering",
          initials: "WM",
          bio: "Crafting fast, intuitive interfaces that turn complex business logic into effortless daily workflows.",
        },
        {
          name: "Automation & Integration",
          role: "Digital Transformation",
          initials: "AI",
          bio: "Connecting legacy tools, automating manual operations, and delivering reliable production launches.",
        },
      ],
    },
    contact: {
      eyebrow: "BUSINESS INQUIRIES & PARTNERSHIPS",
      titleStart: "Let’s build the future of your",
      titleAccent: "business.",
      description:
        "Tell us about your project, goals, or partnership idea. Our team replies within 1 working day with clear next steps.",
      formTitle: "Project inquiry",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@company.com",
      company: "Company",
      optional: "(optional)",
      companyPlaceholder: "Company or organization",
      projectType: "Project type",
      message: "Message",
      messagePlaceholder:
        "Tell us about the scope, timeline, and what success looks like.",
      submit: "Send inquiry",
      successTitle: "Inquiry received",
      successBody: (name, type, email) =>
        `Thanks, ${name || "there"}. We’ve logged your ${type.toLowerCase()} inquiry and will reply to ${email} within 1 working day.`,
      sendAnother: "Send another inquiry",
      direct: "Direct",
      responseLabel: "Response time: Within 1 working day",
      locations: "Locations",
      locationList: ["Cairo", "London", "Remote"],
      availability: "Accepting new business inquiries and partnerships",
    },
    caseStudy: {
      backToWork: "Back to work",
      visitLive: "Visit live site",
      client: "Client",
      year: "Year",
      discipline: "Discipline",
      overview: "Overview",
      challenge: "The Challenge",
      solution: "The Solution",
      techStack: "TECH STACK",
      outcomes: "OUTCOMES",
      preview: "PREVIEW",
      platformVisuals: "Platform visuals",
      nextProject: "Next project",
    },
    notFound: {
      eyebrow: "PAGE NOT FOUND",
      description: "The requested page could not be found.",
      cta: "Back to home",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      works: "أعمالنا",
      contact: "تواصل معنا",
    },
    footer: {
      sitemap: "روابط سريعة",
      tagline:
        "شركة برمجيات تبني أنظمة أعمال مخصصة، ومنصات SaaS، وحلول ERP و CRM تساعد الشركات على تنظيم عملياتها والنمو بثبات.",
      slogan: "نبني حلولاً رقمية ذكية.. تدفع أعمالك للأمام.",
      rights:
        "© 2026 Scarab Tec — Scarab Technology & Software Solutions. جميع الحقوق محفوظة.",
    },
    hero: {
      eyebrow: "SCARAB TEC — تأسست 2026",
      titleStart: "نبني حلولاً رقمية ذكية.",
      titleAccent: "تدفع أعمالك للأمام.",
      description:
        "نطوّر برمجيات مخصصة ومنصات SaaS وأنظمة ERP و CRM متكاملة تساعد شركتك على تسريع التشغيل، وتقليل المجهود اليدوي، والتوسع بثقة.",
      primaryCta: "ابدأ مشروعك",
      secondaryCta: "شاهد أعمالنا",
    },
    workPage: {
      eyebrow: "سابقة الأعمال",
      titleStart: "أنظمة ومنصات",
      titleAccent: "تصنع فرقاً حقيقياً.",
      description:
        "تعرّف على المنصات والأنظمة التي طورناها لعملائنا — من مواقع الشركات المؤمّنة إلى أنظمة إدارة العمليات والـ CRM.",
      cta: "ابدأ مشروعك معنا",
    },
    manifesto: {
      eyebrow: "رؤيتنا في العمل",
      words: [
        { text: "نحوّل", accent: false },
        { text: "تعقيدات", accent: true },
        { text: "التشغيل", accent: false },
        { text: "اليومية", accent: false },
        { text: "إلى", accent: false },
        { text: "أنظمة", accent: true },
        { text: "رقمية", accent: false },
        { text: "سلسة", accent: false },
        { text: "—", accent: false },
        { text: "توفّر", accent: false },
        { text: "وقت", accent: false },
        { text: "فريقك،", accent: false },
        { text: "وترفع", accent: false },
        { text: "كفاءة", accent: true },
        { text: "شركتك", accent: false },
        { text: "وتدعم", accent: false },
        { text: "نموّها.", accent: false },
      ],
    },
    marquee: {
      eyebrow: "شريك تقني للشركات الطموحة",
    },
    selectedWork: {
      eyebrow: "مشاريع مختارة",
      title: "أبرز ما بنيناه",
      subtitle:
        "أنظمة ومنصات حقيقية تعمل اليوم في السوق مع Sigma-Safe و Sarhan و View-Tech.",
    },
    capabilities: {
      eyebrow: "خدماتنا",
      title: "حلول مصممة لتشغيل أذكى وأسرع",
      items: [
        {
          index: "01",
          title: "برمجيات مخصصة",
          description: "أنظمة مصممة على مقاس شركتك",
        },
        {
          index: "02",
          title: "أنظمة المؤسسات",
          description: "حلول ERP و CRM متكاملة",
        },
        {
          index: "03",
          title: "منصات SaaS",
          description: "منتجات سحابية جاهزة للتوسع",
        },
        {
          index: "04",
          title: "تطوير المواقع والمنصات",
          description: "منصات ويب سريعة وعالية الأمان",
        },
        {
          index: "05",
          title: "تطبيقات الموبايل",
          description: "تطبيقات iOS و Android بتجربة سلسة",
        },
        {
          index: "06",
          title: "أتمتة العمليات",
          description: "ربط الأنظمة وتقليل العمل اليدوي",
        },
        {
          index: "07",
          title: "حلول الذكاء الاصطناعي",
          description: "توظيف الذكاء الاصطناعي في خدمة التشغيل",
        },
      ],
    },
    approach: {
      eyebrow: "طريقتنا",
      words: [
        "نفهم",
        "احتياج",
        "شغلك",
        "ونبني",
        "النظام",
        "المناسب",
        "له.",
      ],
      subtitle:
        "برمجيات مخصصة، ومنصات SaaS، وأنظمة ERP و CRM مصممة لتخدم فريقك وتكبر مع نمو شركتك.",
    },
    stats: {
      eyebrow: "أرقامنا",
      labels: [
        "تخصصات أساسية",
        "منصات عاملة في السوق",
        "تطوير مخصص بالكامل",
        "استقرار واعتمادية",
      ],
    },
    process: {
      eyebrow: "خطوات العمل",
      stepLabel: "خطوة",
      steps: [
        {
          index: "01",
          title: "فهم الاحتياج والتحليل",
          description:
            "نجلس معك لنفهم دورة العمل الفعلية والمشاكل اليومية، ونحوّلها إلى خطة تقنية واضحة قبل كتابة سطر كود واحد.",
        },
        {
          index: "02",
          title: "تصميم النظام والتجربة",
          description:
            "نحدد هيكلة قواعد البيانات، وواجهات الاستخدام، وطريقة ربط الأنظمة ببعضها بشكل عملي ومريح للفريق.",
        },
        {
          index: "03",
          title: "التطوير والتنفيذ",
          description:
            "نبني المنصة على مراحل واضحة مع اطلاعك المستمر على التقدم في الواجهات والخوادم ولوحات التحكم.",
        },
        {
          index: "04",
          title: "الإطلاق والمتابعة",
          description:
            "نختبر النظام بدقة، ونطلقه بأمان، وندرّب فريقك عليه مع دعم فني مستمر يضمن استقرار التشغيل.",
        },
      ],
    },
    testimonial: {
      eyebrow: "شهادات عملائنا",
      quote:
        "فريق Scarab Tec جمع لنا تفاصيل التشغيل اليومية في نظام واحد واضح وسريع — مبني فعلاً على طريقة شغلنا على الأرض.",
      role: "شركاء النجاح في الحلول البرمجية",
    },
    finalCta: {
      eyebrow: "لنبدأ العمل معاً",
      titleStart: "جاهز تنقل أعمالك",
      titleAccent: "لمرحلة جديدة؟",
      description:
        "اشرح لنا عن مشروعك أو النظام الذي تحتاجه شركتك — من المنصات المخصصة إلى أنظمة ERP و CRM وحلول الأتمتة.",
      primaryCta: "ابدأ مشروعك",
      secondaryCta: "شاهد أعمالنا",
    },
    about: {
      eyebrow: "عن Scarab Tec",
      titleStart: "نبني حلولاً رقمية ذكية.",
      titleAccent: "تدفع أعمالك للأمام.",
      description:
        "شركة برمجيات مصرية تبني منصات ويب وتطبيقات وأنظمة ERP و CRM مخصصة تساعد الشركات على تنظيم إدارتها والتوسع بكفاءة.",
      cta: "ابدأ مشروعك",
      approachEyebrow: "ماذا نقدّم",
      p1: "بدلاً من إجبار فريقك على التأقلم مع برامج جاهزة لا تناسب طبيعة عملك، نبني لك نظاماً مفصّلاً على دورة شغلك الفعلية — سواء كان منصة ويب، أو نظام ERP/CRM، أو منتج SaaS سحابي.",
      p2: "نرافقك من مرحلة الفكرة وتخطيط النظام، مروراً بالتصميم والتطوير، وحتى الإطلاق الفعلي والدعم المستمر بعد التشغيل.",
      portfolioEyebrow: "مجالات التخصص",
      portfolioTitle: "الخدمات والحلول التقنية",
      divisionCol: "المجال",
      servicesCol: "ما نقدمه",
      podsEyebrow: "فريق العمل",
      podsTitle: "تخصصات هندسية متكاملة",
      pods: [
        {
          name: "تطوير الأنظمة والخوادم",
          role: "Backend & Cloud",
          initials: "SE",
          bio: "بناء قواعد بيانات قوية وواجهات API سريعة ومؤمّنة لمنصات SaaS وأنظمة الشركات.",
        },
        {
          name: "تطوير الواجهات والموبايل",
          role: "Web & Mobile UX",
          initials: "WM",
          bio: "تصميم وتطوير شاشات واضحة وسريعة تجعل المهام اليومية أسهل لفريقك ولعملائك.",
        },
        {
          name: "الأتمتة وربط الأنظمة",
          role: "Automation & AI",
          initials: "AI",
          bio: "ربط أدوات العمل ببعضها وتوظيف الذكاء الاصطناعي لاختصار الوقت وتقليل الأخطاء البشرية.",
        },
      ],
    },
    contact: {
      eyebrow: "تواصل معنا",
      titleStart: "جاهز نبدأ",
      titleAccent: "مشروعك القادم؟",
      description:
        "شاركنا فكرة مشروعك أو التحدي التقني الذي يواجهك، وسيتواصل معك فريقنا خلال يوم عمل واحد بخطوات عملية واضحة.",
      formTitle: "تفاصيل المشروع",
      name: "الاسم",
      namePlaceholder: "الاسم بالكامل",
      email: "البريد الإلكتروني",
      emailPlaceholder: "you@company.com",
      company: "الشركة",
      optional: "(اختياري)",
      companyPlaceholder: "اسم الشركة أو المؤسسة",
      projectType: "نوع المشروع",
      message: "تفاصيل المشروع",
      messagePlaceholder:
        "اشرح لنا باختصار عن فكرة المشروع، والوقت المتوقع، وأهم المميزات المطلوبة.",
      submit: "إرسال الطلب",
      successTitle: "وصلتنا رسالتك بنجاح",
      successBody: (name, type, email) =>
        `أهلاً ${name || "بك"}، استلمنا طلبك بخصوص (${type}) وسنتواصل معك على ${email} خلال يوم عمل واحد.`,
      sendAnother: "إرسال طلب جديد",
      direct: "تواصل مباشر",
      responseLabel: "مدة الرد: خلال يوم عمل واحد",
      locations: "التواجد",
      locationList: ["القاهرة", "عن بُعد"],
      availability: "متاحون لاستقبال مشاريع وشراكات جديدة",
    },
    caseStudy: {
      backToWork: "العودة لأعمالنا",
      visitLive: "تصفّح الموقع الحي",
      client: "العميل",
      year: "السنة",
      discipline: "نوع المشروع",
      overview: "نبذة عن المشروع",
      challenge: "التحدي",
      solution: "كيف حللناه",
      techStack: "التقنيات المستخدمة",
      outcomes: "أبرز ما تم إنجازه",
      preview: "لقطات حية",
      platformVisuals: "واجهة وهوية المنصة",
      nextProject: "المشروع التالي",
    },
    notFound: {
      eyebrow: "صفحة غير موجودة",
      description: "الصفحة التي تبحث عنها غير متوفرة أو تم نقلها.",
      cta: "العودة للرئيسية",
    },
  },
};

interface LanguageContextValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  href: (path: string) => string;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  children,
  initialLang = "en",
}: {
  children: ReactNode;
  initialLang?: Lang;
}) {
  const lang = initialLang;
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem("scarab-lang", lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, dir]);

  const setLang = () => {};
  const toggleLang = () => {};
  const href = (path: string) => {
    if (
      path.startsWith("http") ||
      path.startsWith("mailto:") ||
      path.startsWith("tel:") ||
      path.startsWith("#")
    ) {
      return path;
    }
    const clean = path.startsWith("/") ? path : `/${path}`;
    if (clean === "/") return `/${lang}`;
    if (
      clean.startsWith("/en/") ||
      clean.startsWith("/ar/") ||
      clean === "/en" ||
      clean === "/ar"
    ) {
      return clean;
    }
    return `/${lang}${clean}`;
  };

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <LanguageContext.Provider
        value={{
          lang,
          dir,
          setLang,
          toggleLang,
          href,
          t: DICTIONARY[lang],
        }}
      >
        {children}
      </LanguageContext.Provider>
    </MotionConfig>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
