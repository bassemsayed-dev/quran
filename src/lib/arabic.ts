/**
 * Arabic text and numeral helpers shared across the reader.
 * Search and display helpers normalize only copies; the stored Quran
 * text is never altered.
 */

/** Format a number with Eastern Arabic digits and no thousands separators. */
export const digits = (n: number): string => n.toLocaleString('ar-EG', {useGrouping: false});

/**
 * Display label for a surah name: remove tatweel, vowel marks and Quranic
 * annotation signs, and turn ٱ (U+0671) into ا. Letters such as آ and أ
 * are preserved.
 */
export const displayName = (name: string): string =>
  name
    .normalize('NFC')
    .replace(/[ـً-ٰٟۖ-ۭ]/g, '')
    .replace(/ٱ/g, 'ا')
    .replace(/\s+/g, ' ')
    .trim();

/** Plural-aware ayah count label, for example "٧ آيات" or "٢٨٦ آية". */
export const verseCount = (n: number): string => `${digits(n)} ${n >= 3 && n <= 10 ? 'آيات' : 'آية'}`;

/**
 * Loose normalization for search matching: drop diacritics and the BOM,
 * and unify alef and yaa forms so common spellings still match.
 */
export const normalize = (s: string): string =>
  s
    .normalize('NFD')
    .replace(/[ً-ٰٟۖ-ۭ﻿]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي');

const EASTERN_DIGITS = '٠١٢٣٤٥٦٧٨٩';

/** Parse the jump-to-ayah field, accepting Western (0-9) and Eastern Arabic (٠-٩) digits. */
export const parseAyahNumber = (input: string): number =>
  Number(input.replace(/[٠-٩]/g, (d) => String(EASTERN_DIGITS.indexOf(d))));
