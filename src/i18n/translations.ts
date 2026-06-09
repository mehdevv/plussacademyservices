export type Lang = "FR" | "AR";

export type Offer = {
  tier: string;
  title: string;
  desc: string;
  features: string[];
  pricing: { highlight?: string; line: string }[];
  upsell?: string;
  cta: string;
  highlighted?: boolean;
  flagship?: boolean;
};

export type Content = {
  nav: {
    services: string;
    offers: string;
    contact: string;
    freeConsultation: string;
    toggleMenu: string;
  };
  hero: {
    line1: string;
    highlight: string;
    line2: string;
    subtitle: string;
    ctaOffers: string;
    ctaContact: string;
  };
  platform: {
    label: string;
    titleBefore: string;
    titleHighlight: string;
    description: string;
    alts: {
      dashboard: string;
      performance: string;
      admin: string;
    };
  };
  offers: {
    title: string;
    subtitle: string;
    popular: string;
    flagship: string;
    items: Offer[];
  };
  comparison: {
    title: string;
    feature: string;
    offer1: string;
    offer2: string;
    offer3: string;
    included: string;
    option: string;
    partial: string;
    paid: string;
    rows: [string, string, string, string][];
  };
  ai: {
    badge: string;
    title: string;
    you: string;
    ai: string;
    exchanges: { q: string; a: string }[];
  };
  maintenance: {
    title: string;
    subtitle: string;
    items: { tier: string; sub: string; features: string[] }[];
  };
  process: {
    title: string;
    steps: { n: string; title: string; desc: string }[];
  };
  projects: {
    title: string;
    viewProject: string;
    items: { name: string; tag: string; desc: string }[];
  };
  cta: {
    badge: string;
    title: string;
    subtitle: string;
    button: string;
    location: string;
  };
  footer: {
    copyright: string;
    services: string;
    offers: string;
    contact: string;
    legal: string;
  };
};

const frOffers: Offer[] = [
  {
    tier: "OFFRE 1",
    title: "Site Web Prêt pour l'IA",
    desc: "Présence en ligne professionnelle — sans frais initiaux.",
    features: [
      "Site multi-pages (Accueil, Formations, Contact)",
      "Compatible mobile & tous navigateurs",
      "Google Maps optimisé",
      "Connexion réseaux sociaux",
      "Formulaire de contact",
      "Hébergement + domaine inclus 1 an",
      "Structure IA-ready (voix, Google SGE)",
    ],
    pricing: [
      { highlight: "GRATUIT", line: "Mise en ligne initiale" },
      { highlight: "15 000 DZD", line: "Développements additionnels" },
    ],
    upsell: "+9 000 DZD — Pack Visibilité SEO",
    cta: "Démarrer",
  },
  {
    tier: "OFFRE 2",
    title: "Système d'Automatisation & Gestion",
    desc: "Réservations, présences QR, fidélité, emailing — tout automatisé.",
    features: [
      "Réservation & inscription en ligne",
      "Gestion des cours & groupes",
      "Présence par QR code",
      "Comptes élèves individuels",
      "Système de fidélité",
      "Emailing intégré (3 000 emails/mois)",
    ],
    pricing: [
      { highlight: "40 000 – 80 000 DZD", line: "Système complet" },
      { highlight: "+3 000 DZD / mois", line: "Module emailing" },
    ],
    cta: "Obtenir un devis",
    highlighted: true,
  },
  {
    tier: "OFFRE 3",
    title: "CRM SaaS pour Académies",
    desc: "L'écosystème complet pour piloter votre école — avec IA intégrée.",
    features: [
      "Gestion élèves & dossiers",
      "Finances & facturation",
      "RH & planning enseignants",
      "Communication & emailing",
      "IA Admin en langage naturel",
      "KPIs & Reporting en temps réel",
      "Développement sur mesure",
    ],
    pricing: [
      { highlight: "2 900 DZD / mois", line: "Starter — < 100 élèves" },
      { highlight: "5 500 DZD / mois", line: "Growth — 100–300 élèves" },
      { highlight: "Sur devis", line: "Pro — 300+ élèves" },
    ],
    cta: "Voir le CRM",
    flagship: true,
  },
];

const arOffers: Offer[] = [
  {
    tier: "العرض 1",
    title: "موقع ويب جاهز للذكاء الاصطناعي",
    desc: "حضور احترافي على الإنترنت — بدون رسوم أولية.",
    features: [
      "موقع متعدد الصفحات (الرئيسية، التكوينات، الاتصال)",
      "متوافق مع الجوال وجميع المتصفحات",
      "Google Maps محسّن",
      "ربط شبكات التواصل الاجتماعي",
      "نموذج اتصال",
      "استضافة + نطاق مجاني لمدة سنة",
      "بنية جاهزة للذكاء الاصطناعي (صوت، Google SGE)",
    ],
    pricing: [
      { highlight: "مجاني", line: "الإطلاق الأولي" },
      { highlight: "15 000 دج", line: "تطويرات إضافية" },
    ],
    upsell: "+9 000 دج — حزمة ظهور SEO",
    cta: "ابدأ الآن",
  },
  {
    tier: "العرض 2",
    title: "نظام الأتمتة والإدارة",
    desc: "حجوزات، حضور QR، ولاء، بريد إلكتروني — كل شيء مؤتمت.",
    features: [
      "حجز وتسجيل عبر الإنترنت",
      "إدارة الدروس والمجموعات",
      "حضور عبر رمز QR",
      "حسابات فردية للتلاميذ",
      "نظام ولاء",
      "بريد إلكتروني مدمج (3 000 رسالة/شهر)",
    ],
    pricing: [
      { highlight: "40 000 – 80 000 دج", line: "النظام الكامل" },
      { highlight: "+3 000 دج / شهر", line: "وحدة البريد الإلكتروني" },
    ],
    cta: "احصل على عرض",
    highlighted: true,
  },
  {
    tier: "العرض 3",
    title: "CRM SaaS للأكاديميات",
    desc: "المنظومة الكاملة لإدارة مدرستك — مع ذكاء اصطناعي مدمج.",
    features: [
      "إدارة التلاميذ والملفات",
      "المالية والفوترة",
      "الموارد البشرية وجدولة الأساتذة",
      "التواصل والبريد الإلكتروني",
      "ذكاء اصطناعي للإدارة بلغة طبيعية",
      "مؤشرات الأداء والتقارير في الوقت الفعلي",
      "تطوير حسب الطلب",
    ],
    pricing: [
      { highlight: "2 900 دج / شهر", line: "Starter — أقل من 100 تلميذ" },
      { highlight: "5 500 دج / شهر", line: "Growth — 100–300 تلميذ" },
      { highlight: "حسب العرض", line: "Pro — أكثر من 300 تلميذ" },
    ],
    cta: "اكتشف الـ CRM",
    flagship: true,
  },
];

export const translations: Record<Lang, Content> = {
  FR: {
    nav: {
      services: "Services",
      offers: "Offres",
      contact: "Contact",
      freeConsultation: "Consultation gratuite",
      toggleMenu: "Ouvrir le menu",
    },
    hero: {
      line1: "Solutions numériques",
      highlight: "académies",
      line2: "d'Alger.",
      subtitle: "Site web · Automatisation · CRM IA",
      ctaOffers: "Voir nos offres",
      ctaContact: "Consultation gratuite",
    },
    platform: {
      label: "Plateforme",
      titleBefore: "Une plateforme pensée pour les",
      titleHighlight: "académies",
      description:
        "Fiabilité, performance et outils de gestion — tout ce qu'il faut pour faire grandir votre établissement.",
      alts: {
        dashboard: "Des données qui font grandir votre académie — tableaux de bord et analyses",
        performance: "Performance et scalabilité sans compromis",
        admin: "Outils d'administration avancés pour gérer votre académie",
      },
    },
    offers: {
      title: "Nos Offres",
      subtitle:
        "Trois niveaux de solutions conçus pour les établissements d'enseignement privés à Alger.",
      popular: "Populaire",
      flagship: "Flagship",
      items: frOffers,
    },
    comparison: {
      title: "Tout comparer en un coup d'œil",
      feature: "Fonctionnalité",
      offer1: "Offre 1",
      offer2: "Offre 2",
      offer3: "Offre 3",
      included: "Inclus",
      option: "Option",
      partial: "Partiel",
      paid: "Payant",
      rows: [
        ["Site web professionnel", "✓", "✓", "✓"],
        ["Google Maps / Réseaux sociaux", "✓", "✓", "✓"],
        ["SEO + Analytics", "Option", "Inclus", "Inclus"],
        ["Réservations en ligne", "—", "✓", "✓"],
        ["QR code présences", "—", "✓", "✓"],
        ["Comptes élèves & fidélité", "—", "✓", "✓"],
        ["Emailing élèves", "—", "Option", "✓"],
        ["Gestion financière", "—", "—", "✓"],
        ["IA pour administrateur", "—", "—", "✓"],
        ["KPIs & Reporting", "—", "Partiel", "✓"],
        ["Développement sur mesure", "Payant", "Payant", "✓"],
      ],
    },
    ai: {
      badge: "IA — Offre 3",
      title: "Interrogez votre académie en langage naturel.",
      you: "Vous",
      ai: "IA",
      exchanges: [
        {
          q: "Combien d'élèves sont inscrits en anglais ce mois-ci ?",
          a: "47 élèves actifs. +12% vs mois dernier.",
        },
        {
          q: "Quel est mon revenu net du trimestre ?",
          a: "348 000 DZD net après remises.",
        },
        {
          q: "Quels élèves ont plus de 3 absences ?",
          a: "6 élèves identifiés. Voir la liste →",
        },
      ],
    },
    maintenance: {
      title: "Maintenance & Support",
      subtitle:
        "Chaque livraison inclut une proposition de maintenance pour assurer la continuité de votre solution.",
      items: [
        {
          tier: "Basique",
          sub: "Hébergement & Survie du site",
          features: ["SSL & domaine", "Sauvegardes", "Monitoring", "Rapport mensuel"],
        },
        {
          tier: "Standard",
          sub: "Modifications & mises à jour",
          features: ["Tout Basique", "2h modifs/mois", "Formulaires", "Support 48h"],
        },
        {
          tier: "Premium",
          sub: "SEO & Croissance",
          features: ["Tout Standard", "Suivi SEO mensuel", "Analytics report", "Support 24h"],
        },
      ],
    },
    process: {
      title: "Comment ça marche",
      steps: [
        {
          n: "01",
          title: "Consultation gratuite",
          desc: "30 min pour évaluer vos besoins — sans engagement.",
        },
        {
          n: "02",
          title: "Offre adaptée",
          desc: "Nous choisissons ensemble la solution qui correspond à votre stade.",
        },
        {
          n: "03",
          title: "Lancement rapide",
          desc: "Mise en ligne en 7 à 14 jours ouvrables.",
        },
        {
          n: "04",
          title: "Évolution garantie",
          desc: "Passez d'une offre à l'autre quand votre école grandit.",
        },
      ],
    },
    projects: {
      title: "Projets récents",
      viewProject: "Voir le projet",
      items: [
        { name: "VisaCenter", tag: "Landing", desc: "Landing page pour services de visa." },
        { name: "Scale CRM", tag: "CRM", desc: "CRM avec dashboards de ventes." },
        { name: "Petro West", tag: "Corporate", desc: "Site corporate dans le secteur énergétique." },
      ],
    },
    cta: {
      badge: "Consultation gratuite",
      title: "Consultation gratuite — sans engagement.",
      subtitle:
        "Que vous ayez besoin d'un site, d'un système automatisé ou d'un CRM complet, je suis là pour concrétiser votre vision.",
      button: "Réserver ma consultation",
      location: "Alger, Algérie",
    },
    footer: {
      copyright: "© 2025 @pluss.dev. Tous droits réservés.",
      services: "Services",
      offers: "Offres",
      contact: "Contact",
      legal: "Mentions légales",
    },
  },
  AR: {
    nav: {
      services: "الخدمات",
      offers: "العروض",
      contact: "اتصل بنا",
      freeConsultation: "استشارة مجانية",
      toggleMenu: "فتح القائمة",
    },
    hero: {
      line1: "حلول رقمية",
      highlight: "الأكاديميات",
      line2: "في الجزائر.",
      subtitle: "موقع ويب · أتمتة · CRM ذكي",
      ctaOffers: "اكتشف عروضنا",
      ctaContact: "استشارة مجانية",
    },
    platform: {
      label: "المنصة",
      titleBefore: "منصة مصممة",
      titleHighlight: "للأكاديميات",
      description:
        "موثوقية، أداء وأدوات إدارة — كل ما تحتاجه لتنمية مؤسستك التعليمية.",
      alts: {
        dashboard: "بيانات تنمّي أكاديميتك — لوحات تحكم وتحليلات",
        performance: "أداء وقابلية توسع بلا مساومة",
        admin: "أدوات إدارة متقدمة لإدارة أكاديميتك",
      },
    },
    offers: {
      title: "عروضنا",
      subtitle: "ثلاث مستويات من الحلول المصممة لمؤسسات التعليم الخاص في الجزائر.",
      popular: "الأكثر طلباً",
      flagship: "الرائد",
      items: arOffers,
    },
    comparison: {
      title: "قارن كل شيء بنظرة واحدة",
      feature: "الميزة",
      offer1: "العرض 1",
      offer2: "العرض 2",
      offer3: "العرض 3",
      included: "مشمول",
      option: "اختياري",
      partial: "جزئي",
      paid: "مدفوع",
      rows: [
        ["موقع ويب احترافي", "✓", "✓", "✓"],
        ["Google Maps / شبكات التواصل", "✓", "✓", "✓"],
        ["SEO + Analytics", "اختياري", "مشمول", "مشمول"],
        ["حجوزات عبر الإنترنت", "—", "✓", "✓"],
        ["حضور QR code", "—", "✓", "✓"],
        ["حسابات التلاميذ والولاء", "—", "✓", "✓"],
        ["بريد التلاميذ", "—", "اختياري", "✓"],
        ["إدارة مالية", "—", "—", "✓"],
        ["ذكاء اصطناعي للإدارة", "—", "—", "✓"],
        ["KPIs والتقارير", "—", "جزئي", "✓"],
        ["تطوير حسب الطلب", "مدفوع", "مدفوع", "✓"],
      ],
    },
    ai: {
      badge: "ذكاء اصطناعي — العرض 3",
      title: "اسأل أكاديميتك بلغة طبيعية.",
      you: "أنت",
      ai: "الذكاء الاصطناعي",
      exchanges: [
        {
          q: "كم تلميذاً مسجلاً في الإنجليزية هذا الشهر؟",
          a: "47 تلميذاً نشطاً. +12% مقارنة بالشهر الماضي.",
        },
        {
          q: "ما صافي إيراداتي للربع؟",
          a: "348 000 دج صافي بعد الخصومات.",
        },
        {
          q: "ما التلاميذ الذين لديهم أكثر من 3 غيابات؟",
          a: "6 تلاميذ محددون. عرض القائمة ←",
        },
      ],
    },
    maintenance: {
      title: "الصيانة والدعم",
      subtitle: "كل تسليم يتضمن عرض صيانة لضمان استمرارية حلّك.",
      items: [
        {
          tier: "أساسي",
          sub: "الاستضافة واستمرارية الموقع",
          features: ["SSL والنطاق", "نسخ احتياطي", "مراقبة", "تقرير شهري"],
        },
        {
          tier: "قياسي",
          sub: "تعديلات وتحديثات",
          features: ["كل الأساسي", "ساعتان تعديل/شهر", "نماذج", "دعم 48 س"],
        },
        {
          tier: "مميز",
          sub: "SEO والنمو",
          features: ["كل القياسي", "متابعة SEO شهرية", "تقرير Analytics", "دعم 24 س"],
        },
      ],
    },
    process: {
      title: "كيف يعمل",
      steps: [
        {
          n: "01",
          title: "استشارة مجانية",
          desc: "30 دقيقة لتقييم احتياجاتك — بدون التزام.",
        },
        {
          n: "02",
          title: "عرض مناسب",
          desc: "نختار معاً الحل المناسب لمرحلة مؤسستك.",
        },
        {
          n: "03",
          title: "إطلاق سريع",
          desc: "النشر خلال 7 إلى 14 يوم عمل.",
        },
        {
          n: "04",
          title: "تطور مضمون",
          desc: "انتقل من عرض لآخر مع نمو مدرستك.",
        },
      ],
    },
    projects: {
      title: "مشاريع حديثة",
      viewProject: "عرض المشروع",
      items: [
        { name: "VisaCenter", tag: "Landing", desc: "صفحة هبوط لخدمات التأشيرة." },
        { name: "Scale CRM", tag: "CRM", desc: "CRM مع لوحات مبيعات." },
        { name: "Petro West", tag: "Corporate", desc: "موقع مؤسسي في قطاع الطاقة." },
      ],
    },
    cta: {
      badge: "استشارة مجانية",
      title: "استشارة مجانية — بدون التزام.",
      subtitle:
        "سواء كنت تحتاج موقعاً، نظاماً مؤتمتاً أو CRM كاملاً، أنا هنا لتحقيق رؤيتك.",
      button: "احجز استشارتي",
      location: "الجزائر العاصمة، الجزائر",
    },
    footer: {
      copyright: "© 2025 @pluss.dev. جميع الحقوق محفوظة.",
      services: "الخدمات",
      offers: "العروض",
      contact: "اتصل بنا",
      legal: "إشعار قانوني",
    },
  },
};
