// Tout le contenu de la vitrine est ici : modifie ce fichier, pas les composants.
// Les valeurs entre crochets [ ... ] sont à compléter avant la mise en ligne.

export const profile = {
  name: "Thomas Vandecasteele",
  shortName: "thomas",
  role: "Développeur web full-stack",
  location: "Grenoble & télétravail",
  availability: "Disponible · CDI, CDD ou mission freelance · Grenoble & télétravail",
  email: "vandecasteele.thomas667@gmail.com",
  intro:
    "Je suis Thomas, développeur full-stack React, Next.js et .NET. Je conçois et livre des sites et des applications SaaS, du cahier des charges au déploiement, avec l'IA dans mon flux de travail.",
  cvUrl: "/cv-thomas-vandecasteele.pdf", // dépose le PDF dans /public sous ce nom
  repoUrl: "https://github.com/VANDECASTEELE-Thomas/portfolio",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/thomas-vandecasteele-a8024b285/" },
    { label: "GitHub", href: "https://github.com/VANDECASTEELE-Thomas" },
    { label: "Malt", href: "https://www.malt.fr/profile/thomasvandecasteele1" },
  ],
};

export const stack = [
  "React",
  "Next.js",
  "Vue.js",
  "C# / .NET",
  "Node.js",
  "Docker",
  "GitHub Actions",
  "Figma",
  "Claude Code",
];

export type Project = {
  name: string;
  kind: string;
  description: string;
  stack: string;
  image?: string; // ex. "/projets/th2.jpg", fichier placé dans /public/projets
  href?: string; // site en ligne ou étude de cas
};

export const projects: Project[] = [
  {
    name: "Groupe TH2",
    image: "/projets/th2.jpg",
    kind: "Freelance · 2026",
    description:
      "Refonte de sites vitrines et d'applications SaaS, avec un développement assisté par IA.",
    stack: "Next.js · GitHub Actions · Claude Code",
  },
  {
    name: "Mhikes",
    image: "/projets/mhikes.jpg",
    kind: "Freelance · 2026",
    description: "Plateforme de création d'itinéraires GPS pour la randonnée.",
    stack: "React · Docker · Jira",
  },
  {
    name: "Solti",
    image: "/projets/solti.jpg",
    kind: "Alternance · 2024 – 2025",
    description:
      "Applications SaaS de gestion de stock, du cahier des charges au déploiement.",
    stack: ".NET · Vue.js · Express",
  },
];

export const regieModules = [
  { number: "01", title: "Stock", description: "Matériel, disponibilités, sorties" },
  { number: "02", title: "Équipes", description: "Techniciens, compétences, planning" },
  { number: "03", title: "Carte", description: "Lieux, itinéraires, distances" },
];

export const timeline = [
  { when: "2026 →", role: "Développeur web indépendant", where: "Groupe TH2, Mhikes" },
  { when: "2025", role: "Formation complémentaire", where: "AJC Formation" },
  {
    when: "2024 – 2025",
    role: "Développeur C# et Vue.js (alternance)",
    where: "Solti · Campus Numérique in the Alps",
  },
  {
    when: "2018 – 2023",
    role: "Technicien lumière et vidéo, chef de projet",
    where: "4Live · Bourgoin-Jallieu",
  },
];
