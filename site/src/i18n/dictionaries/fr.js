/**
 * Français — brouillon professionnel traduit depuis la source PT.
 * Relecture humaine en attente (voir situation.md). Les clés absentes retombent sur le PT.
 */
const fr = {
  meta: {
    siteName: 'Africa Builds Tech',
    tagline: 'Built in Africa. Ready for the World.',
    description:
      'Nous formons, construisons et montrons ce que l’Angola sait faire : des marques, des compétences et des projets prêts pour le monde.',
  },

  common: {
    skip: 'Aller au contenu',
    menu: 'Menu',
    closeMenu: 'Fermer le menu',
    language: 'Langue',
    sound: 'Son',
    soundTitle: 'Son d’ambiance',
    lightMode: 'Données légères',
    lightModeLong: 'Mode données légères : sans vidéo ni animation',
    aiCaption: 'Images illustratives générées par IA',
    realCaption: 'Photographies et vidéos réelles',
    quote: 'Demander un devis',
    home: 'Accueil',
    next: 'Plan suivant',
    prev: 'Plan précédent',
    tapHint: 'Touchez pour avancer',
    scrollHint: 'DÉFILEZ POUR ENTRER ↓',
    toBeAnnounced: 'Dates, lieux et programme complet : à annoncer.',
    priceOnRequest: 'Prix sur devis.',
    readMore: 'En savoir plus',
  },

  nav: {
    studio: 'Studio',
    foundation: 'Foundation',
    event: 'Événement',
    about: 'À propos',
    contact: 'Contact',
  },

  universes: {
    studio: 'ABT Studio',
    foundation: 'ABT Foundation',
    event: 'Africa Builds Tech',
    about: 'À propos',
  },

  footer: {
    signature: 'Built in Africa. Luanda, Angola.',
    studio: 'Studio',
    studioLinks: { offers: 'Offres et démos', portfolio: 'Portfolio' },
    foundation: 'Foundation',
    contact: 'Contact',
    privacy: 'Confidentialité',
    terms: 'Conditions',
    legal: 'Mentions légales',
    copyright: '© 2026 Africa Builds Tech',
  },

  doors: {
    title: 'Que voulez-vous construire ?',
    items: [
      { title: 'Une marque, un site ou une application.', meta: 'ABT Studio · WhatsApp', action: 'quote' },
      { title: 'Mes compétences.', meta: 'ABT Academy · gratuit', to: 'foundation/academy' },
      { title: 'Un défi ou un partenariat.', meta: 'Entreprises et institutions', action: 'challengeOrPartner' },
    ],
  },

  cookies: {
    title: 'Cookies',
    text: 'Nous utilisons des cookies nécessaires et, avec votre accord, des cookies d’analyse et de marketing.',
    accept: 'Tout accepter',
    reject: 'Nécessaires seulement',
    settings: 'Choisir',
    save: 'Enregistrer',
    necessary: 'Nécessaires',
    analytics: 'Analyse',
    marketing: 'Marketing (Meta, TikTok)',
    policy: 'Politique de confidentialité',
  },

  home: {
    seoTitle: 'Africa Builds Tech — Built in Africa. Ready for the World.',
    hero: {
      title: 'Africa Builds',
      words: [
        { word: 'BRANDS', text: 'ABT Studio : marques, sites, applications et vidéo.' },
        { word: 'TALENT', text: 'ABT Foundation : formation gratuite et projets de jeunes.' },
        { word: 'FOR THE WORLD', text: 'L’événement annuel : Luanda, juin 2027.' },
      ],
      chips: [
        { title: 'ABT Studio', text: 'Nous donnons forme à votre marque', go: 'studio' },
        { title: 'ABT Foundation', text: 'Formation et projets de jeunes', go: 'foundation' },
        { title: 'L’événement annuel', text: 'Luanda, juin 2027', go: 'evento' },
      ],
      mediaNote: 'Vidéo d’ouverture en production : Luanda, mains au travail, lumière chaude.',
    },

    journeys: {
      studio: {
        label: 'ABT Studio : l’histoire d’un restaurant',
        kicker: 'L’histoire d’un restaurant',
        logo: 'abt-studio_dark.svg',
        logoAlt: 'ABT Studio',
        kind: 'ai',
        frames: [
          { media: 'En cuisine, la patronne prépare une muamba de poulet ; la salle est vide.', text: 'Un restaurant plein de saveurs. Des tables vides.' },
          { media: 'À table, l’équipe ABT lui montre le site du restaurant sur un téléphone. Elle sourit.', text: 'Voyez votre site avant de payer.' },
          { media: 'Le nouveau logo apparaît sur la façade, les menus et le téléphone.', text: 'La marque prend forme.' },
          { media: 'Une cliente scanne le QR à table, le menu s’ouvre, elle choisit.', text: 'Les clients commandent à table.' },
          { media: 'En cuisine, la commande s’affiche ; le téléphone de la patronne vibre sur WhatsApp.', text: 'La commande arrive en cuisine et sur WhatsApp.' },
          { media: 'Le soir, la salle est pleine, conversations et rires.', text: 'Nous donnons forme à votre marque.' },
        ],
        cta: { label: 'Voir la démo de mon commerce', anchor: 'studio-demo' },
      },
      foundation: {
        label: 'ABT Foundation : le chemin d’un jeune',
        kicker: 'Le chemin d’un jeune',
        logo: 'abt-foundation_malachite.svg',
        logoAlt: 'ABT Foundation',
        kind: 'ai',
        frames: [
          { media: 'Un jeune ouvre ABT Academy sur son téléphone, assis dans son quartier.', text: 'Apprends sur ton téléphone, où que tu sois.' },
          { media: 'Le soir, il termine le cours ; le certificat apparaît à l’écran.', text: 'Fais-toi certifier. C’est gratuit.' },
          { media: 'Il présente son projet à un jury, sur scène.', text: 'Présente ton projet.' },
          { media: 'Avec un mentor, il améliore le prototype sur un ordinateur portable.', text: 'Affine-le avec un mentor.' },
          { media: 'Une poignée de main avec le premier client.', text: 'Vends.' },
        ],
        cta: { label: 'Commencer gratuitement', anchor: 'programas' },
      },
      event: {
        label: 'Africa Builds Tech 2026 : une journée à la Praça da Família',
        kicker: '28 novembre 2026 · photographies et vidéos réelles',
        logo: 'africa-builds-tech_dark.svg',
        logoAlt: 'Africa Builds Tech',
        kind: 'real',
        frames: [
          { media: 'Le QR code d’entrée reçu sur WhatsApp, sur un téléphone.', text: 'Le QR code arrive sur WhatsApp.' },
          { media: 'Arrivée à la Praça da Família, la foule grandit.', text: 'Plus de 3 000 personnes à la Praça da Família.' },
          { media: 'Formation IA : des jeunes, téléphone en main.', text: 'Environ 2 000 jeunes formés à l’IA, sur place.' },
          { media: 'Les projets Jovens Talentos sur scène, face au jury.', text: '16 projets sur scène. 3 lauréats.' },
          { media: 'Concert Baobab Live à la tombée de la nuit.', text: 'En juin 2027, nous revenons.' },
        ],
        cta: { label: 'Voir le bilan', anchor: 'prova' },
      },
    },

    demo: {
      title: 'Voyez votre site avant de payer.',
      text: 'C’est notre méthode : nous vous montrons la démo de votre commerce sur notre téléphone. Choisissez votre secteur.',
      sectorsLabel: 'Secteur',
      note: 'Exemple illustratif. La couleur vient toujours de chaque client.',
      cta: 'Je veux ma démo',
      more: 'Voir toutes les histoires, packs et offres du Studio',
      photo: 'PHOTO DU CLIENT',
      tags: ['Branding', 'Web', 'App'],
      sectors: [
        {
          label: 'Restaurant', sub: 'et pâtisserie',
          bg: '#FFF4E6', ink: '#2B1A12', c: '#8A3B1E',
          name: 'Votre restaurant', title: 'La cuisine de Luanda, à votre table.',
          items: ['Muamba de poulet', 'Calulu de poisson', 'Funge', 'Jus naturels'],
          button: 'Commander sur WhatsApp',
          feature: 'Menu par QR à table, commandes envoyées en cuisine et promotions.',
        },
        {
          label: 'Boutique', sub: 'et accessoires',
          bg: '#F4F4F2', ink: '#151515', c: '#1E1E1E',
          name: 'Votre boutique', title: 'La nouvelle collection est arrivée.',
          items: ['Sandales', 'Sacs', 'Lunettes de soleil', 'Bijoux'],
          button: 'Ajouter au panier',
          feature: 'Catalogue, panier et commande par WhatsApp.',
        },
        {
          label: 'Salon', sub: 'de beauté',
          bg: '#FBEFF1', ink: '#2E1420', c: '#8C2F5A',
          name: 'Votre salon', title: 'Réservez en 30 secondes.',
          items: ['Tresses', 'Manucure', 'Maquillage', 'Soin capillaire'],
          button: 'Réserver',
          feature: 'Réservations en ligne et rappels automatiques pour les clientes.',
        },
        {
          label: 'Parfumerie', sub: 'et cosmétique',
          bg: '#F3EFE8', ink: '#1D1B33', c: '#3D3A6B',
          name: 'Votre parfumerie', title: 'Votre parfum, livré à Luanda.',
          items: ['Parfums', 'Soins du visage', 'Corps', 'Cadeaux'],
          button: 'Commander sur WhatsApp',
          feature: 'Catalogue, panier et commande par WhatsApp.',
        },
      ],
    },

    enterprise: {
      title: 'Entreprises et institutions',
      text: 'Communication d’événements, sites immersifs, vidéo. Sur devis.',
      kpis: [
        { value: '7 034', label: 'visiteurs ABT 2026' },
        { value: '28,7 %', label: 'de conversion' },
      ],
    },

    programs: {
      title: 'Apprendre. Construire. Vendre.',
      items: [
        {
          logo: 'abt-academy_malachite.svg', alt: 'ABT Academy', to: 'foundation/academy',
          text: 'Formation en ligne gratuite, avec certificat : IA au quotidien, Gestionnaire de réseaux sociaux, Design et contenu.',
          cta: 'Commencer gratuitement',
        },
        {
          logo: 'abt-accelerator_malachite.svg', alt: 'ABT Accelerator', to: 'foundation/accelerator',
          text: 'Les 16 projets du concours Jovens Talentos 2026 : améliorer, vendre, trouver des clients. Résultats en juin 2027.',
          cta: 'Découvrir les projets',
        },
        {
          logo: 'abt-desafios_malachite.svg', alt: 'ABT Desafios', to: 'foundation/desafios',
          text: 'Une entreprise propose un problème réel. Des équipes d’étudiants le résolvent et présentent la solution en finale.',
          cta: 'Proposer un défi',
        },
      ],
    },

    proof: {
      title: 'Novembre 2026. Luanda a répondu.',
      partners: 'La première édition a été menée par Intellico, avec l’Union africaine et l’AMDC comme partenaires officiels.',
      funnelTitle: 'Jovens Talentos 2026, à l’échelle réelle.',
      accelerator: 'Les 16 projets exposés continuent avec ABT Accelerator',
      full: 'Voir le bilan complet',
    },

    y2027: {
      logoAlt: 'Africa Builds Tech, Luanda, juin 2027',
      line1: 'Built in Africa.',
      line2: 'Ready for the World.',
      intro: 'Luanda, juin 2027. Le Summit et le Live, avec :',
      moments: [
        'la finale ABT Desafios',
        'le nouveau concours Jovens Talentos',
        'la formation ABT Academy sur place',
        'les résultats des 16 projets ABT Accelerator',
      ],
      note: 'Thème proposé. Dates, lieux et programme complet : à annoncer.',
      news: 'Recevoir les nouvelles',
      partner: 'Devenir partenaire',
    },

    about: {
      title: 'Qui construit Africa Builds Tech.',
      manifesto: 'Nous formons, construisons et montrons ce que l’Angola sait faire : des marques, des compétences et des projets prêts pour le monde.',
      name: 'Leslie DIBY',
      role: 'Cofondatrice et directrice générale. Elle a cofondé Africa Builds Tech et créé le concours Jovens Talentos.',
      portrait: 'Portrait réel à intégrer. Leslie DIBY au travail, lumière naturelle. Par Elísio.',
      quote: 'Citation de Leslie · à fournir et valider',
      team: 'Découvrir l’équipe et le conseil',
    },
  },

  stats: {
    numbers: [
      { value: 3000, suffix: '+', label: 'personnes au Baobab Live' },
      { value: 2000, prefix: '≈', label: 'jeunes formés à l’IA' },
      { value: 3241, label: 'inscrits en ligne' },
      { value: 200, label: 'participants au Summit' },
      { display: '20/21', label: 'provinces' },
      { value: 524, label: 'institutions' },
    ],
    funnel: [
      { value: 755, label: 'Candidatures · 960 jeunes dans les équipes' },
      { value: 112, label: 'Dossiers complets' },
      { value: 16, label: 'Projets exposés, aujourd’hui dans ABT Accelerator' },
      { value: 3, label: 'Lauréats' },
    ],
  },
  pages: {
    about: {
      teamTitle: 'L’équipe',
      boardTitle: 'Conseil',
      storyTitle: "Notre parcours",
      story: [
        {
          when: "27 et 28 novembre 2026",
          title: "La 1re édition, à Luanda.",
          text: "Portée par Intellico, avec l’Union africaine et l’AMDC comme partenaires officiels. Le Summit à l’hôtel InterContinental, le Baobab Live sur la Praça da Família.",
        },
        {
          when: "Aujourd’hui",
          title: "Trois fronts, toute l’année.",
          text: "ABT Studio crée des marques, des sites et des applications. ABT Foundation forme des jeunes avec ABT Academy, accompagne les 16 projets du concours Jovens Talentos dans ABT Accelerator et fait travailler des équipes d’étudiants sur des défis d’entreprises avec ABT Desafios.",
        },
        {
          when: "Juin 2027",
          title: "La 2e édition, à Luanda.",
          text: "Deux temps forts : le Summit et le Live. Dates, lieux et programme complet : à venir.",
        },
      ],
      numbersTitle: "La 1re édition en chiffres",
      teamLink: "Découvrir toute l’équipe et le conseil",
      boardPending: 'Nom, fonction et organisation de chaque membre, avec accord écrit.',
    },
    team: {
      seoTitle: 'Équipe · À propos',
      seoDescription: 'Découvrez les personnes qui font Africa Builds Tech : l’événement, ABT Studio et ABT Foundation.',
      title: 'L’équipe.',
      lead: 'Celles et ceux qui font Africa Builds Tech, chaque jour.',
      teamLead: 'L’événement, ABT Studio et ABT Foundation. Touchez une carte pour découvrir chaque personne.',
      morePending: 'Les autres membres de l’équipe seront présentés à mesure que chacun donne son accord écrit (nom, fonction, texte et photo).',
      filterLabel: 'Filtrer l’équipe par domaine',
      all: 'Tous',
      profile: 'Voir le profil',
      prev: 'Personne précédente',
      next: 'Personne suivante',
      close: 'Fermer le profil',
      areas: {
        direcao: 'Direction',
        evento: 'Événement',
        studio: 'ABT Studio',
        foundation: 'ABT Foundation',
        tecnologia: 'Technologie',
        comunicacao: 'Communication',
        conselho: 'Conseil',
      },
      joinTitle: 'Construire avec nous.',
      joinText: 'Professionnels, bénévoles, universités et entreprises : parlons-en.',
      joinCta: 'Nous contacter',
    },
    event2026: {
      galleryTitle: 'La 1re édition en photos',
      galleryLead: '36 photos réelles : les projets des jeunes, l\'arrivée du public, la salle et la scène.',
      galleryCta: 'Entrer dans la galerie',
      initiative: 'Une initiative Africa Builds Tech',
    },
    gallery: {
      seoTitle: 'Galerie 2026 — la 1re édition en photos',
      seoDescription: 'Entrez dans la 1re édition d\'Africa Builds Tech à Luanda : les projets des jeunes, l\'arrivée du public, la salle et la scène, en 36 photos réelles.',
      kicker: '1re édition · Luanda · novembre 2026',
      title: 'Entrez dans l\'événement.',
      lead: '36 photos réelles de la première édition. Faites défiler pour traverser le site.',
      leadStatic: '36 photos réelles de la première édition, à Luanda.',
      hint: 'Faites défiler pour entrer',
      endTitle: 'C\'était Luanda en 2026.',
      endText: 'Quatre chapitres, une photo à la fois. Touchez une image pour la voir en plein écran.',
      endCta: 'Voir tous les moments',
      indexLabel: 'Chapitres de la galerie',
      photos: 'photos',
      chaptersLabel: 'chapitres',
      projection: 'Diaporama',
      chapters: {
        projects: { title: 'Les projets des jeunes', text: 'Sur les stands Jovens Talentos, les équipes ont montré aux passants ce qu\'elles avaient construit.' },
        arrival: { title: 'Luanda à l\'entrée', text: 'Files d\'attente, inscriptions et bracelets : le public entre sur le site.' },
        crowd: { title: 'Dans le public', text: 'Formulaires remplis, téléphones levés et beaucoup de casquettes orange.' },
        stage: { title: 'Scène et culture', text: 'La grande scène et la danse traditionnelle sur le site.' },
      },
      note: 'Photos réelles · 1re édition, 2026',
      outroTitle: 'En 2027, la prochaine photo pourrait être la vôtre.',
      to2027: 'Voir l\'édition 2027',
      to2026: 'Bilan 2026',
      play: 'Diaporama',
      pause: 'Pause',
      close: 'Fermer',
      prev: 'Photo précédente',
      next: 'Photo suivante',
      fullscreen: 'Plein écran',
      thumbs: 'Toutes les photos',
      keys: '← → naviguer · Espace diaporama · F plein écran · Échap fermer',
      alt: 'Photo de la 1re édition d\'Africa Builds Tech,',
    },
  },
};

export default fr;
