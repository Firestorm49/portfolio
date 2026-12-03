export type FeatureGroup = {
  title: string;
  items: string[];
};

export type SubComponent = {
  name: string;
  summary: string;
  details: string[];
  tags?: string[];
};

/** Home page sections, in display order. */
export const CATEGORIES = [
  'Plateforme de jeux LagRift',
  'Applications métier & web',
  'Outils de bureau',
  'IA & création',
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Project = {
  id: string;
  name: string;
  tagline: string;
  /** Longer intro shown at the top of the detail page. */
  description: string;
  /** Short label used on the card, e.g. "Application de bureau". */
  kind: string;
  status: 'En développement actif' | 'Fonctionnel' | 'Stable' | 'Prototype' | 'Contribution open source';
  /** Section of the home page the project is listed in. */
  category: Category;
  year: string;
  platforms: string[];
  stack: string[];
  accent: string;
  repo?: string;
  /** Bullet points that make the project stand out — shown as the card summary. */
  highlights: string[];
  featureGroups: FeatureGroup[];
  /** Technical notes: architecture, hard problems solved. */
  technical: string[];
  /** Sub-components (used by Sigma for its extensions). */
  /** Écrans réels ; un écran sans `src` est un emplacement à fournir. */
  captures?: Capture[];
  /** Couches de l'architecture, du haut (interface) vers le bas (livraison). */
  couches?: Couche[];
  subComponents?: {
    title: string;
    intro: string;
    items: SubComponent[];
  };
};

export type Capture = { src: string; legende: string; format?: 'bureau' | 'telephone' };

export type Couche = { nom: string; techno: string; role: string };

export type Etape = { periode: string; poste: string; lieu: string; resume: string; techno?: string };
