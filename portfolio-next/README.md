# Portfolio — Babacar Diop

Portfolio personnel en **Next.js 14 (App Router) + TypeScript + Tailwind CSS**, avec un hero **Three.js** qui se transforme entre un ciel de jour et un ciel de nuit, des animations **Framer Motion**, et un mode **jour / nuit** complet.

## ✨ Stack

- **Next.js 14** (App Router, React Server Components)
- **TypeScript** + **Tailwind CSS** (design tokens via variables CSS)
- **Three.js** + `@react-three/fiber` — ciel animé (chargé en différé, désactivé si `prefers-reduced-motion`)
- **Framer Motion** — révélations au scroll & micro-interactions
- **next-themes** — bascule jour / nuit
- **lucide-react** — icônes
- Formulaire de contact via **EmailJS** (appel REST, sans dépendance supplémentaire)

## 🚀 Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
```

Build de production :

```bash
npm run build
npm run start
```

> Le build télécharge les polices depuis Google Fonts : une connexion internet est nécessaire au build (cas standard en local et sur Vercel).

## ✏️ Modifier le contenu

**Tout le contenu est centralisé dans un seul fichier : `src/data/site.ts`.**
Pas besoin de toucher aux composants.

- **Profil / coordonnées** → objet `profile` (nom, rôles, email, WhatsApp, localisation…)
- **Réseaux** → objet `socials`
- **Compétences** → `skillGroups` (ajoute/retire des technos par catégorie)
- **Projets** → tableau `projects`. **Pour ajouter un projet, copie un bloc et remplis-le.**
  - Tes projets privés : remplace le bloc `"Projet privé — à compléter"` (statut `"Privé"`).
- **À propos** → objet `about`

## 📄 Remplacer le CV

Dépose ton vrai PDF ici (même nom) : `public/CV_Babacar.pdf`

## 🎨 Couleurs & thème

Les couleurs du mode jour et nuit sont définies en haut de `src/app/globals.css`
(blocs `:root` pour le jour, `.dark` pour la nuit). Modifie les variables, tout suit.

## 📧 Formulaire de contact (EmailJS)

Les identifiants EmailJS sont dans `src/data/site.ts` (objet `emailjs`).
Ce sont des clés **publiques** (prévues pour le navigateur). Pense à autoriser ton
domaine dans le dashboard EmailJS une fois déployé. Les variables du template attendues
sont : `from_name`, `from_email`, `subject`, `message`.

## ▲ Déploiement (Vercel — recommandé)

1. Pousse ce dossier sur un repo GitHub.
2. Sur [vercel.com](https://vercel.com) → **New Project** → importe le repo.
3. Vercel détecte Next.js automatiquement → **Deploy**. C'est tout.

---

Conçu & codé à Dakar 🇸🇳
