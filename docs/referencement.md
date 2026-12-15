# Marche à suivre — Référencement SEO & GEO du site

Site : https://www.cabinet-samuel-glaume.com (Astro statique, déployé sur GitHub Pages).

## Déjà en place côté site (code)

- Schema.org JSON-LD : `LegalService`, `Attorney`, `Person` (E-E-A-T), `WebSite`, `FAQPage`, `BlogPosting`, `BreadcrumbList` (auto), `SpeakableSpecification` (FAQ)
- Meta par page : title, description, canonical, Open Graph (+ image 1200×630), Twitter cards, `article:published_time`/`modified_time`, `theme-color`, `geo.region`/`geo.placename`, `author`
- Sitemap XML auto (`sitemap-index.xml`), `robots.txt`, flux RSS `/rss.xml`
- Maillage interne : tags cliquables, archives `/blog/tag/…`, articles connexes, articles liés sur les pages expertises, pagination du blog
- Perf : CSS inline automatique, site 100 % statique, polices `display=swap`
- Pages SEO : `/faq/`, `/zones-intervention/` (Paris + 8 départements IDF)

## Formulaire de contact (à activer une fois pour toutes)

Le site est statique : le formulaire de `/contact/` envoie les messages via **Formspree** (gratuit, 50 envois/mois, anti-spam inclus, aucune pièce jointe possible).

1. Créez un compte sur https://formspree.io (e-mail : `contact@cabinet-samuel-glaume.com`)
2. Cliquez **« New Form »** → donnez un nom (ex. « site-cabinet") → copiez l'ID du formulaire (format `abcd1234`)
3. Dans le code, remplacez `REMPLACER_PAR_VOTRE_ID_FORMSPREE` par cet ID dans `src/pages/contact.astro` (constante `FORM_ENDPOINT` en haut du fichier)
4. Dans Formspree, validez l'e-mail de confirmation envoyé à `contact@cabinet-samuel-glaume.com`
5. Testez : remplissez le formulaire sur le site → vous recevez le message par e-mail, et le visiteur voit la page « merci »
6. (Option) Dans Formspree → Settings du form → « Notifications » pour être alerté à chaque message

Alternative sans compte : remplacer `FORM_ENDPOINT` par `https://formsubmit.co/contact@cabinet-samuel-glaume.com` (une seule confirmation par e-mail).

## À faire côté Google & externe (checklist)

### Semaine 1 — fondations
- [ ] **GitHub Pages** : Settings → Pages → Source = *GitHub Actions*, custom domain `www.cabinet-samuel-glaume.com`, cocher *Enforce HTTPS*
- [ ] **DNS** chez le registrar : `www` CNAME → `samuelglaume-commits.github.io` ; apex (`@`) ALIAS/ANAME → idem, ou 4 records A `185.199.108.153/.154/.155/.156`
- [ ] Fusionner la PR en cours → déploiement auto → vérifier `https://www.cabinet-samuel-glaume.com`
- [ ] **Google Search Console** : ajouter la propriété domaine, vérifier (TXT DNS), soumettre `sitemap-index.xml`
- [ ] **Google Business Profile** : fiche « Cabinet Samuel Glaumé », catégorie *Avocat*, adresse Paris 16e, tél. 06 03 23 14 26, horaires, photos
- [ ] **PageSpeed Insights** + **Rich Results Test** sur accueil, une expertise, un article

### Semaines 2–12 — contenu & autorité
- [ ] **2 articles/semaine** publiés depuis les analyses LinkedIn (format Q/R + décisions citées avec date et n° d'arrêt = catalyseur GEO)
- [ ] **Avis Google** : demander à chaque client satisfait (objectif 20+ avis)
- [ ] **Backlinks** : annuaire du Barreau de Paris, PagesJaunes / 118000, CCI Île-de-France, partenaires experts-comptables & DRH
- [ ] **Cohérence NAP** (Nom / Adresse / Téléphone) identique sur tous les annuaires
- [ ] Publier chaque article sur LinkedIn **avec lien vers le site** (le site reste la source canonique)

### Mensuel — pilotage
- [ ] Search Console : requêtes gagnées, clics, CTR → optimiser titres/descriptions
- [ ] Vérifier l'indexation des nouvelles pages (rapport « Pages »)
- [ ] Surveiller les positions sur les requêtes cibles : « avocat droit du travail Paris », « avocat licenciement PME », « rupture conventionnelle cadre », + ville
- [ ] Demander la réindexation après chaque publication importante (URL inspection)
