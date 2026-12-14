# www.cabinet-samuel-glaume.com

Site vitrine du **Cabinet Samuel Glaume**, avocat en droit du travail et droit social au Barreau de Paris — conseil et défense des PME/PMI, cadres et dirigeants en Île-de-France.

## Stack

- [Astro](https://astro.build/) (site 100 % statique) — performance et SEO
- Blog en Markdown (collections de contenus Astro) : un fichier `.md` par article
- `@astrojs/sitemap` — sitemap XML automatique
- Identité visuelle « Sobriété juridique » : bleu marine `#1B2A4A`, or `#C9A227`, Inter / Source Serif 4

## Commandes

```bash
npm install
npm run dev      # serveur de développement
npm run build    # génère le site statique dans dist/
npm run preview  # prévisualise le build
```

## Publier un article

Ajouter un fichier `src/content/blog/mon-article.md` :

```md
---
title: "Titre de l'article"
description: "Résumé SEO (max 200 caractères)"
pubDate: 2026-12-14
tags: ["Licenciement", "PME/PMI"]
---

Contenu de l'article en Markdown…
```

Puis `npm run build` et déployer `dist/` (GitHub Pages, Netlify, Vercel…).

## Déploiement

Le dossier `dist/` est déployable tel quel sur GitHub Pages / Netlify / Vercel. Domaine cible : `https://www.cabinet-samuel-glaume.com`.
