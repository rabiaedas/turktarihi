export interface PeriodMapImage {
  src: string;
  alt: string;
  caption: string;
}

export interface PeriodSectionBullet {
  title: string;
  detail: string;
}

export interface PeriodSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: PeriodSectionBullet[];
  note?: string;
}

export interface PeriodInfobox {
  time_range: string;
  geography: string;
  capitals: string;
  key_figures: string[];
  turning_points: string[];
  states_or_cultures: string[];
  historical_note?: string;
  period_maps: PeriodMapImage[];
}

export interface PolityCardData {
  id: string;
  name: string;
  /** Varsa ana bayrak veya lider/dönem fotoğrafı (yoksa null -> uydurma SVG basılmaz) */
  flag_image: string | null;
  flag_caption?: string;
  /** İkinci bayrak veya ek dönem sancağı */
  secondary_flag_image?: string | null;
  secondary_flag_caption?: string;
  /** Varsa bu devlet/beyliğe ait harita */
  map_image?: string | null;
  map_caption?: string;
  /** İkinci harita (örn. Osmanlı Kuruluş başlangıç ve bitiş haritaları) */
  secondary_map_image?: string | null;
  secondary_map_caption?: string;
  dates: string;
  geography: string;
  capital: string;
  language: string;
  religion: string;
  rulers: string;
  currency: string;
  governance?: string;
  description: string[];
  achievements: string[];
  historical_note?: string;
}

export interface PolityGroupTable {
  note?: string;
  headers: string[];
  rows: string[][];
}

export interface PolityGroup {
  id: string;
  group_title?: string;
  group_subtitle?: string;
  summary_table?: PolityGroupTable;
  items: PolityCardData[];
}

export interface PeriodData {
  id: number;
  slug: string;
  short_title: string;
  full_title: string;
  date_range: string;
  is_parallel: boolean;
  grid_col_start: number;
  grid_col_end: number;
  sort_order: number;
  summary: string;
  cover_image: string | null;
  cover_caption?: string;
  infobox_json: PeriodInfobox;
  sections: PeriodSection[];
  content_md: string;
}
