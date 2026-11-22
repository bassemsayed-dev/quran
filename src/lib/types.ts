import type {Reciter} from './reciters';

/** One ayah as stored in data/quran.json. */
export interface Ayah {
  /** Global ayah id across the Quran (1-6236). */
  id: number;
  /** Ayah number within its surah. */
  n: number;
  /** Uthmani text, exactly as received from the source. */
  text: string;
  /** Al-Tafsir Al-Muyassar, exactly as received from the source. */
  tafsir: string;
  juz: number;
  page: number;
  /** Direct CDN audio per reciter, used by the standalone site. */
  audio: Record<Reciter, string>;
  /** CORS-enabled mirror per reciter, used by the hosted preview. */
  mirror: Record<Reciter, string>;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  revelationType: string;
  ayahs: Ayah[];
}
