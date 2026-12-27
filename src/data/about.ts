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
        "Scarab Tec is a technology company specializing in custom software development, enterprise solutions, and digital transformation.",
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
          items: ["React", "Next.js", "TypeScript", "JavaScript"],
        },
        {
          id: "mobile",
          label: "Mobile",
          items: ["React Native", "Flutter"],
        },
        {
          id: "databases",
          label: "Databases",
          items: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
        },
        {
          id: "cloud",
          label: "Cloud & DevOps",
          items: ["AWS", "Docker", "GitHub", "Vercel"],
        },
        {
          id: "ai",
          label: "AI & Automation",
          items: ["Python", "AI APIs", "Voice AI", "Machine Learning"],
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
      eyebrow: "عن Scarab Tec",
      topRight: "نهندس الحلول الرقمية. نمكّن الأعمال.",
      titleStart: "نهندس الحلول الرقمية.",
      titleAccent: "نمكّن الأعمال.",
      description:
        "Scarab Tec هي شركة حلول برمجية متخصصة في بناء المنتجات الرقمية المبتكرة وأنظمة الأعمال الذكية والحلول التقنية القابلة للتوسع لمساعدة المؤسسات على التحول والأتمتة والنمو.",
      primaryCta: "استكشف حلولنا",
      secondaryCta: "تواصل معنا",
    },
    whoWeAre: {
      eyebrow: "من نحن",
      heading: "تقنية مبنية حول نتائج الأعمال الحقيقية.",
      paragraphs: [
        "Scarab Tec هي شركة تقنية متخصصة في تطوير البرمجيات المخصصة وحلول المؤسسات والتحول الرقمي.",
        "نجمع بين الخبرة الهندسية العميقة والفهم العملي لطبيعة الأعمال لبناء أنظمة تحل تحديات التشغيل الحقيقية — لا مجرد كتابة أكواد.",
        "من تطبيقات الأعمال المخصصة إلى أنظمة ERP و CRM الشاملة ومنصات SaaS السحابية القابلة للتوسع، نساعد الشركات على تبسيط العمليات ورفع الإنتاجية وفتح آفاق جديدة للنمو.",
      ],
      highlights: [
        { value: "6+", label: "محاور حلول أساسية" },
        { value: "100%", label: "هندسة مخصصة" },
        { value: "EN / AR", label: "تنفيذ ثنائي اللغة" },
      ],
    },
    missionVision: {
      eyebrow: "الرسالة والرؤية",
      missionTitle: "رسالتنا",
      missionBody:
        "تمكين الشركات من خلال حلول برمجية مبتكرة وموثوقة وقابلة للتوسع تبسّط العمليات وتحسّن الأداء وتسرّع النمو الرقمي.",
      visionTitle: "رؤيتنا",
      visionBody:
        "أن نصبح شريكاً تقنياً موثوقاً للشركات حول العالم، معروفين بتقديم منتجات رقمية مؤثرة وتطوير أساليب عمل المؤسسات.",
    },
    coreSolutions: {
      eyebrow: "حلولنا الأساسية",
      title: "ستة محاور للقدرة الرقمية",
      subtitle:
        "خدمات هندسية متكاملة مصممة للمؤسسات الحديثة والشركات النامية ورواد الأعمال الطموحين.",
      items: [
        {
          title: "تطوير البرمجيات المخصصة",
          description:
            "برمجيات مصممة بدقة حول متطلبات عملك وسير عملياتك وخارطة نموك.",
        },
        {
          title: "حلول ERP",
          description:
            "أنظمة متكاملة لتوحيد إدارة العمليات والمخزون والمالية والمشتريات والموارد.",
        },
        {
          title: "حلول CRM",
          description:
            "أنظمة ذكية لإدارة علاقات العملاء ومسارات المبيعات لتعزيز التحويل والولاء.",
        },
        {
          title: "منصات SaaS",
          description:
            "منتجات برمجية سحابية قابلة للتوسع مبنية للاعتمادية والنمو المستمر.",
        },
        {
          title: "تطوير الويب والموبايل",
          description:
            "تطبيقات رقمية حديثة وسريعة تخدم الفرق الداخلية وتجربة العملاء معاً.",
        },
        {
          title: "الذكاء الاصطناعي وأتمتة الأعمال",
          description:
            "أتمتة ذكية وتكاملات مدعومة بالذكاء الاصطناعي تنهي الاختناقات اليدوية.",
        },
      ],
    },
    whyChoose: {
      eyebrow: "لماذا تختار Scarab Tec؟",
      title: "مصمّمون لنكون شريكك طويل الأمد",
      items: [
        {
          title: "منهجية مدفوعة بالأعمال",
          description:
            "نفهم نموذج عملك وتحدياته بعمق قبل تصميم أي سطر برمجي.",
        },
        {
          title: "حلول مخصصة",
          description:
            "كل منصة تُهندس حول متطلباتك التشغيلية الفعلية دون قوالب جامدة.",
        },
        {
          title: "بنية قابلة للتوسع",
          description:
            "أنظمة معيارية نظيفة تنمو بسلاسة مع توسع أعمالك وزيادة المستخدمين.",
        },
        {
          title: "تقنيات حديثة",
          description:
            "نعتمد أطر عمل وأدوات سحابية موثوقة وحديثة لضمان السرعة وسهولة الصيانة.",
        },
        {
          title: "الأمان والاعتمادية",
          description:
            "ممارسات تطوير آمنة وتحقق صارم وصلاحيات دقيقة وبنية نشر مستقرة كمعيار أساسي.",
        },
        {
          title: "شراكة طويلة الأمد",
          description:
            "من التحليل الأولي حتى التطوير المستمر بعد الإطلاق، نرافقك في رحلتك الرقمية.",
        },
      ],
    },
    process: {
      eyebrow: "منهجية التطوير",
      title: "من الفكرة إلى الإنتاج في ست خطوات منضبطة",
      steps: [
        {
          index: "01",
          title: "الاكتشاف والتحليل",
          description:
            "فهم أهداف عملك وسير العمليات واحتياجات المستخدمين والمتطلبات التقنية.",
        },
        {
          index: "02",
          title: "التخطيط والاستراتيجية",
          description:
            "تحديد البنية المعمارية وقواعد البيانات والتقنيات والمراحل ونطاق المشروع.",
        },
        {
          index: "03",
          title: "تصميم UI/UX",
          description:
            "ابتكار تجارب استخدام بديهية وجذابة وسهلة عبر الويب والموبايل.",
        },
        {
          index: "04",
          title: "التطوير البرمجي",
          description:
            "بناء خوادم وواجهات وتطبيقات وتكاملات آمنة وقابلة للتوسع.",
        },
        {
          index: "05",
          title: "الاختبار وضمان الجودة",
          description:
            "التحقق من الأداء والأمان والاستجابة والاعتمادية في سيناريوهات حقيقية.",
        },
        {
          index: "06",
          title: "الإطلاق والدعم",
          description:
            "نشر سلس للإنتاج مع مراقبة الأداء وتدريب الفريق ودعم هندسي مستمر.",
        },
      ],
    },
    techStack: {
      eyebrow: "التقنيات التي نعمل بها",
      title: "منظومة تقنية حديثة وموثوقة",
      allLabel: "الكل",
      note: "مجموعة مختارة من التقنيات المستخدمة فعلياً في مشاريعنا الإنتاجية.",
      categories: [
        {
          id: "backend",
          label: "الأنظمة الخلفية",
          items: ["PHP", "Laravel", "Node.js", "Python"],
        },
        {
          id: "frontend",
          label: "الواجهات الأمامية",
          items: ["React", "Next.js", "TypeScript", "JavaScript"],
        },
        {
          id: "mobile",
          label: "تطبيقات الموبايل",
          items: ["React Native", "Flutter"],
        },
        {
          id: "databases",
          label: "قواعد البيانات",
          items: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
        },
        {
          id: "cloud",
          label: "السحابة و DevOps",
          items: ["AWS", "Docker", "GitHub", "Vercel"],
        },
        {
          id: "ai",
          label: "الذكاء الاصطناعي والأتمتة",
          items: ["Python", "AI APIs", "Voice AI", "Machine Learning"],
        },
      ],
    },
    industries: {
      eyebrow: "القطاعات التي نخدمها",
      title: "حلول تدعم مختلف قطاعات الأعمال",
      subtitle:
        "تتكيّف قدراتنا الهندسية مع الاحتياجات التشغيلية لكل قطاع.",
      items: [
        "الرعاية الصحية",
        "التجارة الإلكترونية والتجزئة",
        "التعليم",
        "اللوجستيات والنقل",
        "العقارات",
        "التصنيع",
        "الخدمات المهنية",
        "الشركات الناشئة والمتوسطة",
      ],
    },
    commitment: {
      eyebrow: "التزامنا",
      titleStart: "تقنية بهدف.",
      titleAccent: "حلول بأثر.",
      p1: "في Scarab Tec، نؤمن أن التقنية يجب أن تتجاوز مجرد حل المشكلات البرمجية؛ بل يجب أن تصنع الفرص وترفع أداء الأعمال وتحقق قيمة ملموسة.",
      p2: "نركز على بناء حلول تجعل الشركات أكثر كفاءة وترابطاً واستعداداً للمستقبل.",
    },
    finalCta: {
      eyebrow: "لنبني شيئاً عظيماً",
      titleStart: "مستعد لتحويل",
      titleAccent: "أعمالك؟",
      description:
        "سواء كنت تبحث عن تطوير برمجيات مخصصة أو تنفيذ نظام ERP أو CRM أو إطلاق منصة SaaS القادمة، فإن Scarab Tec مستعدة لتحويل رؤيتك إلى واقع.",
      primaryCta: "ابدأ مشروعك",
      secondaryCta: "تحدث مع فريقنا",
    },
  },
};
