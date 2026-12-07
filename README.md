# Portfolio – Thomas Vandecasteele

Site portfolio en Next.js (App Router, TypeScript), en trois parties :

- **Vitrine** (`/`) : présentation, projets clients, parcours, contact. **Faite.**
- **Démo Régie** (`/regie`) : application SaaS de gestion pour prestataires techniques d'événements (Neon + Drizzle + Leaflet). **Faite (V1).**
- **Coulisses** (`/coulisses`) : architecture, CI/CD, qualité, méthode de travail avec l'IA. *Page provisoire, à construire.*

## Lancer le projet en local

Prérequis : Node.js 20.9 ou plus récent, et un compte gratuit sur https://neon.tech.

1. Installe les dépendances :
   ```bash
   npm install
   ```
2. Crée un projet sur Neon (région Europe, par exemple Frankfurt), puis copie sa chaîne de connexion (bouton **Connect**).
3. Copie `.env.example` en `.env.local` et colle la chaîne dans `DATABASE_URL`. Mets n'importe quelle longue chaîne aléatoire dans `CRON_SECRET`.
4. Crée les tables, puis charge les données de démo :
   ```bash
   npm run db:push
   npm run db:seed
   ```
5. Lance le site :
   ```bash
   npm run dev
   ```
   Puis ouvre http://localhost:3000 (vitrine) et http://localhost:3000/regie (démo).

La vitrine fonctionne sans base de données. Seules les pages `/regie` en ont besoin.

Autres commandes :

```bash
npm test        # lance les tests
npm run lint    # vérifie le code
npm run build   # build de production
```

## Modifier le contenu

Tout le texte de la vitrine est dans **`src/content/profile.ts`** : coordonnées, stack, projets, parcours, liens.
Tu n'as pas besoin de toucher aux composants pour changer le contenu.

Les couleurs et la mise en page sont dans **`src/app/globals.css`** (variables en haut du fichier, dont `--accent`).

## À compléter avant la mise en ligne

- [ ] Liens LinkedIn, GitHub et Malt dans `src/content/profile.ts` (actuellement `[URL ...]`).
- [ ] CV en PDF : le déposer dans `public/` sous le nom `cv-thomas-vandecasteele.pdf`.
- [ ] Captures des projets : les déposer dans `public/projets/` (ex. `th2.jpg`) et renseigner `image: "/projets/th2.jpg"` dans le projet correspondant. Ajouter `href` si le site est en ligne.
- [ ] Vérifier avec chaque client qu'il accepte d'apparaître sur le portfolio.

## Mettre en ligne sur Vercel

1. Crée un dépôt GitHub et pousse le projet :
   ```bash
   git init
   git add .
   git commit -m "Vitrine du portfolio"
   git branch -M main
   git remote add origin https://github.com/<ton-compte>/portfolio.git
   git push -u origin main
   ```
2. Sur https://vercel.com, connecte-toi avec GitHub, clique sur **Add New → Project** et importe le dépôt. Vercel détecte Next.js tout seul : clique sur **Deploy**.
3. Dans **Settings → Environment Variables**, ajoute `DATABASE_URL` et `CRON_SECRET` (les mêmes valeurs que dans `.env.local`), puis redéploie.
4. Chaque `git push` sur `main` redéploie le site automatiquement, et chaque pull request obtient une URL de prévisualisation.
5. Optionnel : ajoute ton nom de domaine dans **Settings → Domains**.

## La démo Régie

- **Données** : tables `venues`, `equipment`, `technicians`, `events`, `event_equipment` et `event_technicians` (voir `src/lib/regie/schema.ts`).
- **Disponibilité du matériel** : pour chaque ligne réservée, on retire du stock les quantités prises par les autres événements qui chevauchent la même période (`src/lib/regie/availability.ts`, fonctions pures et testables). Les données de démo contiennent volontairement un conflit : le festival et la conférence ont lieu le même jour et demandent ensemble 12 lyres pour 10 en stock.
- **Trajets** : distance à vol d'oiseau depuis le dépôt (formule de haversine), corrigée d'un coefficient routier, et durée estimée (`src/lib/regie/geo.ts`). Une vraie API d'itinéraire pourra remplacer cette estimation plus tard.
- **Actions** : cocher « préparé » sur une ligne de matériel et confirmer un technicien passent par des Server Actions (`src/lib/regie/actions.ts`).
- **Remise à zéro** : chaque nuit à 3 h (UTC), Vercel Cron appelle `/api/reset-demo` (voir `vercel.json`), qui recharge les données. Les dates sont recalculées par rapport au jour même : les événements restent toujours « à venir ». Pour le faire à la main en local : `npm run db:seed`.

## Intégration continue

Le workflow `.github/workflows/ci.yml` lance le lint et le build à chaque push et chaque pull request.
Il utilise `npm ci` : pense à **committer le fichier `package-lock.json`** créé par `npm install`.

## Structure

```
src/
  app/
    layout.tsx        polices, métadonnées SEO
    globals.css       styles et variables de couleur
    page.tsx          vitrine
    regie/            démo Régie : tableau de bord, fiche événement, matériel, équipes
    api/reset-demo/   remise à zéro nocturne de la démo
    coulisses/page.tsx coulisses (provisoire)
  components/         sections de la vitrine
  components/regie/   écrans et carte de Régie
  content/profile.ts  tout le contenu modifiable
  lib/regie/          schéma, requêtes, actions, calculs de disponibilité et de trajet
scripts/seed.ts       chargement des données de démo
```
