export type ProductionCategory = 'Web novela' | 'Web série' | 'Especial';

export type ProductionStatus = 'Finalizada' | 'Estreia dia 11 de Janeiro' | 'Em Breve';

export type UnitType = 'capítulos' | 'episódios';

export interface ChapterEpisode {
  number: number;
  label: string; // e.g. "Capítulo 01" or "Episódio 01"
  slug: string;  // e.g. "capitulo-01" or "episodio-01"
  title?: string;
  summary?: string;
  content?: string;
  pdfPages?: string[];
  pdfUrl?: string;
  videoUrl?: string;
  audioUrl?: string;
  audioDurationSeconds?: number;
  readingTimeMinutes?: number;
}

export interface WebProduction {
  id: string;
  title: string;
  slug: string;
  author: string;
  category: ProductionCategory;
  unitType: UnitType;
  totalUnits: number;
  status: ProductionStatus;
  synopsis: string;
  coverImage?: string; // path or URL to official cover
  featured?: boolean;
  highlightOrder?: number;
  episodes: ChapterEpisode[];
  releaseYear?: string;
  ageRating?: 'L' | '10' | '12' | '14' | '16' | '18';
  ratingDescriptors?: string[];
}

export interface Author {
  id: string;
  name: string;
  slug: string;
  bio?: string;
  photoUrl?: string;
}

export type ViewMode =
  | { type: 'home' }
  | { type: 'catalog'; category?: ProductionCategory }
  | { type: 'categories' }
  | { type: 'production'; slug: string }
  | { type: 'chapter'; productionSlug: string; chapterSlug: string }
  | { type: 'authors' }
  | { type: 'author'; authorSlug: string }
  | { type: 'about' }
  | { type: 'contact' }
  | { type: 'submit-project' }
  | { type: 'configuracoes' };
