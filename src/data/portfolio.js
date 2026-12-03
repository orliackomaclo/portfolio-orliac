/* =====================================================================
   TOUT LE CONTENU DU SITE EST ICI.
   Modifie ce fichier dans VS Code : le site se met à jour tout seul
   (npm run dev). Les textes entre [ ] sont des placeholders à remplir.
   ===================================================================== */

export const profil = {
  prenom: 'Orliac',
  nom: 'Orliac Komaclo',
  initiales: 'OK',
  titre: 'Développeur web freelance',
  ville: 'Cotonou, Bénin',
  disponible: true,
  // Photo dans public/
  photo: './orliac.jpg',
  // CV téléchargeable : remplace simplement public/cv-orliac-komaclo.pdf
  cv: './cv-orliac-komaclo.pdf',
  email: 'orliackomaclo@gmail.com',
  telephone: { label: '+229 01 69 29 74 28', tel: '+2290169297428', whatsapp: 'https://wa.me/2290169297428' },
  linkedin: { label: 'LinkedIn · Orliac Komaclo', url: 'https://www.linkedin.com/in/orliac-komaclo-112a9634a/' },
  github: { label: 'GitHub · orliackomaclo', url: 'https://github.com/orliackomaclo' },
  // Formspree : l'ID vient de la variable d'environnement VITE_FORMSPREE_ID
  // (fichier .env en local, variable du dépôt GitHub en production).
  // Vide = le formulaire ouvre le client mail du visiteur (mailto:).
  formspreeId: import.meta.env.VITE_FORMSPREE_ID || '',
}

export const hero = {
  titreAvant: 'Développeur web, je donne vie à des ',
  titreFort: 'sites et des API',
  titreApres: ' qui servent vraiment.',
  intro:
    "Je suis Orliac, développeur freelance basé à Cotonou. Passé par Go Digital Technology et Mewan Logia, je conçois aujourd'hui, avec mon équipe Layers Tec, des sites vitrines, des plateformes Laravel et des back-ends FastAPI et Django.",
  stats: [
    { valeur: 7, label: 'projets en ligne' },
    { valeur: 4, label: 'structures' },
    { valeur: 4, label: "ans d'expérience" },
  ],
}

/* Terminal interactif du hero : chaque onglet rejoue une requête. */
export const requetesApi = [
  {
    id: 'sessions',
    label: 'GET /sessions',
    commande: 'curl api.quickeat/sessions',
    statut: '200 OK',
    reponse: '{"table": 4, "statut": "ouverte"}',
  },
  {
    id: 'commandes',
    label: 'POST /commandes',
    commande: 'curl -X POST api.quickeat/commandes',
    statut: '201 Created',
    reponse: '{"id": 128, "statut": "en_cuisine"}',
  },
  {
    id: 'revenu',
    label: 'GET /historique',
    commande: 'curl api.quickeat/historique/revenu',
    statut: '200 OK',
    reponse: '{"revenu": 184500, "devise": "XOF"}',
  },
]

/* Pile 3D du hero : un calque par couche de ton métier (du bas vers le haut).
   Ajoute, retire ou renomme librement ; "couleur" en hexadécimal. */
export const calques3d = [
  { nom: 'Données', outil: 'PostgreSQL', couleur: '#2FB383' },
  { nom: 'API', outil: 'FastAPI', couleur: '#5B3DF5' },
  { nom: 'Interface', outil: 'Vue.js', couleur: '#FF8A65' },
]

export const filtres = [
  { id: 'tous', label: 'Tous' },
  { id: 'godigital', label: 'Go Digital' },
  { id: 'layers', label: 'Layers Tec' },
]

/* Projets : "groupes" sert aux filtres, "theme" au dégradé de la carte. */
export const projets = [
  {
    slug: 'quickeat',
    nom: 'QuickEat',
    structure: 'Layers Tec',
    groupes: ['layers'],
    theme: 'quickeat',
    sousTitre: 'SaaS · Commande par QR code',
    description:
      'Plateforme multi-restaurants de commande au QR code : API FastAPI (abonnements, tables et sessions, suivi des commandes, statistiques) et front Next.js.',
    technos: ['FastAPI', 'PostgreSQL', 'Alembic', 'Next.js', 'Docker'],
    lien: { label: "Lire l'étude de cas", route: { name: 'etude', params: { slug: 'quickeat' } } },
    site: 'https://quickeat.bj',
  },
  {
    slug: 'surpriz',
    nom: 'Surpriz',
    structure: 'Layers Tec',
    groupes: ['layers'],
    theme: 'surpriz',
    sousTitre: 'Application · Messages programmés',
    description:
      "Des messages-cadeaux qui ne s'ouvrent qu'au bon moment : on écrit aujourd'hui, le destinataire découvre le mot à la date choisie.",
    technos: ['Laravel', 'Inertia', 'Vue.js', 'Tailwind'],
    lien: { label: 'Voir le site', url: 'https://surpriz.layers-tec.com' },
  },
  {
    slug: 'adeco',
    nom: 'Groupe ADECO',
    structure: 'Layers Tec',
    groupes: ['layers'],
    theme: 'adeco',
    sousTitre: 'Refonte · Site institutionnel',
    description:
      "Refonte du site d'un groupe multisectoriel de Cotonou, avec back-office par rôles, inscriptions en ligne aux événements (FIMEC, SIJA…) et export CSV.",
    technos: ['Laravel', 'Tailwind', 'Alpine.js', 'MySQL'],
    lien: { label: 'Voir le site', url: 'https://groupeadeco.com' },
  },
  {
    slug: 'layers-tec',
    nom: 'Layers Tec',
    structure: 'Layers Tec',
    groupes: ['layers'],
    theme: 'layers',
    sousTitre: "Site vitrine · Le studio de l'équipe",
    description:
      'Le site du studio : présence en ligne, logiciels, serveurs et réseau, avec le portfolio des réalisations administré depuis Filament.',
    technos: ['Laravel', 'Filament', 'Tailwind'],
    lien: { label: 'Voir le site', url: 'https://layers-tec.com' },
  },
  {
    slug: 'oc-digital',
    nom: 'OC Digital',
    structure: 'Layers Tec',
    groupes: ['layers'],
    theme: 'ola',
    sousTitre: 'Site vitrine · Agence de communication',
    description:
      "Site et back-office d'OC Digital (ex-Ola Compagny), agence de communication : SEO, hébergement et tableau de bord d'audience intégré.",
    technos: ['Laravel', 'Filament', 'Tailwind'],
  },
  {
    slug: 'freekawa',
    nom: 'Freekawa',
    structure: 'Go Digital',
    groupes: ['godigital'],
    theme: 'freekawa',
    sousTitre: 'Plateforme · Soutien aux créateurs',
    description:
      'Plateforme où le public soutient ses créateurs de contenu par des dons, avec profils, catégories, défis et paiement mobile money.',
    technos: ['Laravel', 'FedaPay', 'Mobile money'],
    lien: { label: 'Voir le site', url: 'http://freekawa.me/' },
  },
  {
    slug: 'go-digital',
    nom: 'Go Digital',
    structure: 'Go Digital',
    groupes: ['godigital'],
    theme: 'godigital',
    sousTitre: "Refonte · Site d'agence",
    description:
      "Refonte du site de l'agence : présentation des services (design, développement, data, cybersécurité) et des solutions maison.",
    technos: ['Laravel'],
    lien: { label: 'Voir le site', url: 'https://godigital.technology/web/' },
  },
  {
    slug: 'vaxconnect',
    nom: 'Vaxconnect',
    structure: 'Go Digital',
    groupes: ['godigital'],
    theme: 'vaxconnect',
    sousTitre: 'Site web · Santé',
    description: 'Site web de Vaxconnect, réalisé pendant mon passage chez Go Digital Technology.',
    technos: ['WordPress'],
    lien: { label: 'Voir le site', url: 'https://vaxconnect.com/web/' },
  },
]

export const parcours = {
  titre: "Freelance, avec l'équipe Layers Tec",
  intro:
    "Formé en architecture logicielle, j'ai travaillé en agence puis en entreprise avant de me lancer en freelance. Aujourd'hui, je porte mes projets avec mon équipe Layers Tec.",
  etapes: [
    {
      initiales: 'LT',
      couleur: 'lavande',
      dates: "06/2026 — aujourd'hui",
      titre: 'Développeur web freelance · avec Layers Tec',
      texte: 'Sites vitrines, plateformes et back-ends sur mesure avec mon équipe : QuickEat, Surpriz, Groupe ADECO, OC Digital.',
    },
    {
      initiales: 'ML',
      couleur: 'menthe',
      dates: '04/2024 — 06/2026',
      titre: "Ingénieur d'exploitation informatique · Mewan Logia",
      texte: 'Projets JAVIS, Zone Alarme, JAVIS HGRC et Malicia. Animation vidéo avec Vyond, outils LMS (Adapt Learning, Moodle).',
    },
    {
      initiales: 'GD',
      couleur: 'ciel',
      dates: '11/2022 — 06/2023',
      titre: 'Analyste programmeur · Go Digital Technology',
      texte: "Développement de Freekawa et Vaxconnect, refonte du site de l'agence.",
    },
    {
      initiales: 'ED',
      couleur: 'peche',
      dates: '04/2022 — 11/2022',
      titre: 'Stagiaire développeur web · E-DEV Technologie',
      texte: "Python, Django et planification agile. Projet de fin d'études : plateforme de digitalisation du suivi de recommandations.",
    },
    {
      initiales: 'Éd',
      couleur: 'lavande',
      dates: '2022',
      titre: 'Licence IRT, Architecture logicielle · ESGIS Bénin',
      texte: 'Certifications 2023 : Initiez-vous au Design Thinking, Approche Agile. Co-animateur bénévole des ateliers Design Thinking à Sèmè City Open Park.',
    },
  ],
}

export const stack = [
  { titre: 'Back-end', couleur: 'lavande', outils: ['Python', 'FastAPI', 'Django', 'PHP', 'Laravel'] },
  { titre: 'Front-end', couleur: 'peche', outils: ['HTML / CSS', 'JavaScript', 'Vue.js', 'Next.js', 'Tailwind', 'Bootstrap'] },
  { titre: 'Données', couleur: 'menthe', outils: ['PostgreSQL', 'MySQL', 'Alembic'] },
  { titre: 'Déploiement & outils', couleur: 'ciel', outils: ['Docker', 'Git & GitHub', 'Filament', 'WordPress'] },
]

export const contact = {
  titre: 'Un site, une plateforme ou une API à lancer ?',
  texte: 'Parlons de ton projet. Je réponds sous 48 h.',
}

/* ---------------------------------------------------------------------
   Études de cas (une entrée = une page /etude-de-cas/<slug>)
   --------------------------------------------------------------------- */
export const etudes = {
  quickeat: {
    nom: 'QuickEat',
    chip: 'Layers Tec · Étude de cas',
    theme: 'quickeat',
    intro:
      "Le back-end d'un système de commande par QR code pour restaurants : de l'ouverture d'une table jusqu'au paiement, avec des formules d'abonnement par établissement.",
    infos: [
      { k: 'Rôle', v: 'Développeur back-end' },
      { k: 'Équipe', v: 'Back-end + 1 dev front' },
      { k: 'Stack', v: 'FastAPI · PostgreSQL · Alembic' },
      { k: 'Hébergement', v: 'Docker · serveur privé' },
      { k: 'En ligne', v: 'quickeat.bj' },
    ],
    defi: {
      titre: 'Plusieurs restaurants, une seule API, zéro confusion.',
      texte:
        "Chaque restaurant gère ses tables, ses serveurs et ses commandes, avec des fonctionnalités qui dépendent de sa formule. L'API devait isoler les données de chaque établissement, suivre l'état des commandes en temps réel et fournir au front des statistiques fiables pour le tableau de bord.",
    },
    briques: [
      { titre: 'Abonnements', couleur: 'lavande', texte: 'Formules par restaurant qui débloquent les fonctionnalités, modélisées en enum Postgres et migrées avec Alembic.' },
      { titre: 'Tables & sessions', couleur: 'peche', texte: 'Ouverture et fermeture des sessions de table, rattachées au bon établissement.' },
      { titre: 'Suivi des commandes', couleur: 'menthe', texte: "Cycle de vie complet d'une commande, de la prise au paiement, avec mise à jour du statut." },
      { titre: 'Dashboard & historique', couleur: 'ciel', texte: "Statistiques agrégées pour le front et historique du chiffre d'affaires fiabilisé." },
    ],
    zoom: {
      titre: "Un chiffre d'affaires qui ne ment pas",
      paragraphes: [
        "L'historique calculait le revenu à partir des filtres envoyés par le client, ce qui pouvait compter des commandes non réglées. J'ai verrouillé la règle côté serveur : seules les commandes payées entrent dans le calcul.",
        "Même rigueur pour les migrations : l'abandon d'une ancienne formule s'est fait par une migration Alembic qui réaffecte les restaurants concernés avant de modifier l'enum Postgres.",
      ],
      fichier: 'routers/historique.py',
      code: `# Le revenu ne compte que le payé
revenu = (
    db.query(func.sum(Commande.total))
    .filter(Commande.restaurant_id == rid)
    .filter(Commande.statut == "payee")
    .scalar()
) or 0`,
      // Données d'exemple pour la démo interactive (montants en FCFA)
      demo: [
        { id: 121, table: 2, total: 12500, statut: 'payee' },
        { id: 122, table: 4, total: 8000, statut: 'payee' },
        { id: 123, table: 1, total: 15500, statut: 'en_cuisine' },
        { id: 124, table: 4, total: 6000, statut: 'servie' },
        { id: 125, table: 3, total: 21000, statut: 'payee' },
        { id: 126, table: 5, total: 9500, statut: 'annulee' },
      ],
    },
    evolutions: [
      { tag: 'commandes', texte: "Transfert d'une commande d'une table à une autre." },
      { tag: 'rapports', texte: 'Rapport journalier par plat puis par table, prêt à imprimer.' },
      { tag: 'cuisine', texte: 'Bon de commande imprimable pour la cuisine.' },
    ],
    cta: "Envie d'une API aussi fiable pour ton produit ?",
  },
}
