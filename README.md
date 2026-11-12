# Portfolio · Orliac Komaclo

Portfolio en **Vue 3 + Vite**, déployé automatiquement sur **GitHub Pages**.

## Démarrer dans VS Code

```bash
npm install      # une seule fois
npm run dev      # http://localhost:5173, rechargement à chaud
```

Installe l'extension recommandée **Vue - Official** (VS Code la propose à l'ouverture du dossier).

## Où modifier quoi

| Je veux changer… | Fichier |
| --- | --- |
| **Tous les textes** (projets, parcours, stack, liens, email, placeholders `[ ]`) | `src/data/portfolio.js` |
| Les couleurs, typos, espacements | `src/assets/main.css` (variables en haut du fichier) |
| Une section de l'accueil | `src/components/*Section.vue` |
| L'étude de cas | `src/views/CaseStudyView.vue` (contenu dans `portfolio.js` → `etudes`) |
| Le CV PDF | `cv/cv.html`, puis régénérer (voir plus bas) |
| Ma photo | dépose `public/orliac.jpg`, puis `photo: './orliac.jpg'` dans `portfolio.js` |

Pour **ajouter une étude de cas** : ajoute une entrée dans `etudes` (copie `quickeat`) et, sur la carte du projet, mets `lien: { label: "Lire l'étude de cas", route: { name: 'etude', params: { slug: 'ton-slug' } } }`.

## Fonctionnalités dynamiques

- **Palette de commandes** `Ctrl+K` / `⌘K` : aller à une section, ouvrir l'étude de cas, copier l'email, ouvrir le CV, LinkedIn ou GitHub.
- **Terminal interactif** dans le hero : 3 requêtes de l'API QuickEat rejouées avec effet de frappe, avec des onglets cliquables.
- **Compteurs animés** sur les statistiques.
- **Filtres animés** (Tous / Go Digital / Layers Tec), avec un compteur par filtre. Un clic sur une techno filtre les projets qui l'utilisent.
- **Cartes 3D** : inclinaison et halo qui suivent la souris.
- **Timeline** dont la ligne se remplit au scroll.
- **Formulaire** avec validation en direct, compteur de caractères, envoi par Formspree ou par `mailto:`, et un bouton « Copier l'email ».
- **Étude de cas** : barre de lecture, titre animé lettre par lettre, bouton copier sur le code, et **démo interactive « Avant / Après »** du calcul du chiffre d'affaires.
- Transitions entre les pages, apparitions au scroll et page 404. Toutes les animations sont coupées si le visiteur a activé « réduire les animations ».

## Formulaire de contact

Par défaut, le formulaire ouvre le client mail du visiteur. Pour recevoir les messages directement :
1. Crée un formulaire gratuit sur [formspree.io](https://formspree.io).
2. Colle son ID dans `formspreeId` (`src/data/portfolio.js`).

## Déployer sur GitHub Pages

1. Crée un dépôt sur GitHub (par ex. `portfolio`), puis dans ce dossier :
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<ton-pseudo>/portfolio.git
   git push -u origin main
   ```
2. Sur GitHub, va dans **Settings → Pages → Source : « GitHub Actions »**.
3. Le workflow `.github/workflows/deploy.yml` construit et publie le site à chaque `git push`.
   Le site sera en ligne sur `https://<ton-pseudo>.github.io/portfolio/`.

Le site utilise des URL avec `#` (ex. `/#/etude-de-cas/quickeat`) : elles fonctionnent sur GitHub Pages sans configuration.

## Régénérer le CV PDF

Ouvre `cv/cv.html` dans Chrome, puis :
1. Imprimer → « Enregistrer au format PDF ».
2. Marges : Aucune, et coche « Graphiques d'arrière-plan ».
3. Enregistre le fichier sous `public/cv-orliac-komaclo.pdf`.

## Commandes

| Commande | Effet |
| --- | --- |
| `npm run dev` | serveur de développement |
| `npm run build` | build de production dans `dist/` |
| `npm run preview` | teste le build en local |
