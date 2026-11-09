export interface HadithApiItem {
  id: string;
  collection: string;
  collection_name: string;
  hadithnumber: number;
  arabic: string;
  english: string;
  grade: string;
}

export interface HadithSearchResponse {
  success: boolean;
  service: string;

  data: {
    query: string;
    collection: string | null;
    limit: number;
    total_found: number;
    hadiths: HadithApiItem[];
  };
}

export interface DuaApiItem {
  id: number;
  category: string;
  title: string;
  arabic: string;
  transliteration: string;
  translation: string;
  source: string;
  repeat: number;
  reference: string;
  authenticity_note: string | null;
  same_as: number | null;
}

export interface DuaSearchResponse {
  success: boolean;
  service: string;

  data: {
    query: string;
    results_count: number;
    results: DuaApiItem[];
  };
}