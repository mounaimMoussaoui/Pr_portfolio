// src/data/projects.js

export const projectCategories = {
  collaboration: "collaboration",
  fullstack: "fullstack",
  frontend: "frontend",
  training: "training",
};

export const projects = [
  {
    id: "it-platform",
    category: "collaboration",
    priority: 1,
    status: {
      en: "Collaboration project",
      fr: "Projet collaboratif",
      ar: "مشروع تعاوني",
      de: "Zusammenarbeitsprojekt",
    },
    title: {
      en: "IT Platform",
      fr: "Plateforme IT",
      ar: "منصة IT",
      de: "IT-Plattform",
    },
    shortDescription: {
      en: "A collaborative full-stack IT platform built with Next.js, TypeScript, Express.js, MongoDB, and Better Auth.",
      fr: "Une plateforme IT full-stack collaborative développée avec Next.js, TypeScript, Express.js, MongoDB et Better Auth.",
      ar: "منصة IT تعاونية Full-Stack مبنية باستعمال Next.js و TypeScript و Express.js و MongoDB و Better Auth.",
      de: "Eine kollaborative Full-Stack-IT-Plattform mit Next.js, TypeScript, Express.js, MongoDB und Better Auth.",
    },
    role: {
      en: "Collaborated on UI/UX improvements, frontend structure, authentication flow understanding, and full-stack architecture discussions.",
      fr: "Collaboration sur l’amélioration UI/UX, la structure frontend, la compréhension du flux d’authentification et l’architecture full-stack.",
      ar: "شاركت في تحسين الواجهة وتجربة المستخدم، تنظيم الواجهة، فهم المصادقة، ومناقشة بنية Full-Stack.",
      de: "Mitarbeit an UI/UX-Verbesserungen, Frontend-Struktur, Authentifizierungsflow und Full-Stack-Architektur.",
    },
    stack: ["Next.js", "TypeScript", "Express.js", "MongoDB", "Better Auth", "TailwindCSS"],
    links: {
      demo: "",
      github: "",
    },
  },

  {
    id: "firebase-ecommerce",
    category: "fullstack",
    priority: 2,
    status: {
      en: "Practical project",
      fr: "Projet pratique",
      ar: "مشروع تطبيقي",
      de: "Praxisprojekt",
    },
    title: {
      en: "Firebase E-commerce",
      fr: "E-commerce Firebase",
      ar: "متجر Firebase",
      de: "Firebase E-Commerce",
    },
    shortDescription: {
      en: "A small e-commerce project built to practice product listing, authentication concepts, Firebase integration, and frontend organization.",
      fr: "Un petit projet e-commerce réalisé pour pratiquer l’affichage des produits, l’authentification, l’intégration Firebase et l’organisation frontend.",
      ar: "مشروع متجر صغير للتدرب على عرض المنتجات، مفاهيم المصادقة، ربط Firebase، وتنظيم الواجهة.",
      de: "Ein kleines E-Commerce-Projekt zum Üben von Produktlisten, Authentifizierung, Firebase-Integration und Frontend-Struktur.",
    },
    role: {
      en: "Built the frontend, connected Firebase services, and practiced basic e-commerce logic.",
      fr: "Développement du frontend, intégration des services Firebase et pratique de la logique e-commerce.",
      ar: "قمت ببناء الواجهة، ربط خدمات Firebase، والتدرب على منطق المتاجر الإلكترونية.",
      de: "Frontend gebaut, Firebase-Dienste integriert und grundlegende E-Commerce-Logik geübt.",
    },
    stack: ["React", "Firebase", "JavaScript", "CSS"],
    links: {
      demo: "",
      github: "",
    },
  },

  {
    id: "dashboard-template",
    category: "frontend",
    priority: 3,
    status: {
      en: "UI training",
      fr: "Entraînement UI",
      ar: "تدريب واجهات",
      de: "UI-Übung",
    },
    title: {
      en: "Dashboard UI Template",
      fr: "Template Dashboard UI",
      ar: "قالب لوحة تحكم",
      de: "Dashboard UI Template",
    },
    shortDescription: {
      en: "A dashboard interface created with HTML and CSS during my self-learning period to practice layout, cards, tables, sidebar navigation, and responsive design.",
      fr: "Une interface dashboard créée avec HTML et CSS pendant mon autoformation pour pratiquer les layouts, cartes, tableaux, sidebar et responsive design.",
      ar: "واجهة لوحة تحكم تم إنشاؤها بـ HTML و CSS أثناء التعلم الذاتي للتدرب على التخطيط، البطاقات، الجداول، القائمة الجانبية، والتجاوب.",
      de: "Eine Dashboard-Oberfläche mit HTML und CSS aus meiner Selbstlernphase, um Layouts, Karten, Tabellen, Sidebar und Responsive Design zu üben.",
    },
    role: {
      en: "Designed and coded the UI manually to improve my HTML, CSS, spacing, and visual hierarchy skills.",
      fr: "Conception et développement manuel de l’interface pour améliorer HTML, CSS, l’espacement et la hiérarchie visuelle.",
      ar: "صممت وطورت الواجهة يدوياً لتحسين HTML و CSS والمسافات والتنظيم البصري.",
      de: "UI manuell gestaltet und umgesetzt, um HTML, CSS, Abstände und visuelle Hierarchie zu verbessern.",
    },
    stack: ["HTML", "CSS", "Responsive Design"],
    links: {
      demo: "",
      github: "",
    },
  },

  {
    id: "landing-pages",
    category: "training",
    priority: 4,
    status: {
      en: "Early practice",
      fr: "Pratique débutante",
      ar: "تطبيقات تدريبية مبكرة",
      de: "Frühe Übung",
    },
    title: {
      en: "Landing Pages Collection",
      fr: "Collection de Landing Pages",
      ar: "مجموعة صفحات هبوط",
      de: "Landing-Page-Sammlung",
    },
    shortDescription: {
      en: "A collection of frontend templates created during my learning journey to practice structure, responsive design, and UI consistency.",
      fr: "Une collection de templates frontend réalisés pendant mon parcours d’apprentissage pour pratiquer la structure, le responsive design et la cohérence UI.",
      ar: "مجموعة قوالب Frontend أنشأتها خلال رحلة التعلم للتدرب على البنية، التصميم المتجاوب، وتناسق الواجهة.",
      de: "Eine Sammlung von Frontend-Templates aus meinem Lernweg, um Struktur, Responsive Design und UI-Konsistenz zu üben.",
    },
    role: {
      en: "Created UI templates to improve frontend fundamentals before moving deeper into React and full-stack development.",
      fr: "Création de templates UI pour renforcer les bases frontend avant d’approfondir React et le full-stack.",
      ar: "أنشأت قوالب UI لتقوية أساسيات Frontend قبل التعمق في React و Full-Stack.",
      de: "UI-Templates erstellt, um Frontend-Grundlagen vor React und Full-Stack zu verbessern.",
    },
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap", "TailwindCSS"],
    links: {
      demo: "",
      github: "",
    },
  },
];