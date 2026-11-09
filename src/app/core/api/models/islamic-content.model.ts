export type IslamicContentType = 'hadith' | 'dua';

export interface IslamicContent {
    type: IslamicContentType;
    
    arabic: string;
    english: string;

    transliteration?: string;
    reference: string;
} 