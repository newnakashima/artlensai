export type Language = 'en' | 'ja';

export interface LocalizedString {
  en: string;
  ja: string;
}

export interface Painting {
  id: string;
  title: LocalizedString;
  artist: LocalizedString;
  year: string;
  imageUrl: string;
  thumbnailUrl: string;
  dimensions?: string;
  medium?: LocalizedString;
  location?: LocalizedString;
}

export interface AnalysisSection {
  title: string;
  content: string;
}

export interface PaintingAnalysis {
  historicalContext: string;
  artisticStyle: string;
  symbolism: string;
  funFact: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}