/**
 * Contenu du site — identité et informations officielles d'Amour Solidarité Mondial.
 * Les données administratives proviennent du référentiel officiel (RNA, Journal officiel, Annuaire des Entreprises).
 */

export const siteConfig = {
  name: 'Amour Solidarité Mondial',

  tagline:
    'Des actions concrètes de solidarité, en France et dans le monde',

  description:
    "Amour Solidarité Mondial mène des actions humanitaires et sociales en France et à l’étranger : aide aux personnes en détresse ou en situation de vulnérabilité, collectes de fonds, et soutien financier, matériel ou administratif aux familles et aux communautés en difficulté.",

  trustCopy:
    'Ensemble, nous accompagnons les personnes et les communautés les plus vulnérables vers le soutien et les opportunités dont elles ont besoin.',

  donorsCaption:
    'Des actions engagées au plus près des bénéficiaires, en France et à l’étranger',

  contact: {
    // À confirmer : coordonnées officielles de l'association.
    email: 'contact@amour-solidarite-mondial.fr',
    telephone: '+33 (0)3 29 00 00 00',
  },

  nav: [
    { label: 'À propos', href: '#about' },
    { label: 'Campagnes', href: '#campaigns' },
    { label: 'Notre mission', href: '#mission' },
    { label: 'Contacts', href: '#contacts' },
  ],

  donationAmounts: [25, 50, 100],

  /** Informations officielles de l'association */
  official: {
    rna: 'W883006316',
    announcement: 'N°2606 88',
    createdAt: '26 novembre 2025',
    publishedAt: '9 décembre 2025',
    legalForm: 'Association déclarée',
    address: '10 appartement, allée des Épinettes, 88480 Étival-Clairefontaine',
    naf: '88.99B',
    activity: 'Action sociale sans hébergement',
  },

  /** Objectifs de l'association (objet social) */
  objectives: [
    {
      title: 'Actions humanitaires et sociales',
      detail:
        'Mener des actions humanitaires et sociales en France et à l’étranger.',
    },
    {
      title: 'Aide aux personnes vulnérables',
      detail:
        'Venir en aide aux personnes en détresse ou en situation de vulnérabilité.',
    },
    {
      title: 'Cagnottes et collectes',
      detail:
        'Organiser des cagnottes et collectes de fonds pour soutenir les bénéficiaires en difficulté.',
    },
    {
      title: 'Soutien financier, matériel et administratif',
      detail:
        'Apporter un soutien financier, matériel ou administratif aux familles, personnes malades, démunies ou victimes de crises.',
    },
    {
      title: 'Solidarité internationale',
      detail:
        'Développer des actions de solidarité internationale, notamment envers les personnes résidant à l’étranger.',
    },
  ],
};

export const campaigns = [
  {
    id: 1,
    title: 'Cagnotte d’urgence pour les familles en difficulté',
    image:
      'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    title: 'Soutien matériel et alimentaire pour les communautés fragiles',
    image:
      'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    title: 'Solidarité internationale : accompagnement des personnes vulnérables',
    image:
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80',
  },
];

export const donorAvatars = [
  'https://cdn.jiro.build/Jahid/Extra/Img/avater%2001.png',
  'https://cdn.jiro.build/Jahid/Extra/Img/avater%2002.png',
  'https://cdn.jiro.build/Jahid/Extra/Img/avater%2003.png',
  'https://cdn.jiro.build/Jahid/Extra/Img/avater%2004.png',
];

export const heroVideo =
  'https://cdn.jiro.build/Giniya/All%20Images/giniya%20header%20bg.mp4';
