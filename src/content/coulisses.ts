// Contenu de la page /coulisses. Modifie ce fichier pour changer les textes.

export const architecture = [
  {
    layer: "navigateur",
    name: "Pages React",
    description: "Rendues côté serveur, la carte Leaflet se charge ensuite dans le navigateur.",
  },
  {
    layer: "serveur",
    name: "Next.js sur Vercel",
    description: "Server Components pour lire les données, Server Actions pour les modifier.",
  },
  {
    layer: "accès aux données",
    name: "Drizzle ORM",
    description: "Requêtes SQL typées, schéma décrit en TypeScript.",
  },
  {
    layer: "base de données",
    name: "PostgreSQL sur Neon",
    description: "Base serverless, interrogée en HTTP. Configuration décrite dans neon.ts.",
  },
];

export const choices = [
  {
    choice: "Next.js (App Router)",
    why: "Une seule application pour la vitrine et la démo, rendue côté serveur : rapide et bien référencée.",
  },
  {
    choice: "Server Actions",
    why: "Cocher « préparé » ou confirmer un technicien écrit en base sans écrire ni maintenir d'API à part.",
  },
  {
    choice: "Neon + driver HTTP",
    why: "Postgres serverless : pas de pool de connexions à gérer sur Vercel, et une offre gratuite suffisante pour une démo.",
  },
  {
    choice: "Drizzle ORM",
    why: "Léger, proche du SQL, et le schéma TypeScript donne des types justes jusqu'aux composants.",
  },
  {
    choice: "Leaflet + OpenStreetMap",
    why: "Une carte libre et gratuite, sans clé d'API ni carte bancaire.",
  },
  {
    choice: "Calculs en fonctions pures",
    why: "La disponibilité du matériel et les trajets ne dépendent pas de la base : ils se testent en quelques millisecondes.",
  },
  {
    choice: "Connexion à la base à la demande",
    why: "Le build et la CI tournent sans base de données ; la connexion ne s'ouvre qu'à la première requête.",
  },
];

export const pipeline = [
  { step: "git push sur main", detail: "ou ouverture d'une pull request" },
  { step: "GitHub Actions", detail: "installation, lint, tests automatisés, build" },
  { step: "Vercel", detail: "une URL de prévisualisation par pull request, mise en production depuis main" },
  { step: "Vercel Cron, chaque nuit", detail: "remise à zéro des données de la démo, dates recalculées au jour même" },
];

export const aiMethod = [
  {
    title: "Je cadre",
    text: "Je découpe le besoin, je choisis l'architecture et je décide de ce qui doit être testé.",
  },
  {
    title: "Claude Code accélère",
    text: "Il écrit le code répétitif, propose des tests et m'aide à explorer plusieurs solutions.",
  },
  {
    title: "Je relis et je réponds du résultat",
    text: "Chaque modification est relue, passe le lint, les tests et le build avant d'arriver en production.",
  },
];

export const nextSteps = [
  "Un vrai calcul d'itinéraire à la place de l'estimation actuelle",
  "La création et la modification d'événements depuis l'interface",
  "Des comptes utilisateurs, pour gérer plusieurs entreprises",
  "Des tests de bout en bout sur les parcours principaux",
];

/**
 * Scores Lighthouse du site en ligne (https://pagespeed.web.dev).
 * Laisse `null` tant qu'ils ne sont pas mesurés : la section ne s'affiche pas.
 */
export const lighthouse: { label: string; score: number }[] | null = null;
