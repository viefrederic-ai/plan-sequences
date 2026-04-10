# plan-sequences.com

Base de données cinéphile dédiée aux plans-séquences du cinéma mondial.

## Stack technique

- **Framework** : Next.js 14 (App Router, mode standalone)
- **Base de données** : MySQL via Prisma ORM
- **Authentification** : NextAuth.js v5 (JWT, credentials)
- **Éditeur** : TipTap (rich text)
- **Style** : Tailwind CSS
- **SEO** : generateMetadata, JSON-LD, next-sitemap

## Installation locale

```bash
# 1. Installer les dépendances
npm install

# 2. Copier et configurer les variables d'environnement
cp .env.local.example .env.local
# Éditer .env.local avec vos identifiants MySQL

# 3. Générer le client Prisma et pousser le schéma
npx prisma generate
npx prisma db push

# 4. Créer le premier compte administrateur
npx tsx scripts/create-admin.ts admin@example.com MotDePasse123

# 5. Lancer le serveur de développement
npm run dev
```

Le site est accessible sur `http://localhost:3000` et l'admin sur `http://localhost:3000/admin`.

## Déploiement sur Hostinger (Node.js)

1. **Base de données** : créer une base MySQL depuis le panel Hostinger, noter les identifiants.

2. **Variables d'environnement** sur Hostinger :
   ```
   DATABASE_URL=mysql://user:pass@localhost:3306/nom_base
   NEXTAUTH_SECRET=votre-secret-aleatoire
   NEXTAUTH_URL=https://plan-sequences.com
   NEXT_PUBLIC_SITE_URL=https://plan-sequences.com
   ```

3. **Build** :
   ```bash
   npm install
   npx prisma generate
   npx prisma db push
   npm run build
   ```

4. **Démarrage** (mode standalone) :
   ```bash
   node .next/standalone/server.js
   ```
   Hostinger démarre automatiquement l'app Node.js sur le port configuré.

5. **Créer le compte admin en production** :
   ```bash
   npx tsx scripts/create-admin.ts votre@email.com VotreMotDePasse
   ```

## Utilisation de l'admin

- **`/admin`** : Dashboard avec compteurs et derniers ajouts
- **`/admin/films`** : CRUD des plans-séquences (titre, réalisateur, année, pays, durée, vidéo YouTube, description courte/longue)
- **`/admin/articles`** : CRUD des articles éditoriaux avec éditeur TipTap
- **`/admin/blog`** : CRUD des posts de blog avec éditeur TipTap
- **`/admin/tags`** : Gestion des tags (création, suppression)

### Ajouter un film

1. Aller sur `/admin/films` → **+ Nouveau film**
2. Remplir le formulaire (titre, réalisateur, année, pays, durée en secondes, descriptions, ID YouTube)
3. Uploader une image OG si nécessaire
4. Enregistrer → le film apparaît immédiatement sur le site public

### Ajouter un article ou post de blog

1. Aller sur `/admin/articles` ou `/admin/blog` → **+ Nouveau**
2. Rédiger avec l'éditeur TipTap (headings, bold, italic, listes, liens, images, citations)
3. Cocher « Publier » pour rendre visible sur le site public
4. Enregistrer

## Sitemap & SEO

Le sitemap est généré automatiquement après chaque `npm run build` via `next-sitemap`.
Les routes `/admin/*` sont exclues du `robots.txt`.
