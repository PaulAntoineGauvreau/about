export interface CvExperience {
  title: string;
  organization?: string;
  url?: string;
  urlLabel?: string;
  period: string;
  bullets: readonly string[];
}

export interface CvEducation {
  credential: string;
  institution: string;
  period: string;
}

export interface CvVersion {
  slug: 'developpement' | 'gestion-vente' | 'ecommerce' | 'supramega' | 'development-en';
  label: string;
  role: string;
  path: string;
  pdfHref: string;
  profile: string;
  experiences: readonly CvExperience[];
  projects?: readonly CvExperience[];
  complementaryExperiences?: readonly CvExperience[];
  skills: readonly string[];
  education: readonly CvEducation[];
  languages: readonly string[];
}

const education = [
  {
    credential: 'AEC en conception et programmation de sites web',
    institution: 'Collège de Maisonneuve',
    period: '2020–2022',
  },
  {
    credential: 'Baccalauréat en design de l’environnement',
    institution: 'Université du Québec à Montréal',
    period: '2008–2011',
  },
] as const;

const educationEn = [
  {
    credential: 'AEC in Web Design and Programming',
    institution: 'Collège de Maisonneuve',
    period: '2020–2022',
  },
  {
    credential: "Bachelor's degree in Environmental Design",
    institution: 'Université du Québec à Montréal',
    period: '2008–2011',
  },
] as const;

export const cvVersions: readonly CvVersion[] = [
  {
    slug: 'developpement',
    label: 'Développement',
    role: 'Développeur web · WordPress et front-end',
    path: '/cv/',
    pdfHref: '/cv/paul-antoine-gauvreau-cv-developpeur.pdf',
    profile:
      'Développeur web avec plus de quatre ans d’expérience en agence et une formation universitaire en design. Je réalise des sites sur mesure avec WordPress, PHP, WooCommerce, Svelte et Craft CMS, de l’intégration de maquettes Figma à la mise en ligne. Mon parcours en UI/UX, en communication numérique et en gestion nourrit une approche attentive à la qualité, aux besoins du client et aux objectifs du projet.',
    experiences: [
      {
        title: 'Développeur front-end en agence',
        organization:
          'Atelier Deux Huit Huit (depuis 2025) · Les Prétentieux (2023–2025) · CHACHA communications (2022–2023)',
        period: 'Depuis 2022',
        bullets: [
          'Intégration de maquettes et de composants en HTML, TypeScript et Svelte avec Craft CMS headless et GraphQL. Développement sur mesure avec WordPress, WooCommerce, Shopify et Liquid.',
          'Animations avec GSAP et ScrollTrigger, transitions de page et collaboration avec designers et producteurs jusqu’à la mise en ligne.',
        ],
      },
    ],
    projects: [
      {
        title: 'Projet personnel · Roll Out',
        organization: 'PWA conçue et développée en autonomie',
        url: 'https://www.rolloutcycling.cc/',
        urlLabel: 'rolloutcycling.cc',
        period: 'Projet en cours',
        bullets: [
          'Conception UI et développement avec SvelteKit et Web Bluetooth pour connecter un vélo d’entraînement et suivre les séances.',
        ],
      },
    ],
    complementaryExperiences: [
      {
        title: 'Directeur de magasin',
        organization: 'Cycles Campus Verdun',
        period: '2017–2020',
        bullets: [
          'Gestion d’une équipe de 10 à 20 employés et des achats de produits : sélection, commandes et suivi des stocks.',
          'Dès 2017, conception UI et développement front-end du site transactionnel, de l’arborescence à la mise en ligne, en soutien aux ventes et à l’expérience client.',
          'Pilotage de l’image de marque et des communications : design graphique, infolettres, campagnes numériques et imprimées, contenu et SEO.',
        ],
      },
      {
        title: 'Designer indépendant',
        organization: 'Mandats en design, UI/UX et développement',
        period: 'Depuis 2011',
        bullets: [
          'Conception d’espaces commerciaux, de projets imprimés et d’interfaces UI/UX; développement de sites, de l’analyse des besoins à la livraison.',
          'Premier site transactionnel conçu et intégré en 2014 : direction artistique, UI et développement front-end.',
          'Gestion de la relation client, des concepts, des fournisseurs et des échéanciers tout au long du mandat.',
        ],
      },
    ],
    skills: [
      'HTML, CSS, JavaScript, TypeScript, Svelte, SvelteKit, Astro',
      'Craft CMS, GraphQL, WordPress, PHP, WooCommerce, Shopify, Liquid',
      'GSAP, ScrollTrigger, Swup, SCSS, Tailwind CSS',
      'Figma, Adobe Creative Suite, Git, GitHub, Vite',
    ],
    education,
    languages: ['Français — langue maternelle', 'Anglais — fonctionnel'],
  },
  {
    slug: 'gestion-vente',
    label: 'Gestion / vente',
    role: 'Gestion de projets · Vente',
    path: '/cv/gestion-vente/',
    pdfHref: '/cv/paul-antoine-gauvreau-cv-gestion-vente.pdf',
    profile:
      'Gestionnaire polyvalent issu du commerce de détail, du design et du développement web. Expérience en direction d’une équipe de 10 à 20 employés, en vente-conseil et en livraison de projets avec des clients, designers, producteurs et développeurs. À l’aise pour relier les besoins d’affaires, l’expérience client et l’exécution.',
    experiences: [
      {
        title: 'Directeur de magasin',
        organization: 'Cycles Campus Verdun',
        period: '2017–2020',
        bullets: [
          'Direction des opérations quotidiennes, supervision d’une équipe de 10 à 20 employés et gestion des achats de produits, des commandes et des stocks.',
          'Dès 2017, conception UI et développement front-end du site transactionnel; création de l’identité visuelle, des infolettres, des imprimés et des espaces commerciaux.',
        ],
      },
      {
        title: 'Développeur front-end en agence',
        organization:
          'Atelier Deux Huit Huit · Les Prétentieux · CHACHA communications',
        period: 'Depuis 2022',
        bullets: [
          'Coordination quotidienne avec designers et producteurs pour clarifier les besoins, valider les livrables et mener les projets jusqu’à leur mise en ligne.',
          'Réalisation de sites sur mesure pour des organisations de services, de commerce et d’éducation.',
        ],
      },
      {
        title: 'Représentant et assistant-directeur',
        organization: 'Bell Mobilité',
        period: '2006–2012',
        bullets: [
          'Vente-conseil, service à la clientèle et soutien aux opérations du commerce.',
        ],
      },
      {
        title: 'Designer indépendant',
        period: 'Depuis 2011',
        bullets: [
          'Gestion de mandats en design d’espace et imprimé, UI/UX et développement; premier site transactionnel conçu et intégré en 2014.',
        ],
      },
    ],
    skills: [
      'Gestion d’équipe et opérations de commerce de détail',
      'Vente-conseil, service à la clientèle et communication',
      'Coordination de projets, suivi de production et validation de livrables',
      'Figma, Adobe Creative Suite, outils web et commerce électronique',
    ],
    education,
    languages: ['Français — langue maternelle', 'Anglais — fonctionnel'],
  },
  {
    slug: 'ecommerce',
    label: 'E-commerce',
    role: 'Responsable e-commerce · Gestion de projets',
    path: '/cv/ecommerce/',
    pdfHref: '/cv/paul-antoine-gauvreau-cv-ecommerce.pdf',
    profile:
      'Profil hybride en commerce de détail, design et développement web. Expérience en gestion des opérations d’un magasin et de son site transactionnel, achats, stocks, campagnes numériques, SEO et infolettres. Depuis 2022, je développe et maintiens des interfaces en agence avec Craft CMS, Shopify, WooCommerce et WordPress.',
    experiences: [
      {
        title: 'Directeur de magasin',
        organization: 'Cycles Campus Verdun',
        period: '2017–2020',
        bullets: [
          'Direction des opérations quotidiennes et supervision d’une équipe de 10 à 20 employés.',
          'Gestion des achats, des commandes et des stocks dans Acomba (ERP), relié au site transactionnel par Workstand.',
          'Participation aux campagnes Google Ads et Facebook Ads, au suivi des ventes en ligne et des sources de trafic, au SEO et aux infolettres.',
          'Dès 2017, conception UI et développement front-end du site transactionnel; création de l’identité visuelle, des imprimés et des espaces commerciaux.',
        ],
      },
      {
        title: 'Développeur front-end en agence',
        organization:
          'Atelier Deux Huit Huit · Les Prétentieux · CHACHA communications',
        period: 'Depuis 2022',
        bullets: [
          'Développement et intégration avec Craft CMS, Shopify, WooCommerce et WordPress; gestion de contenu, maintenance et mises en ligne.',
          'Tests des interfaces, formulaires et parcours transactionnels, documentation des problèmes et coordination des correctifs avec designers, producteurs et développeurs.',
        ],
      },
      {
        title: 'Designer indépendant',
        organization: 'Mandats en design, UI/UX et développement',
        period: 'Depuis 2011',
        bullets: [
          'Gestion de projets d’espace et imprimés, d’UI/UX et de développement; premier site transactionnel conçu et intégré en 2014.',
        ],
      },
    ],
    skills: [
      'E-commerce : Craft CMS, Shopify, WooCommerce, WordPress, HTML et CSS',
      'Acquisition et contenu : SEO, Google Ads, Meta Ads et infolettres',
      'Opérations : Acomba (ERP), Workstand, achats, commandes et stocks',
      'Coordination de projets, suivi des ventes, sources de trafic et expérience client',
    ],
    education,
    languages: ['Français — langue maternelle', 'Anglais — fonctionnel'],
  },
  {
    slug: 'supramega',
    label: 'Projets numériques',
    role: 'Chargé de projets numériques',
    path: '/cv/supramega/',
    pdfHref: '/cv/paul-antoine-gauvreau-cv-charge-projets-numeriques.pdf',
    profile:
      'Professionnel du numérique avec plus de quatre ans d’expérience en agence, une formation en développement web et un baccalauréat en design. J’allie compréhension technique, sens du client et rigueur de production pour faire avancer des projets web, coordonner les intervenants, valider les livrables et soutenir les mises en ligne.',
    experiences: [
      {
        title: 'Développeur front-end en agence',
        organization:
          'Atelier Deux Huit Huit (depuis 2025) · Les Prétentieux (2023–2025) · CHACHA communications (2022–2023)',
        period: 'Depuis 2022',
        bullets: [
          'Collaboration quotidienne avec producteurs, designers et développeurs pour clarifier les besoins, organiser le travail et livrer plusieurs projets web en parallèle, avec Slack et Notion chez Atelier Deux Huit Huit.',
          'Intégration de maquettes Figma, de contenus et de composants avec Craft CMS, WordPress, WooCommerce et Shopify; accompagnement des projets jusqu’à la mise en ligne.',
          'QA des interfaces, formulaires et parcours transactionnels; documentation des problèmes, coordination des correctifs et validation de la qualité des livrables.',
        ],
      },
      {
        title: 'Directeur de magasin',
        organization: 'Cycles Campus Verdun',
        period: '2017–2020',
        bullets: [
          'Direction des opérations quotidiennes, organisation des priorités et supervision d’une équipe de 10 à 20 employés.',
          'Gestion des achats, commandes et stocks; coordination avec les fournisseurs et suivi du site transactionnel relié à l’ERP Acomba.',
          'Dès 2017, conception UI et développement front-end du site transactionnel; pilotage du contenu, des infolettres, des campagnes numériques et imprimées, de l’identité visuelle et du SEO.',
        ],
      },
      {
        title: 'Designer indépendant',
        organization: 'Mandats en design, UI/UX et développement',
        period: 'Depuis 2011',
        bullets: [
          'Gestion de mandats d’espace et imprimés, d’UI/UX et de développement; premier site transactionnel conçu et intégré en 2014.',
        ],
      },
    ],
    skills: [
      'Gestion de projets web : planification, suivi de production, coordination et mise en ligne',
      'Assurance qualité : tests d’interfaces, formulaires, parcours et suivi des correctifs',
      'Web et contenu : WordPress, Shopify, Craft CMS, HTML, CSS, JavaScript, infolettres et SEO',
      'Collaboration : Slack depuis cinq ans, intégrations Git–Slack, Notion, Figma et Git',
    ],
    education,
    languages: [
      'Français — langue maternelle',
      'Anglais — utilisé en contexte professionnel',
    ],
  },
] as const;

export const developmentCv = cvVersions[0];
export const managementSalesCv = cvVersions[1];
export const ecommerceCv = cvVersions[2];
export const supramegaCv = cvVersions[3];

export const developmentCvEn: CvVersion = {
  slug: 'development-en',
  label: 'Development',
  role: 'Front-end developer',
  path: '/en/cv/',
  pdfHref: '/cv/paul-antoine-gauvreau-frontend-developer-resume.pdf',
  profile:
    'Front-end developer with more than four years of agency experience and a university degree in design. I build websites and interfaces with Svelte, Craft CMS, WordPress and Shopify, from Figma implementation and animation to launch. My background in design and digital communications supports an approach focused on visual quality, user experience and project goals.',
  experiences: [
    {
      title: 'Agency front-end developer',
      organization:
        'Atelier Deux Huit Huit (since 2025) · Les Prétentieux (2023–2025) · CHACHA communications (2022–2023)',
      period: 'Since 2022',
      bullets: [
        'Implementation of designs and components in HTML, TypeScript and Svelte with headless Craft CMS and GraphQL. Custom development with WordPress, WooCommerce, Shopify and Liquid.',
        'Animations with GSAP and ScrollTrigger, page transitions, and collaboration with designers and producers through launch.',
      ],
    },
  ],
  projects: [
    {
      title: 'Personal project · Roll Out',
      organization: 'PWA designed and developed independently',
      url: 'https://www.rolloutcycling.cc/',
      urlLabel: 'rolloutcycling.cc',
      period: 'Ongoing project',
      bullets: [
        'UI design and development with SvelteKit and Web Bluetooth to connect an indoor trainer and track workouts.',
      ],
    },
  ],
  complementaryExperiences: [
    {
      title: 'Store manager',
      organization: 'Cycles Campus Verdun',
      period: '2017–2020',
      bullets: [
        'Management of a team of 10 to 20 employees and product purchasing, including selection, orders and inventory tracking.',
        'Starting in 2017, UI design and front-end development of the transactional website, from information architecture through launch, supporting sales and the customer experience.',
        'Brand and communications management, including graphic design, newsletters, digital and print campaigns, content and SEO.',
      ],
    },
    {
      title: 'Independent designer',
      organization: 'Design, UI/UX and development projects',
      period: 'Since 2011',
      bullets: [
        'Design of commercial spaces, print projects and UI/UX interfaces; website development from needs analysis through delivery.',
        'First transactional website designed and implemented in 2014, including art direction, UI and front-end development.',
        'Management of client relationships, concepts, suppliers and schedules throughout each project.',
      ],
    },
  ],
  skills: [
    'HTML, CSS, JavaScript, TypeScript, Svelte, SvelteKit, Astro',
    'Craft CMS, GraphQL, WordPress, PHP, WooCommerce, Shopify, Liquid',
    'GSAP, ScrollTrigger, Swup, SCSS, Tailwind CSS',
    'Figma, Adobe Creative Suite, Git, GitHub, Vite',
  ],
  education: educationEn,
  languages: ['French — Native language', 'English — Working proficiency'],
};
