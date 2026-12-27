"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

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
      rights: "© 2026 Scarab Tec. All rights reserved.",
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
        "Explore our deployed software platforms, custom web systems, and full-stack business solutions across Sigma-Safe, Sarhan, and View-Tech.",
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
        "Tell us about your project, goals, or partnership idea. Our team replies within two business days with clear next steps.",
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
        `Thanks, ${name || "there"}. We’ve logged your ${type.toLowerCase()} inquiry and will reply to ${email} within two business days.`,
      sendAnother: "Send another inquiry",
      direct: "Direct",
      responseLabel: "Response time: Within two business days",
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
      works: "معرض الأعمال",
      contact: "تواصل معنا",
    },
    footer: {
      sitemap: "روابط الموقع",
      tagline:
        "شركة تقنية تقدم حلولاً برمجية ذكية ومنصات SaaS قابلة للتوسع وأنظمة مؤسسية متكاملة تساعد الشركات على الابتكار والأتمتة والنمو.",
      slogan: "نهندس الحلول الرقمية. نمكّن الأعمال.",
      rights: "© 2026 Scarab Tec. جميع الحقوق محفوظة.",
    },
    hero: {
      eyebrow: "SCARAB TEC — تأسست 2026",
      titleStart: "نهندس الحلول الرقمية.",
      titleAccent: "نمكّن الأعمال.",
      description:
        "شركة تقنية تقدم حلولاً برمجية ذكية ومنصات SaaS قابلة للتوسع وأنظمة مؤسسية متكاملة تساعد الشركات على الابتكار والأتمتة والنمو.",
      primaryCta: "ابدأ مشروعك",
      secondaryCta: "تصفح أعمالنا",
    },
    workPage: {
      eyebrow: "معرض الأعمال",
      titleStart: "منصات مبنية",
      titleAccent: "لأثر حقيقي.",
      description:
        "استكشف منصاتنا البرمجية وأنظمة الويب المخصصة وحلول الأعمال المتكاملة لمشاريع Sigma-Safe و Sarhan و View-Tech.",
      cta: "ابدأ مشروعك",
    },
    manifesto: {
      eyebrow: "رؤيتنا",
      words: [
        { text: "نحوّل", accent: false },
        { text: "تحديات", accent: true },
        { text: "الأعمال", accent: false },
        { text: "المعقدة", accent: false },
        { text: "إلى", accent: false },
        { text: "حلول", accent: true },
        { text: "رقمية", accent: false },
        { text: "قوية", accent: false },
        { text: "—", accent: false },
        { text: "مصممة", accent: false },
        { text: "لتمكين", accent: false },
        { text: "شركتك", accent: false },
        { text: "من", accent: false },
        { text: "النمو", accent: false },
        { text: "والعمل", accent: false },
        { text: "بذكاء", accent: true },
        { text: "وتحقيق", accent: false },
        { text: "المزيد.", accent: false },
      ],
    },
    marquee: {
      eyebrow: "ندعم الشركات والمنصات الرقمية",
    },
    selectedWork: {
      eyebrow: "أعمال مختارة",
      title: "منصاتنا المميزة",
      subtitle:
        "حلول برمجية منجزة عبر مشاريع Sigma-Safe و Sarhan و View-Tech.",
    },
    capabilities: {
      eyebrow: "باقة الخدمات",
      title: "حلول مبنية لعمليات أذكى",
      items: [
        {
          index: "01",
          title: "الحلول البرمجية",
          description: "برمجيات أعمال مخصصة",
        },
        {
          index: "02",
          title: "حلول المؤسسات",
          description: "أنظمة ERP و CRM",
        },
        {
          index: "03",
          title: "تطوير منصات SaaS",
          description: "منصات سحابية قابلة للتوسع",
        },
        {
          index: "04",
          title: "تطوير الويب",
          description: "مواقع الشركات وتطبيقات الويب",
        },
        {
          index: "05",
          title: "تطوير الموبايل",
          description: "تطبيقات Android و iOS",
        },
        {
          index: "06",
          title: "أتمتة الأعمال",
          description: "أتمتة العمليات وسير العمل",
        },
        {
          index: "07",
          title: "حلول الذكاء الاصطناعي",
          description: "تكامل الذكاء الاصطناعي والأنظمة الذكية",
        },
      ],
    },
    approach: {
      eyebrow: "منهجيتنا",
      words: [
        "نحوّل",
        "التحديات",
        "المعقدة",
        "إلى",
        "حلول",
        "رقمية",
        "قوية.",
      ],
      subtitle:
        "برمجيات مخصصة ومنصات SaaS وأنظمة ERP و CRM وأتمتة — مصممة لنمو حقيقي لأعمالك.",
    },
    stats: {
      eyebrow: "بالأرقام",
      labels: [
        "تخصصات رئيسية",
        "منصات منشورة",
        "هندسة مخصصة",
        "اعتمادية الأنظمة",
      ],
    },
    process: {
      eyebrow: "كيف نعمل",
      stepLabel: "المرحلة",
      steps: [
        {
          index: "01",
          title: "الاكتشاف والتحليل",
          description:
            "ندرس أهداف عملك ونقاط الاختناق والأنظمة الحالية لتحويل التحديات التشغيلية إلى خارطة طريق تقنية واضحة.",
        },
        {
          index: "02",
          title: "التصميم المعماري",
          description:
            "نصمم بنية النظام وقواعد البيانات وتجربة المستخدم ونقاط تكامل الـ API ونعتمدها قبل بدء التطوير.",
        },
        {
          index: "03",
          title: "التطوير والهندسة",
          description:
            "تنفيذ تدريجي وشفاف عبر الخوادم وواجهات الويب والموبايل ووحدات ERP/CRM والأتمتة.",
        },
        {
          index: "04",
          title: "الإطلاق والتوسع",
          description:
            "اختبارات جودة شاملة ونشر سلس وتدريب للفرق ودعم تقني مستمر لضمان نمو أعمالك بثقة.",
        },
      ],
    },
    testimonial: {
      eyebrow: "آراء شركائنا",
      quote:
        "حوّلت Scarab Tec عملياتنا اليومية المعقدة إلى منصة برمجية واحدة موثوقة — سريعة، سهلة، ومصممة بدقة حول طريقة عمل شركتنا الفعلية.",
      role: "حلول برمجية ورقمية للمؤسسات",
    },
    finalCta: {
      eyebrow: "استفسارات الأعمال والشراكات",
      titleStart: "لنبني مستقبل",
      titleAccent: "أعمالك.",
      description:
        "تواصل معنا لاستفسارات الأعمال والشراكات — برمجيات مخصصة، منصات SaaS، أنظمة ERP و CRM، وأتمتة.",
      primaryCta: "ابدأ مشروعك",
      secondaryCta: "تصفح أعمالنا",
    },
    about: {
      eyebrow: "عن Scarab Tec",
      titleStart: "نهندس الحلول الرقمية.",
      titleAccent: "نمكّن الأعمال.",
      description:
        "شركة تقنية تقدم حلولاً برمجية ذكية ومنصات SaaS قابلة للتوسع وأنظمة مؤسسية متكاملة تساعد الشركات على الابتكار والأتمتة والنمو.",
      cta: "ابدأ مشروعك",
      approachEyebrow: "مهمتنا",
      p1: "نحوّل الاختناقات التشغيلية المعقدة إلى برمجيات موثوقة وقابلة للتوسع. بدلاً من إجبار فريقك على التكيّف مع أدوات عامة، نصمم برمجيات أعمال مخصصة وأنظمة ERP/CRM ومنصات SaaS سحابية وأتمتة ذكية بالذكاء الاصطناعي حول طبيعة عملك الحقيقية.",
      p2: "من الاكتشاف التقني والهندسة المعمارية إلى تطوير الويب والموبايل وأتمتة العمليات وتكامل الذكاء الاصطناعي — نكون شريكك التقني من الفكرة حتى الإنتاج.",
      portfolioEyebrow: "باقة الخدمات",
      portfolioTitle: "الأقسام والخدمات الرئيسية",
      divisionCol: "القسم",
      servicesCol: "الخدمات",
      podsEyebrow: "قدراتنا الهندسية",
      podsTitle: "تنفيذ عبر فرق هندسية متخصصة",
      pods: [
        {
          name: "هندسة البرمجيات",
          role: "الأنظمة الخلفية والسحابية",
          initials: "SE",
          bio: "بناء منصات SaaS قابلة للتوسع وأنظمة ERP/CRM وواجهات API آمنة وعالية الأداء.",
        },
        {
          name: "منتجات الويب والموبايل",
          role: "الواجهات وتجربة المستخدم",
          initials: "WM",
          bio: "تصميم واجهات سريعة وبديهية تحوّل العمليات المعقدة إلى مهام يومية بسيطة.",
        },
        {
          name: "الأتمتة والتكامل",
          role: "التحول الرقمي",
          initials: "AI",
          bio: "ربط الأنظمة القائمة وأتمتة المهام اليدوية وضمان إطلاقات إنتاجية مستقرة.",
        },
      ],
    },
    contact: {
      eyebrow: "استفسارات الأعمال والشراكات",
      titleStart: "لنبني مستقبل",
      titleAccent: "أعمالك.",
      description:
        "شاركنا تفاصيل مشروعك أو أهدافك أو فكرة الشراكة. سيرد فريقنا خلال يومي عمل بخطوات واضحة.",
      formTitle: "استفسار مشروع",
      name: "الاسم",
      namePlaceholder: "اسمك الكامل",
      email: "البريد الإلكتروني",
      emailPlaceholder: "you@company.com",
      company: "الشركة",
      optional: "(اختياري)",
      companyPlaceholder: "اسم الشركة أو المؤسسة",
      projectType: "نوع المشروع",
      message: "الرسالة",
      messagePlaceholder:
        "اشرح لنا نطاق المشروع والجدول الزمني والأهداف المطلوبة.",
      submit: "إرسال الاستفسار",
      successTitle: "تم استلام رسالتك",
      successBody: (name, type, email) =>
        `شكراً لك يا ${name || "عزيزنا"}. تم تسجيل طلبك بخصوص ${type} وسنتواصل معك عبر ${email} خلال يومي عمل.`,
      sendAnother: "إرسال استفسار آخر",
      direct: "التواصل المباشر",
      responseLabel: "وقت الرد: خلال يومي عمل",
      locations: "المواقع",
      locationList: ["القاهرة", "لندن", "عن بُعد"],
      availability: "نستقبل استفسارات الأعمال والشراكات الجديدة",
    },
    caseStudy: {
      backToWork: "العودة للأعمال",
      visitLive: "زيارة الموقع",
      client: "العميل",
      year: "السنة",
      discipline: "التخصص",
      overview: "نظرة عامة",
      challenge: "التحدي",
      solution: "الحل",
      techStack: "التقنيات المستخدمة",
      outcomes: "النتائج والمميزات",
      preview: "معاينة",
      platformVisuals: "صور المنصة",
      nextProject: "المشروع التالي",
    },
    notFound: {
      eyebrow: "الصفحة غير موجودة",
      description: "عذراً، تعذر العثور على الصفحة المطلوبة.",
      cta: "العودة للرئيسية",
    },
  },
};

interface LanguageContextValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("scarab-lang");
      if (saved === "ar" || saved === "en") {
        setLangState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem("scarab-lang", lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const setLang = (next: Lang) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === "en" ? "ar" : "en"));

  return (
    <LanguageContext.Provider
      value={{
        lang,
        dir: lang === "ar" ? "rtl" : "ltr",
        setLang,
        toggleLang,
        t: DICTIONARY[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
