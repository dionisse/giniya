/**
 * Programmes de collecte partagés entre la page /campagnes et la section
 * Campagnes du site public. Garder les données uniques ici évite les
 * divergences entre les deux affichages.
 */

export type CampaignCategory =
  | 'environment'
  | 'education'
  | 'water'
  | 'health'
  | 'solidarity';

export interface Campaign {
  id: number;
  name: string;
  category: CampaignCategory;
  role: string;
  image: string;
  quote: string;
  description: string;
  raised: number;
  goal: number;
  supporters: number;
  daysLeft: number;
  date: string;
  mentor: string;
  cta: string;
  featured: boolean;
}

export const CAMPAIGNS: Campaign[] = [
  {
    id: 1,
    name: 'FORÊT VERT — REBOISEMENT',
    category: 'environment',
    role: "Campagne de plantation",
    image:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    quote:
      "REPLANTANT DES FORÊTS COMMUNAUTAIRES POUR RESTAURER LA BIODIVERSITÉ ET COMBATTRENT LE DÉRÉGLAGE CLIMATIQUE.",
    description:
      "Replantons des forêts communautaires avec les populations locales : restauration de la biodiversité, création d'un patrimoine vert durable et éducation à l'écologie. Chaque arbre planté est suivi et garanti sur 3 ans.",
    raised: 42500,
    goal: 60000,
    supporters: 284,
    daysLeft: 21,
    date: '12 mars 2026',
    mentor: 'Camille Laurent',
    cta: 'Soutenir le programme',
    featured: false,
  },
  {
    id: 2,
    name: 'ÉCOLES DU SOLEIL',
    category: 'education',
    role: "Campagne de scolarisation",
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
    quote:
      "CONSTRUIRE ET ÉQUIPER DES ÉCOLES DANS LES RÉGIONS ISOLÉES POUR OFFRI UN ACCÈS ÉQUITABLE À L'ÉDUCATION.",
    description:
      "Construction et équipement d'écoles dans les zones isolées : salles de classe, matériel pédagogique et suivi des élèves. L'éducation est le premier levier de sortie de précarité pour les enfants.",
    raised: 28800,
    goal: 45000,
    supporters: 197,
    daysLeft: 34,
    date: '4 février 2026',
    mentor: 'Kofi Mensah',
    cta: 'Soutenir le programme',
    featured: false,
  },
  {
    id: 3,
    name: 'EAU POTABLE VILLAGES',
    category: 'water',
    role: "Campagne d'accès à l'eau",
    image:
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1200&q=80',
    quote:
      "INSTALLATION DE SYSTÈMES D'EAU POTABLE DANS LES VILLAGES ÉLOIGNÉS POUR ÉLIMINE RAUNE L'EAU INDÉSIRABLE.",
    description:
      "Installation de points d'eau et de systèmes de filtration dans les villages éloignés : accès durable à une eau potable, santé publique et réduction des maladies liées à l'eau. Objectif : 20 000 personnes servies.",
    raised: 61000,
    goal: 60000,
    supporters: 412,
    daysLeft: 12,
    date: '20 janvier 2026',
    mentor: 'Amina Diop',
    cta: 'Soutenir le programme',
    featured: true,
  },
  {
    id: 4,
    name: 'CLINIQUES MOBILES',
    category: 'health',
    role: "Campagne de santé",
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&w=1200&q=80',
    quote:
      "DÉPLACEMENT DE CLINIQUES MOBILES POUR AMENER DES SOINS DE SANTÉ GRATUITS AU CŒUR DES COMMUNAUTÉS.",
    description:
      "Déploiement de cliniques mobiles pour apporter des soins de santé gratuits dans les communautés défavorisées : consultations, vaccinations et suivi médical. La santé est un droit fondamental, sans exception.",
    raised: 12400,
    goal: 50000,
    supporters: 88,
    daysLeft: 40,
    date: '15 avril 2026',
    mentor: 'David Okoye',
    cta: 'Soutenir le programme',
    featured: false,
  },
  {
    id: 5,
    name: "CAGNOTTE D'URGENCE — QUINTO",
    category: 'health',
    role: "Collecte d'urgence médicale",
    image: '/images/campaigns/quinto-medical.jpg',
    quote: 'URGENCE MÉDICALE — QUINTO',
    description:
      "Quinto souffre de douleurs persistantes en Équateur et n'a plus les moyens de financer ses soins. L'association Amour Solidarité Mondial gère directement cette collecte en toute transparence pour couvrir ses examens, ses traitements et soulager son quotidien. Chaque geste compte.",
    raised: 8200,
    goal: 15000,
    supporters: 143,
    daysLeft: 18,
    date: '8 novembre 2026',
    mentor: 'Amour Solidarité Mondial',
    cta: 'Faire un don maintenant',
    featured: false,
  },
  {
    id: 6,
    name: 'URGENCE HIVER — FAMILLES EN DIFFICULTÉ',
    category: 'solidarity',
    role: 'Collecte générale',
    image: '/images/campaigns/hiver-familles.jpg',
    quote: 'SOLIDARITÉ HIVER — AIDE AUX FAMILLES',
    description:
      "L'hiver approche et des milliers de familles peinent à se nourrir et à se protéger du froid. Aujourd'hui, votre don permet à Amour Solidarité Mondial de fournir une aide alimentaire et des produits de première nécessité aux foyers en situation d'urgence.",
    raised: 34600,
    goal: 50000,
    supporters: 268,
    daysLeft: 25,
    date: '18 novembre 2026',
    mentor: 'Amour Solidarité Mondial',
    cta: 'Aider maintenant',
    featured: false,
  },
  {
    id: 7,
    name: "FÊTES DE FIN D'ANNÉE — ORPHELINS",
    category: 'solidarity',
    role: 'Collecte générale',
    image: '/images/campaigns/noel-orphelins.jpg',
    quote: 'NOËL SOLIDAIRE — ENFANTS & ORPHELINS',
    description:
      "À l'approche des fêtes de fin d'année, mobilisons-nous pour les enfants privés de famille. Votre contribution offre des repas festifs, des vêtements et un soutien concret aux orphelins à travers le monde.",
    raised: 19800,
    goal: 40000,
    supporters: 176,
    daysLeft: 30,
    date: '22 novembre 2026',
    mentor: 'Amour Solidarité Mondial',
    cta: 'Offrir un soutien',
    featured: false,
  },
  {
    id: 8,
    name: "CAGNONTE D'URGENCE — FAMILLES",
    category: 'solidarity',
    role: "Collecte d'urgence",
    image:
      'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1200&q=80',
    quote: "AIDE D'URGENCE — FAMILLES EN DIFFICULTÉ",
    description:
      "Soutenir concrètement les familles en difficulté grâce à une aide financière d'urgence, des dons matériels et un accompagnement au quotidien.",
    raised: 45300,
    goal: 60000,
    supporters: 320,
    daysLeft: 15,
    date: '10 novembre 2026',
    mentor: 'Amour Solidarité Mondial',
    cta: 'Soutenir le programme',
    featured: false,
  },
  {
    id: 9,
    name: 'SOUTIEN MATÉRIEL ET ALIMENTAIRE',
    category: 'solidarity',
    role: 'Collecte générale',
    image:
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    quote: 'SOLIDARITÉ MATÉRIELLE — COMMUNAUTÉS FRAGILES',
    description:
      'Apporter une aide matérielle et alimentaire aux communautés les plus fragiles, en France et à l’étranger, pour répondre aux besoins essentiels.',
    raised: 218500,
    goal: 250000,
    supporters: 540,
    daysLeft: 20,
    date: '5 novembre 2026',
    mentor: 'Amour Solidarité Mondial',
    cta: 'Soutenir le programme',
    featured: false,
  },
  {
    id: 10,
    name: 'SOLIDARITÉ INTERNATIONALE',
    category: 'solidarity',
    role: 'Collecte générale',
    image:
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80',
    quote: 'ACCOMPAGNEMENT — PERSONNES VULNÉRABLES',
    description:
      'Accompagner les personnes vulnérables dans nos zones d’intervention internationale par un soutien durable, des actions de solidarité et un appui concret.',
    raised: 218500,
    goal: 250000,
    supporters: 410,
    daysLeft: 28,
    date: '2 novembre 2026',
    mentor: 'Amour Solidarité Mondial',
    cta: 'Soutenir le programme',
    featured: false,
  },
];
