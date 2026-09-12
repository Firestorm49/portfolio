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

export type Project = {
  id: string;
  name: string;
  tagline: string;
  /** Longer intro shown at the top of the detail page. */
  description: string;
  /** Short label used on the card, e.g. "Application de bureau". */
  kind: string;
  status: 'En développement actif' | 'Fonctionnel' | 'Stable';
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
  subComponents?: {
    title: string;
    intro: string;
    items: SubComponent[];
  };
};
