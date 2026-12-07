# Portfolio – Thomas Vandecasteele

Développeur full-stack **React, Next.js et .NET**. Ce dépôt contient mon portfolio. C'est aussi une application complète, conçue, testée et déployée de bout en bout.

[LinkedIn](https://www.linkedin.com/in/thomas-vandecasteele-a8024b285/) · [GitHub](https://github.com/VANDECASTEELE-Thomas) · [Malt](https://www.malt.fr/profile/thomasvandecasteele1)

## Ce que contient le site

| Page | Rôle |
| --- | --- |
| **Vitrine** (`/`) | Présentation, projets clients, parcours et contact. |
| **Démo Régie** (`/regie`) | Application SaaS de gestion pour les prestataires techniques d'événements : planning, matériel, équipes et trajets. |
| **Coulisses** (`/coulisses`) | Architecture, choix techniques, pipeline de déploiement et méthode de travail avec l'IA. |

## Stack technique

- **Front et serveur** : Next.js 16 (App Router), React 19, TypeScript
- **Données** : PostgreSQL serverless sur Neon, Drizzle ORM
- **Cartographie** : Leaflet et OpenStreetMap
- **Qualité** : ESLint, tests unitaires avec le runner natif de Node (`node:test`)
- **Livraison** : GitHub Actions (lint, tests, build), Vercel (préproduction par pull request, production depuis `main`), Vercel Cron

## La démo Régie

Régie répond à un problème concret des prestataires événementiels : savoir si le matériel et les techniciens sont vraiment disponibles quand plusieurs événements se chevauchent.

- **Disponibilité du matériel** : pour chaque ligne réservée, l'application déduit du stock les quantités engagées sur les événements qui chevauchent la même période. Les données de démonstration contiennent volontairement un conflit (12 lyres demandées le même jour pour 10 en stock) pour montrer la détection.
- **Trajets** : la distance depuis le dépôt est calculée avec la formule de haversine, corrigée d'un coefficient routier, et l'application en déduit une durée de trajet estimée. Les lieux sont affichés sur une carte.
- **Actions** : marquer le matériel comme préparé et confirmer un technicien passent par des Server Actions. Il n'y a pas d'API séparée à maintenir.
- **Remise à zéro quotidienne** : chaque nuit, une tâche planifiée recharge les données. Leurs dates sont recalculées à partir du jour même, donc la démo reste toujours à jour. Cette route est protégée par un secret.

## Choix d'architecture

- **Logique métier en fonctions pures** : les calculs de disponibilité et de trajet (`src/lib/regie/availability.ts`, `geo.ts`) ne dépendent pas de la base de données. Ils sont couverts par des tests unitaires qui s'exécutent en moins d'une seconde.
- **Connexion à la base à la demande** : le build et la CI tournent sans base de données. La connexion ne s'ouvre qu'à la première requête.
- **Driver HTTP Neon** : sur Vercel, il n'y a pas de pool de connexions à gérer.
- **Contenu séparé du code** : les textes de la vitrine et des coulisses sont regroupés dans `src/content/`, ce qui évite de modifier les composants pour mettre à jour le contenu.

## Intégration et déploiement continus

Chaque push et chaque pull request déclenchent le workflow `.github/workflows/ci.yml`, qui enchaîne trois étapes :

1. installation (`npm ci`) ;
2. lint et tests ;
3. build de production.

Vercel crée une URL de prévisualisation pour chaque pull request et met en production à chaque fusion sur `main`.

## Lancer le projet en local

Prérequis : Node.js 20.9 ou plus récent et une base PostgreSQL sur [Neon](https://neon.tech) (l'offre gratuite suffit).

```bash
npm install
cp .env.example .env.local   # renseigner DATABASE_URL et CRON_SECRET
npm run db:push              # crée les tables
npm run db:seed              # charge les données de démonstration
npm run dev                  # http://localhost:3000
```

La vitrine fonctionne sans base de données : seules les pages `/regie` en ont besoin.

| Commande | Rôle |
| --- | --- |
| `npm test` | Tests unitaires |
| `npm run lint` | Analyse statique |
| `npm run build` | Build de production |

## Structure

```
src/
  app/
    page.tsx            vitrine
    regie/              démo Régie : tableau de bord, fiche événement, matériel, équipes
    coulisses/          architecture, pipeline, méthode
    api/reset-demo/     remise à zéro planifiée de la démo
  components/           composants de la vitrine
  components/regie/     écrans et carte de Régie
  content/              contenu éditorial (profil, coulisses)
  lib/regie/            schéma, requêtes, actions, calculs métier et tests
scripts/seed.ts         chargement des données de démonstration
```
