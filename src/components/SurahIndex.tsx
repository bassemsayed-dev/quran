import React from 'react';
import {digits, displayName, verseCount} from '../lib/arabic';
import type {Surah} from '../lib/types';

interface SurahIndexProps {
  /** Surahs matching the current search query. */
  surahs: Surah[];
  /** Total surah count, shown beside the heading. */
  total: number;
  query: string;
  /** Number of the surah currently open in the reader. */
  selected: number;
  onQueryChange: (value: string) => void;
  onSelect: (id: number) => void;
}

/** Searchable index of all 114 surahs. */
export function SurahIndex({surahs, total, query, selected, onQueryChange, onSelect}: SurahIndexProps) {
  return (
    <aside className="qr-index">
      <h2>فهرس السور <span>{digits(total)}</span></h2>
      <label className="qr-search">
        <span>ابحث عن سورة</span>
        <input type="search" value={query} onChange={(e) => onQueryChange(e.target.value)} placeholder="اسم السورة أو رقمها" />
      </label>
      <nav className="qr-surahs" aria-label="سور القرآن">
        {surahs.map((s) => (
          <button
            type="button"
            key={s.number}
            className={'qr-surah ' + (selected === s.number ? 'qr-selected' : '')}
            onClick={() => onSelect(s.number)}
            aria-current={selected === s.number ? 'true' : undefined}
          >
            <span className="qr-surah-number">{digits(s.number)}</span>
            <span className="qr-surah-name">{displayName(s.name).replace(/^سورة\s+/, '')}</span>
            <span className="qr-count">{verseCount(s.ayahs.length)}</span>
          </button>
        ))}
        {surahs.length === 0 && <p role="status">لا توجد سورة بهذا الاسم. جرّب اسمًا آخر.</p>}
      </nav>
    </aside>
  );
}
