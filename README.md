# plan-sequences.com

Base de données cinéphile dédiée aux plans-séquences du cinéma mondial.

---

## Guide de mise en ligne sur Hostinger (étape par étape)

### Étape 1 — Créer la base de données MySQL sur Hostinger

1. Connecte-toi à ton **hPanel Hostinger** (panel d'administration)
2. Va dans **Bases de données** > **MySQL**
3. Crée une nouvelle base :
   - Nom de la base : `plan_sequences` (ou ce que tu veux)
   - Nom d'utilisateur : choisis un nom (ex: `admin_ps`)
   - Mot de passe : génère un mot de passe fort et **note-le**
4. Une fois créée, note bien ces 3 infos : **nom de la base**, **utilisateur**, **mot de passe**

### Étape 2 — Créer l'application Node.js sur Hostinger

1. Dans hPanel, va dans **Avancé** > **Node.js** (ou "Application Node.js")
2. Clique sur **Créer une application**
3. Configure :
   - Version Node.js : **18** ou **20**
   - Répertoire de l'application : `/plan-sequences` (ou le dossier que tu veux)
   - URL : ton domaine `plan-sequences.com`
4. Valide la création

### Étape 3 — Envoyer le code sur Hostinger

1. Dans hPanel, va dans **Fichiers** > **Gestionnaire de fichiers**
2. Navigue vers le répertoire de ton application (celui choisi à l'étape 2)
3. Tu as 2 options :
   - **Option A** : Cloner depuis GitHub via le terminal SSH (plus rapide)
   - **Option B** : Uploader un zip du projet

**Option A (recommandée) — via SSH :**
1. Dans hPanel, va dans **Avancé** > **Terminal SSH** (ou connecte-toi en SSH)
2. Tape ces commandes une par une :
```bash
cd /home/ton-utilisateur/domains/plan-sequences.com/public_html
git clone https://github.com/viefrederic-ai/plan-sequences.git .
npm install
```

### Étape 4 — Configurer les variables d'environnement

1. Dans le répertoire du projet, crée un fichier `.env` avec ce contenu :
```
DATABASE_URL="mysql://UTILISATEUR:MOT_DE_PASSE@localhost:3306/NOM_DE_LA_BASE"
NEXTAUTH_SECRET="colle-ici-une-chaine-aleatoire-tres-longue"
NEXTAUTH_URL="https://plan-sequences.com"
NEXT_PUBLIC_SITE_URL="https://plan-sequences.com"
```

**Remplace :**
- `UTILISATEUR` → le nom d'utilisateur MySQL créé à l'étape 1
- `MOT_DE_PASSE` → le mot de passe MySQL
- `NOM_DE_LA_BASE` → le nom de la base de données

**Pour générer la chaîne secrète NEXTAUTH_SECRET :**
- Va sur https://generate-secret.vercel.app/32 et copie le résultat

### Étape 5 — Initialiser la base de données et construire le site

Dans le terminal SSH, tape ces commandes :
```bash
npx prisma generate
npx prisma db push
npm run build
```

### Étape 6 — Créer ton compte administrateur

Toujours dans le terminal SSH :
```bash
npx tsx scripts/create-admin.ts ton@email.com TonMotDePasse
```
Remplace `ton@email.com` et `TonMotDePasse` par ce que tu veux.

### Étape 7 — Démarrer le site

Dans la configuration Node.js de Hostinger :
- **Script de démarrage** : `node .next/standalone/server.js`
- **Port** : celui assigné par Hostinger (souvent 3000)

Clique sur **Redémarrer l'application**.

### Étape 8 — Vérifier

- Ouvre `https://plan-sequences.com` → tu devrais voir la page d'accueil
- Ouvre `https://plan-sequences.com/admin` → connecte-toi avec le compte créé à l'étape 6

---

## Utilisation de l'admin

- **`/admin`** : Tableau de bord avec compteurs
- **`/admin/films`** : Ajouter, modifier, supprimer des plans-séquences
- **`/admin/articles`** : Rédiger des articles avec l'éditeur de texte riche
- **`/admin/blog`** : Rédiger des posts de blog
- **`/admin/tags`** : Créer des tags pour organiser le contenu

### Pour ajouter un plan-séquence

1. Va sur `/admin/films` → clique **+ Nouveau film**
2. Remplis : titre, réalisateur, année, pays, durée en secondes
3. Colle l'**ID YouTube** de la vidéo (la partie après `v=` dans l'URL YouTube)
4. Écris une description courte et une description longue
5. Clique **Créer le film** → il apparaît immédiatement sur le site

### Pour écrire un article ou un post

1. Va sur `/admin/articles` ou `/admin/blog` → clique **+ Nouveau**
2. Écris avec l'éditeur (titres, gras, italique, listes, liens, images, citations)
3. Coche **Publier** pour le rendre visible
4. Clique **Créer**
