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
| Le CV PDF | remplace `public/cv-orliac-komaclo.pdf` |
| Ma photo | remplace `public/orliac.jpg` |

Pour **ajouter une étude de cas** : ajoute une entrée dans `etudes` (copie `quickeat`) et, sur la carte du projet, mets `lien: { label: "Lire l'étude de cas", route: { name: 'etude', params: { slug: 'ton-slug' } } }`.

## Fonctionnalités dynamiques

- **Palette de commandes** `Ctrl+K` / `⌘K` (raccourci clavier uniquement) : aller à une section, ouvrir l'étude de cas, copier l'email, ouvrir le CV, LinkedIn ou GitHub.
- **Terminal interactif** dans le hero : 3 requêtes de l'API QuickEat rejouées avec effet de frappe, avec des onglets cliquables.
- **Compteurs animés** sur les statistiques.
- **Filtres animés** (Tous / Go Digital / Layers Tec), avec un compteur par filtre. Un clic sur une techno filtre les projets qui l'utilisent.
- **Cartes 3D** : inclinaison et halo qui suivent la souris.
- **Timeline** dont la ligne se remplit au scroll.
- **Formulaire** avec validation en direct, compteur de caractères, envoi par Formspree ou par `mailto:`, et un bouton « Copier l'email ».
- **Étude de cas** : barre de lecture, titre animé lettre par lettre, bouton copier sur le code, et **démo interactive « Avant / Après »** du calcul du chiffre d'affaires.
- Transitions entre les pages, apparitions au scroll et page 404. Toutes les animations sont coupées si le visiteur a activé « réduire les animations ».

## Formulaire de contact (emails)

Les messages du formulaire arrivent dans ta boîte mail via [Formspree](https://formspree.io) (gratuit, 50 messages/mois). L'ID du formulaire est lu dans la variable d'environnement `VITE_FORMSPREE_ID`. Si elle est vide, le formulaire ouvre le client mail du visiteur.

1. Crée un compte sur formspree.io avec `orliackomaclo@gmail.com`, puis **New form**.
2. Récupère l'ID : la partie après `/f/` dans `https://formspree.io/f/xxxxxxxx`.
3. **En local** : colle-le dans `.env` (copie de `.env.example`, jamais commité), puis relance `npm run dev`.
   ```
   VITE_FORMSPREE_ID=xxxxxxxx
   ```
4. **En production** : sur GitHub, **Settings → Secrets and variables → Actions → onglet Variables → New repository variable**, avec le nom `VITE_FORMSPREE_ID` et l'ID comme valeur. Le workflow l'injecte au build.
5. Envoie un premier message de test depuis le site en ligne : Formspree te demande de confirmer le formulaire par email (une seule fois).

Le visiteur saisit son email : tu peux répondre directement depuis Gmail.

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

## Changer le CV

Remplace `public/cv-orliac-komaclo.pdf` par ta nouvelle version (même nom de fichier). Le bouton « Télécharger le CV » pointe dessus.

## Thème clair / sombre

Le site suit le réglage du système, et le visiteur peut basculer avec le bouton soleil/lune du header (ou `Ctrl+K` → « mode sombre »). Les couleurs des deux thèmes sont en haut de `src/assets/main.css`.

## Commandes

| Commande | Effet |
| --- | --- |
| `npm run dev` | serveur de développement |
| `npm run build` | build de production dans `dist/` |
| `npm run preview` | teste le build en local |
