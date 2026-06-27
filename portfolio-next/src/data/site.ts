// ============================================================
//  All editable content lives here. Add a project = add an object.
// ============================================================

export const profile = {
  name: "Babacar Diop",
  initials: "BD",
  // rotating words in the hero
  roles: ["Développeur Full-Stack", "Backend & API", "Sécurité & Réseaux", "DevOps"],
  tagline:
    "Je conçois des back-ends robustes, des API propres et des interfaces soignées — du transfert d'argent au vote électronique.",
  location: "Dakar, Sénégal",
  available: true,
  email: "babacd345@gmail.com",
  phoneDisplay: "+221 77 869 56 11",
  whatsapp: "221778695611", // wa.me/<this>
  cv: "/CV_Babacar.pdf",
};

export const socials = {
  github: "https://github.com/Babacd",
  linkedin: "https://www.linkedin.com/in/babacd345/",
  twitter: "https://twitter.com/babacd345",
  instagram: "https://www.instagram.com/don8baba/",
};

// EmailJS (public credentials — safe client-side). Sent via REST, no extra package.
export const emailjs = {
  serviceId: "service_7bzeocp",
  templateId: "template_z3vad5i",
  publicKey: "YA4TSs8c6nwrjQ53HOuD8",
};

export const nav = [
  { label: "Accueil", href: "#accueil" },
  { label: "Profil", href: "#profil" },
  { label: "Compétences", href: "#competences" },
  { label: "Projets", href: "#projets" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  lead:
    "Technicien supérieur en génie logiciel et administration réseaux, je développe des applications web et mobiles de bout en bout, avec un goût marqué pour les architectures back-end fiables et la sécurité.",
  body:
    "Mes projets vont de l'API de transfert d'argent à la plateforme de vote électronique certifiée. J'aime quand le code est lisible, testé et déployable — et quand l'interface, elle, reste simple pour l'utilisateur.",
  facts: [
    { k: "Basé à", v: "Dakar, Sénégal" },
    { k: "Focus", v: "Full-Stack · API · Sécurité" },
    { k: "Dispo", v: "Projets & opportunités" },
  ],
};

export type SkillGroup = {
  title: string;
  icon: "code" | "server" | "database" | "cloud" | "shield" | "wrench";
  accent: "violet" | "teal" | "gold";
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    icon: "code",
    accent: "violet",
    items: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5 / CSS3"],
  },
  {
    title: "Backend",
    icon: "server",
    accent: "teal",
    items: ["Node.js", "NestJS", "Express", "Java / Spring Boot", "Laravel / PHP", "Python", "API REST"],
  },
  {
    title: "Bases de données",
    icon: "database",
    accent: "gold",
    items: ["MongoDB", "PostgreSQL", "MySQL", "SQLite", "Firebase"],
  },
  {
    title: "DevOps & Cloud",
    icon: "cloud",
    accent: "violet",
    items: ["Docker", "GitHub Actions", "CI/CD", "Nginx", "Linux", "AWS"],
  },
  {
    title: "Sécurité & Réseaux",
    icon: "shield",
    accent: "teal",
    items: ["OWASP Top 10", "Burp Suite", "Wireshark", "Kali Linux", "SSL/TLS", "Admin. réseaux"],
  },
  {
    title: "Outils",
    icon: "wrench",
    accent: "gold",
    items: ["Git", "VS Code", "Postman", "Swagger", "Figma"],
  },
];

export type Project = {
  title: string;
  blurb: string;
  tags: string[];
  category: "Full-Stack" | "Backend" | "Frontend" | "Mobile" | "Sécurité";
  year: string;
  accent: "violet" | "teal" | "gold";
  status: "Live" | "En cours" | "Privé";
  links: { label: string; href: string }[];
  context?: string;
};

export const projects: Project[] = [
  {
    title: "DEXCHANGE Transfer API",
    blurb:
      "API de gestion de transferts : authentification par API Key, règles métier, simulation de traitement, pagination cursor-based et logs d'audit complets.",
    tags: ["NestJS", "TypeScript", "MongoDB", "Swagger", "Docker"],
    category: "Backend",
    year: "2025",
    accent: "teal",
    status: "Live",
    links: [{ label: "Code", href: "https://github.com/Babacd/dexchange-transfer-api" }],
  },
  {
    title: "E-vote — Vote électronique",
    blurb:
      "Plateforme de vote électronique end-to-end : gestion des scrutins, votants et résultats. Front Angular, back Java Spring Boot.",
    tags: ["Angular", "Spring Boot", "Java", "API REST"],
    category: "Full-Stack",
    year: "2025",
    accent: "violet",
    status: "Live",
    context: "Projet de certification Développeur logiciel Java — Force N",
    links: [
      { label: "Frontend", href: "https://github.com/Babacd/projet_E_vote_Angular" },
      { label: "Backend", href: "https://github.com/Babacd/projet_E_vote_SprintBoot" },
    ],
  },
  {
    title: "Gestion de Pharmacie",
    blurb:
      "Application de gestion d'une pharmacie : stocks de médicaments, fournisseurs, livraisons, rôles & permissions et tableau de bord en temps réel.",
    tags: ["Laravel", "Livewire", "SQLite", "Bootstrap"],
    category: "Full-Stack",
    year: "2024",
    accent: "gold",
    status: "Live",
    links: [{ label: "Code", href: "https://github.com/Babacd/pharma-app" }],
  },
  // ---- Tes projets privés : remplace ces blocs avec tes infos ----
  {
    title: "Projet privé — à compléter",
    blurb:
      "Décris ici un de tes projets en cours (repo privé) : ce qu'il fait, le problème qu'il résout, et la stack utilisée.",
    tags: ["À définir"],
    category: "Full-Stack",
    year: "2026",
    accent: "violet",
    status: "Privé",
    links: [],
  },
];
