/** The two reciters offered by the reader, in the order they appear. */
export const RECITER_NAMES = {
  minshawi: 'محمد صديق المنشاوي',
  husary: 'محمود خليل الحصري',
} as const;

export type Reciter = keyof typeof RECITER_NAMES;

export const RECITER_IDS = Object.keys(RECITER_NAMES) as Reciter[];
