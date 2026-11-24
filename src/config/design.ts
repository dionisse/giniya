/**
 * Design tokens — source unique de vérité pour le langage visuel du site.
 * Les valeurs sont volontairement identiques à l'implémentation initiale :
 * cette phase centralise les constantes sans modifier le rendu.
 */

export const designTokens = {
  colors: {
    /** Vert de marque — fonds principaux, accents, texte sur crème */
    brand: '#115334',
    /** Vert assombri — états de survol/pression des surfaces pleines */
    brandDeep: '#0E4630',
    /** Accent chaud — mélange avec le vert pour les touches d'attraction */
    accent: '#FA4E2B',
    /** Crème — surface principale (cartes, boutons, texte sur vert) */
    cream: '#F9F4EC',
    /** Crème claire — champs de saisie, surfaces légères sur crème */
    creamSoft: '#FDFBF2',
    /** Noir profond — calques d'ombre de modale */
    dark: '#010D08',
    /** Texte sur fond crème */
    ink: '#115334',
    onBrand: '#F9F4EC',
    /** États d'erreur (cohérents avec text-red-700 / bg-red-50 / border-red-200) */
    errorFg: '#B3261E',
    errorBg: '#FDECEA',
    errorBorder: '#F5C6C2',
  },
  easing: {
    /** Easing signature utilisé par toutes les animations du site */
    awwwards: [0.22, 1, 0.36, 1] as const,
    /** Easing des interactions au survol */
    awwwardsHover: [0.16, 1, 0.3, 1] as const,
  },
  radius: {
    sm: '8px',
    md: '10px',
    lg: '12px',
  },
  fonts: {
    /** Police de titres */
    display: "'Averia Serif Libre', serif",
    /** Police de corps */
    body: "'Instrument Sans', sans-serif",
  },
} as const;

export const COLORS = designTokens.colors;
export const AWWWARDS_EASE = designTokens.easing.awwwards;
export const AWWWARDS_HOVER_EASE = designTokens.easing.awwwardsHover;
