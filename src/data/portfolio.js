/* =====================================================================
   TOUT LE CONTENU DU SITE EST ICI.
   Modifie ce fichier dans VS Code : le site se met à jour tout seul
   (npm run dev). Les textes entre [ ] sont des placeholders à remplir.
   ===================================================================== */

export const profil = {
  prenom: 'Orliac',
  nom: 'Orliac Komaclo',
  initiales: 'OK',
  titre: 'Développeur web',
  ville: 'Cotonou, Bénin',
  disponible: true,
  // Mets ta photo dans public/ (ex. public/orliac.jpg) puis : photo: './orliac.jpg'
  photo: '',
  // Remplace par ton CV si tu en as un autre (fichier dans public/)
  cv: './cv-orliac-komaclo.pdf',
  email: '[ton@email.com]',
  linkedin: { label: 'LinkedIn · Orliac Komaclo', url: 'https://www.linkedin.com/in/[ton-profil]' },
  github: { label: 'GitHub · [ton-pseudo]', url: 'https://github.com/[ton-pseudo]' },
  // Formspree (optionnel) : crée un formulaire sur formspree.io et colle son ID ici.
  // Vide = le formulaire ouvre le client mail du visiteur (mailto:).
  formspreeId: '',
}

export const hero = {
  titreAvant: 'Développeur web, je donne vie à des ',
  titreFort: 'sites et des API',
  titreApres: ' qui servent vraiment.',
  intro:
    "Je suis Orliac, développeur basé à Cotonou. Passé par Go Digital Technology, je conçois aujourd'hui des sites vitrines, des plateformes et des back-ends FastAPI avec Layers Tec.",
  stats: [
    { valeur: 6, label: 'projets en ligne' },
    { valeur: 2, label: 'structures' },
    { valeur: '[X]', label: "ans d'expérience" }, // mets un nombre : il sera animé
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
    sousTitre: 'Back-end · Commande par QR code',
    description:
      "API FastAPI d'une plateforme multi-restaurants : abonnements, tables et sessions, suivi des commandes et statistiques du tableau de bord.",
    technos: ['FastAPI', 'PostgreSQL', 'Alembic', 'Render'],
    lien: { label: "Lire l'étude de cas", route: { name: 'etude', params: { slug: 'quickeat' } } },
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
    technos: ['[Techno]', 'FedaPay', 'Mobile money'],
    lien: { label: 'Voir le site', url: '[URL du site Freekawa]' },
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
    technos: ['[Technos utilisées]'],
    lien: { label: 'Voir le site', url: '[URL du site Go Digital]' },
  },
  {
    slug: 'layers-tec',
    nom: 'Layers Tec',
    structure: 'Projet perso',
    groupes: ['layers'],
    theme: 'layers',
    sousTitre: 'Site vitrine · Mon studio',
    description:
      'Le site de mon studio digital : présence en ligne, logiciels, serveurs et réseau, avec le portfolio des réalisations.',
    technos: ['[Technos utilisées]'],
  },
  {
    slug: 'adeco',
    nom: 'Groupe ADECO',
    structure: 'Layers Tec',
    groupes: ['layers'],
    theme: 'adeco',
    sousTitre: 'Refonte · Site institutionnel',
    description:
      "Refonte du site d'un groupe multisectoriel basé à Cotonou : pôles d'activité, initiatives et événements mis en avant.",
    technos: ['[Technos utilisées]'],
  },
  {
    slug: 'ola',
    nom: 'Ola Compagny',
    structure: 'Layers Tec',
    groupes: ['layers'],
    theme: 'ola',
    sousTitre: '[Type de site]',
    description: '[Une phrase sur le client et ce que tu as réalisé pour lui.]',
    technos: ['[Technos utilisées]'],
  },
]

export const parcours = {
  titre: "De l'agence à mon propre studio",
  intro:
    "J'ai fait mes armes en agence sur des plateformes à fort trafic, puis j'ai lancé Layers Tec pour accompagner des entreprises de bout en bout.",
  etapes: [
    {
      initiales: 'LT',
      couleur: 'lavande',
      dates: "[Année] — aujourd'hui",
      titre: 'Fondateur & développeur · Layers Tec',
      texte:
        'Studio digital à Cotonou : sites vitrines, refontes et back-ends sur mesure, dont QuickEat, Groupe ADECO et Ola Compagny.',
    },
    {
      initiales: 'GD',
      couleur: 'ciel',
      dates: '[Année] — [Année]',
      titre: '[Poste] · Go Digital Technology',
      texte: "Développement de la plateforme Freekawa et refonte du site de l'agence.",
    },
    {
      initiales: 'Éd',
      couleur: 'peche',
      dates: '[Année]',
      titre: '[Formation] · [École]',
      texte: '[Diplôme ou certification.]',
    },
  ],
}

export const stack = [
  { titre: 'Back-end', couleur: 'lavande', outils: ['Python', 'FastAPI', 'SQLAlchemy', '[autre]'] },
  { titre: 'Front-end', couleur: 'peche', outils: ['HTML / CSS', 'JavaScript', 'Vue.js', '[autre]'] },
  { titre: 'Données', couleur: 'menthe', outils: ['PostgreSQL', 'Alembic', '[autre]'] },
  { titre: 'Déploiement', couleur: 'ciel', outils: ['Render', 'Git & GitHub', '[autre]'] },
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
      { k: 'Hébergement', v: 'Render' },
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
