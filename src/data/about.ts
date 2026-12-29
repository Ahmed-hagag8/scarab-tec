import type { Lang } from "@/components/LanguageProvider";

export interface SimpleItem {
  title: string;
  description: string;
}

export interface ProcessItem {
  index: string;
  title: string;
  description: string;
}

export interface TechCategory {
  id: string;
  label: string;
  items: string[];
}

export interface AboutContent {
  hero: {
    eyebrow: string;
    topRight: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  whoWeAre: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    highlights: { value: string; label: string }[];
  };
  missionVision: {
    eyebrow: string;
    missionTitle: string;
    missionBody: string;
    visionTitle: string;
    visionBody: string;
  };
  coreSolutions: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: SimpleItem[];
  };
  whyChoose: {
    eyebrow: string;
    title: string;
    items: SimpleItem[];
  };
  process: {
    eyebrow: string;
    title: string;
    steps: ProcessItem[];
  };
  techStack: {
    eyebrow: string;
    title: string;
    allLabel: string;
    note: string;
    categories: TechCategory[];
  };
  industries: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: string[];
  };
  commitment: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    p1: string;
    p2: string;
  };
  finalCta: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
}

export const ABOUT_CONTENT: Record<Lang, AboutContent> = {
  en: {
    hero: {
      eyebrow: "ABOUT SCARAB TEC",
      topRight: "Engineering Digital Solutions. Empowering Businesses.",
      titleStart: "Engineering Digital Solutions.",
      titleAccent: "Empowering Businesses.",
      description:
        "Scarab Tec is a software solutions company dedicated to building innovative digital products, intelligent business systems, and scalable technology solutions that help organizations transform, automate, and grow.",
      primaryCta: "Explore Our Solutions",
      secondaryCta: "Contact Us",
    },
    whoWeAre: {
      eyebrow: "WHO WE ARE",
      heading: "Technology built around real business outcomes.",
      paragraphs: [
        "Scarab Tec — Scarab Technology & Software Solutions (also known as Scarab Tech) — is a software engineering company specializing in custom software development, enterprise platforms, and digital transformation.",
        "We combine deep software engineering expertise with practical business understanding to build systems that solve real operational challenges — not just ship code.",
        "From custom business applications to comprehensive ERP and CRM platforms and scalable cloud SaaS products, we help organizations simplify workflows, elevate productivity, and unlock measurable growth.",
      ],
      highlights: [
        { value: "6+", label: "Core Solution Pillars" },
        { value: "100%", label: "Tailored Architecture" },
        { value: "EN / AR", label: "Bilingual Execution" },
      ],
    },
    missionVision: {
      eyebrow: "PURPOSE & DIRECTION",
      missionTitle: "Our Mission",
      missionBody:
        "To empower businesses through innovative, reliable, and scalable software solutions that simplify operations, optimize performance, and accelerate digital growth.",
      visionTitle: "Our Vision",
      visionBody:
        "To become a trusted technology partner for businesses worldwide, recognized for delivering impactful digital products and transforming the way organizations operate.",
    },
    coreSolutions: {
      eyebrow: "OUR CORE SOLUTIONS",
      title: "Six pillars of digital capability",
      subtitle:
        "End-to-end engineering services tailored for modern enterprises, growing SMEs, and ambitious founders.",
      items: [
        {
          title: "Custom Software Development",
          description:
            "Tailored software architected around your exact business requirements, workflows, and growth roadmap.",
        },
        {
          title: "ERP Solutions",
          description:
            "Integrated systems unifying operations, inventory, finance, procurement, and resource management.",
        },
        {
          title: "CRM Solutions",
          description:
            "Smart customer relationship, pipeline, and sales management platforms built for conversion and retention.",
        },
        {
          title: "SaaS Platforms",
          description:
            "Scalable cloud-based software products engineered for multi-tenancy, reliability, and recurring growth.",
        },
        {
          title: "Web & Mobile Development",
          description:
            "Modern, fast digital applications crafted for both internal teams and customer-facing experiences.",
        },
        {
          title: "AI & Business Automation",
          description:
            "Intelligent workflow automation and AI-powered integrations that eliminate manual bottlenecks.",
        },
      ],
    },
    whyChoose: {
      eyebrow: "WHY CHOOSE SCARAB TEC",
      title: "Built to be your long-term partner",
      items: [
        {
          title: "Business-Driven Approach",
          description:
            "We deeply understand your business model and bottlenecks before designing a single line of technology.",
        },
        {
          title: "Customized Solutions",
          description:
            "Every platform is engineered around your exact operational requirements — never rigid templates.",
        },
        {
          title: "Scalable Architecture",
          description:
            "Clean, modular systems designed to handle growth, new features, and expanding user bases effortlessly.",
        },
        {
          title: "Modern Technologies",
          description:
            "We leverage proven, up-to-date frameworks and cloud tooling to keep your product fast and maintainable.",
        },
        {
          title: "Security & Reliability",
          description:
            "Hardened development practices, strict validation, RBAC, and resilient deployment pipelines come standard.",
        },
        {
          title: "Long-Term Partnership",
          description:
            "From initial discovery through post-launch evolution, we stand beside you across your digital journey.",
        },
      ],
    },
    process: {
      eyebrow: "OUR DEVELOPMENT PROCESS",
      title: "From idea to production in six disciplined steps",
      steps: [
        {
          index: "01",
          title: "Discovery & Analysis",
          description:
            "Understanding your business goals, operational workflows, user needs, and technical requirements.",
        },
        {
          index: "02",
          title: "Planning & Strategy",
          description:
            "Defining system architecture, database structure, technology stack, milestones, and project scope.",
        },
        {
          index: "03",
          title: "UI/UX Design",
          description:
            "Creating intuitive, accessible, and conversion-focused experiences across desktop and mobile.",
        },
        {
          index: "04",
          title: "Development",
          description:
            "Building clean, secure, and scalable backend APIs, web apps, mobile apps, and integrations.",
        },
        {
          index: "05",
          title: "Testing & Quality Assurance",
          description:
            "Verifying performance, security, responsiveness, and reliability across real-world scenarios.",
        },
        {
          index: "06",
          title: "Deployment & Support",
          description:
            "Launching smoothly to production with monitoring, onboarding, and ongoing engineering support.",
        },
      ],
    },
    techStack: {
      eyebrow: "TECHNOLOGIES WE WORK WITH",
      title: "A modern, battle-tested stack",
      allLabel: "All",
      note: "Selected technologies applied across our production engineering stack.",
      categories: [
        {
          id: "backend",
          label: "Backend",
          items: ["PHP", "Laravel", "Node.js", "Python"],
        },
        {
          id: "frontend",
          label: "Frontend",
          items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
        },
        {
          id: "mobile",
          label: "Mobile",
          items: ["React Native", "Flutter"],
        },
        {
          id: "databases",
          label: "Databases",
          items: ["MySQL", "PostgreSQL", "MongoDB", "SQLite", "Redis"],
        },
        {
          id: "cloud",
          label: "Cloud & DevOps",
          items: ["AWS", "Docker", "GitHub", "Vercel"],
        },
        {
          id: "ai",
          label: "AI & Automation",
          items: ["Python", "AI APIs", "Voice AI", "Machine Learning", "AI Agents"],
        },
      ],
    },
    industries: {
      eyebrow: "INDUSTRIES WE SERVE",
      title: "Built to support diverse business sectors",
      subtitle:
        "Our software engineering capabilities adapt to the operational needs of each sector.",
      items: [
        "Healthcare",
        "E-commerce & Retail",
        "Education",
        "Logistics & Transportation",
        "Real Estate",
        "Manufacturing",
        "Professional Services",
        "Startups & SMEs",
      ],
    },
    commitment: {
      eyebrow: "OUR COMMITMENT",
      titleStart: "Technology with Purpose.",
      titleAccent: "Solutions with Impact.",
      p1: "At Scarab Tec, we believe technology should do more than solve technical problems. It should create opportunities, improve business performance, and deliver measurable value.",
      p2: "We focus on building solutions that make businesses more efficient, connected, and ready for the future.",
    },
    finalCta: {
      eyebrow: "LET'S BUILD SOMETHING GREAT",
      titleStart: "Ready to Transform",
      titleAccent: "Your Business?",
      description:
        "Whether you're looking to develop a custom software solution, implement an ERP or CRM system, or launch your next SaaS platform, Scarab Tec is ready to turn your vision into reality.",
      primaryCta: "Start Your Project",
      secondaryCta: "Talk to Our Team",
    },
  },
  ar: {
    hero: {
      eyebrow: "من نحن",
      topRight: "نبني حلولاً رقمية ذكية.. تدفع أعمالك للأمام.",
      titleStart: "نبني حلولاً رقمية ذكية.",
      titleAccent: "تدفع أعمالك للأمام.",
      description:
        "Scarab Tec شركة برمجيات متخصصة في تطوير الأنظمة المخصصة، ومنصات SaaS، وحلول إدارة الشركات التي تساعدك على تنظيم التشغيل والتوسع بثقة.",
      primaryCta: "تعرّف على خدماتنا",
      secondaryCta: "تواصل معنا",
    },
    whoWeAre: {
      eyebrow: "قصتنا",
      heading: "تكنولوجيا مبنية لخدمة الشغل الحقيقي على الأرض.",
      paragraphs: [
        "Scarab Tec (سكاراب تك — Scarab Tech & Scarab Technology) هي شركة حلول برمجية (Scarab Software Solutions) تركّز على بناء البرمجيات المخصصة، وأنظمة إدارة المؤسسات، ومنصات الويب والموبايل.",
        "لا نكتب كوداً لمجرد التنفيذ؛ بل ندرس دورة العمل الفعلية داخل شركتك لنبني نظاماً يحل مشاكل التشغيل اليومية ويسهّل حياة فريقك.",
        "سواء كنت تحتاج منصة ويب سريعة ومؤمّنة، أو نظام ERP و CRM متكامل، أو منتج SaaS جاهز للتوسع — نصمم لك الحل الذي يناسب مرحلتك الحالية ويكبر معك.",
      ],
      highlights: [
        { value: "6+", label: "مجالات تخصص رئيسية" },
        { value: "100%", label: "أنظمة مفصّلة على مقاسك" },
        { value: "AR / EN", label: "دعم كامل للعربية والإنجليزية" },
      ],
    },
    missionVision: {
      eyebrow: "رسالتنا ورؤيتنا",
      missionTitle: "رسالتنا",
      missionBody:
        "مساعدة الشركات على استبدال الفوضى والعمل اليدوي بأنظمة برمجية واضحة، سريعة، ويُعتمد عليها يومياً في إدارة وتنمية الأعمال.",
      visionTitle: "رؤيتنا",
      visionBody:
        "أن نكون الشريك التقني الأول للشركات الطموحة في مصر والمنطقة، عبر تقديم منتجات رقمية عالية الجودة تصنع أثراً ملموساً في نمو عملائنا.",
    },
    coreSolutions: {
      eyebrow: "خدماتنا الأساسية",
      title: "حلول برمجية تغطي كل احتياجات شركتك",
      subtitle:
        "تطوير متكامل مصمم للشركات الطموحة والمؤسسات التي تبحث عن نظام مستقر وقابل للنمو.",
      items: [
        {
          title: "تطوير البرمجيات المخصصة",
          description:
            "أنظمة مفصّلة بالكامل على طبيعة شغلك وخطوات العمل داخل شركتك، بعيداً عن قيود القوالب الجاهزة.",
        },
        {
          title: "أنظمة ERP لإدارة الموارد",
          description:
            "منظومة موحّدة تربط الحسابات والمخازن والمشتريات والتشغيل في لوحة تحكم واحدة واضحة.",
        },
        {
          title: "أنظمة CRM وإدارة المبيعات",
          description:
            "متابعة دقيقة للعملاء والفرص البيعية وفريق المبيعات والعمليات الميدانية لزيادة الإغلاق والاحتفاظ بالعملاء.",
        },
        {
          title: "تطوير منصات SaaS",
          description:
            "بناء منتجات سحابية حديثة ببنية قوية تتحمّل التوسع وتعدد المستخدمين والاشتراكات.",
        },
        {
          title: "مواقع ومنصات الويب والموبايل",
          description:
            "مواقع شركات وتطبيقات ويب وموبايل سريعة وعصرية تمنح عملاءك وفريقك تجربة استخدام مريحة.",
        },
        {
          title: "الذكاء الاصطناعي وأتمتة المهام",
          description:
            "أتمتة الخطوات المتكررة وربط أدواتك بالذكاء الاصطناعي لتوفير ساعات من المجهود اليدوي يومياً.",
        },
      ],
    },
    whyChoose: {
      eyebrow: "لماذا Scarab Tec؟",
      title: "شريك تقني يفهم البزنس قبل الكود",
      items: [
        {
          title: "نفهم طبيعة عملك أولاً",
          description:
            "نبدأ بفهم طريقة إدارتك وتحديات فريقك الفعلية قبل اقتراح أي حل تقني.",
        },
        {
          title: "تفصيل كامل بدون قوالب جاهزة",
          description:
            "كل شاشة وكل صلاحية تُصمّم لتخدم دورة العمل الحقيقية داخل مؤسستك.",
        },
        {
          title: "بنية جاهزة للتوسع",
          description:
            "نبني الكود وقواعد البيانات بطريقة نظيفة تسمح بإضافة مميزات وفروع ومستخدمين جدد بسهولة.",
        },
        {
          title: "تقنيات حديثة ومستقرة",
          description:
            "نعتمد على أقوى تقنيات السوق مثل Next.js و Laravel و Docker لضمان السرعة وسهولة الصيانة مستقبلاً.",
        },
        {
          title: "أمان واعتمادية عالية",
          description:
            "تأمين البيانات، وضبط الصلاحيات بدقة، والنسخ الاحتياطي، وحماية النماذج جزء أساسي من كل مشروع.",
        },
        {
          title: "معك بعد الإطلاق",
          description:
            "لا ينتهي دورنا عند التسليم؛ نتابع الأداء وندعم فريقك ونطوّر المنصة باستمرار مع توسع أعمالك.",
        },
      ],
    },
    process: {
      eyebrow: "طريقة عملنا",
      title: "من الفكرة إلى التشغيل الفعلي في 6 خطوات واضحة",
      steps: [
        {
          index: "01",
          title: "جلسات الفهم والتحليل",
          description:
            "نجمع تفاصيل المشروع، ونحدد أهداف البزنس، واحتياجات المستخدمين بدقة.",
        },
        {
          index: "02",
          title: "تخطيط النظام والمراحل",
          description:
            "نضع هيكل قاعدة البيانات، والتقنيات المناسبة، وخطة زمنية واضحة للتسليم.",
        },
        {
          index: "03",
          title: "تصميم الواجهات وتجربة المستخدم",
          description:
            "نصمم شاشات عصرية وسهلة الاستخدام تناسب الهوية البصرية لشركتك على الكمبيوتر والموبايل.",
        },
        {
          index: "04",
          title: "البرمجة والتطوير",
          description:
            "نبني الواجهات والخوادم ولوحة التحكم وعمليات الربط مع الأنظمة الخارجية بأعلى جودة.",
        },
        {
          index: "05",
          title: "الاختبار ومراجعة الجودة",
          description:
            "نجرّب كل سيناريوهات الاستخدام ونتأكد من السرعة والأمان ودقة الحسابات قبل الإطلاق.",
        },
        {
          index: "06",
          title: "الإطلاق والدعم المستمر",
          description:
            "نرفع المشروع على السيرفرات الإنتاجية، وندرّب فريقك، ونستمر معك بالدعم والتطوير.",
        },
      ],
    },
    techStack: {
      eyebrow: "التقنيات التي نعتمد عليها",
      title: "أدوات وتقنيات حديثة ومجرّبة في السوق",
      allLabel: "الكل",
      note: "تقنيات نستخدمها يومياً في بناء وتشغيل مشاريع عملائنا الفعلية.",
      categories: [
        {
          id: "backend",
          label: "الخوادم (Backend)",
          items: ["PHP", "Laravel", "Node.js", "Python"],
        },
        {
          id: "frontend",
          label: "الواجهات (Frontend)",
          items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
        },
        {
          id: "mobile",
          label: "تطبيقات الموبايل",
          items: ["React Native", "Flutter"],
        },
        {
          id: "databases",
          label: "قواعد البيانات",
          items: ["MySQL", "PostgreSQL", "MongoDB", "SQLite", "Redis"],
        },
        {
          id: "cloud",
          label: "السيرفرات و DevOps",
          items: ["AWS", "Docker", "GitHub", "Vercel"],
        },
        {
          id: "ai",
          label: "الذكاء الاصطناعي والأتمتة",
          items: ["Python", "AI APIs", "Voice AI", "Machine Learning", "AI Agents"],
        },
      ],
    },
    industries: {
      eyebrow: "القطاعات التي نخدمها",
      title: "خبرة عملية في قطاعات متنوعة",
      subtitle:
        "نطوّع حلولنا البرمجية لتناسب تفاصيل التشغيل الخاصة بكل مجال.",
      items: [
        "القطاع الطبي والرعاية الصحية",
        "التجارة الإلكترونية والتجزئة",
        "التعليم والتدريب",
        "الشحن واللوجستيات والتصدير",
        "العقارات والمقاولات",
        "المصانع والإنتاج",
        "الشركات الخدمية والاستشارية",
        "الشركات الناشئة والمتوسطة",
      ],
    },
    commitment: {
      eyebrow: "التزامنا معك",
      titleStart: "تكنولوجيا لخدمة هدفك.",
      titleAccent: "وحلول تصنع فارقاً.",
      p1: "في Scarab Tec نؤمن أن قيمة أي نظام برمجي تُقاس بمدى تسهيله لشغلك اليومي ومساهمته المباشرة في زيادة أرباحك وكفاءة فريقك.",
      p2: "لذلك نركّز دائماً على بناء أنظمة عملية، سريعة، ومستقرة تعتمد عليها شركتك لسنوات.",
    },
    finalCta: {
      eyebrow: "ابدأ خطوتك القادمة",
      titleStart: "جاهز لتطوير",
      titleAccent: "منظومة أعمالك؟",
      description:
        "سواء كنت تخطط لبناء نظام مخصص، أو تطبيق ERP/CRM لفريقك، أو إطلاق منصة رقمية جديدة — فريق Scarab Tec جاهز للتنفيذ معك خطوة بخطوة.",
      primaryCta: "ابدأ مشروعك الآن",
      secondaryCta: "تحدث مع فريقنا",
    },
  },
};
