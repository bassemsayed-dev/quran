import React from 'react';
import {digits} from '../lib/arabic';
import type {Ayah as AyahData} from '../lib/types';

interface AyahProps {
  ayah: AyahData;
  /** Opening basmala shown separately, removed from the first ayah's text. */
  basmala: string;
  active: boolean;
  playing: boolean;
  /** True when the loaded track matches this ayah, so it can resume in place. */
  canResume: boolean;
  tafsirOpen: boolean;
  font: number;
  onTogglePlay: () => void;
  onToggleTafsir: () => void;
}

/** One ayah with its playback and tafsir controls. */
export function Ayah({ayah: a, basmala, active, playing, canResume, tafsirOpen, font, onTogglePlay, onToggleTafsir}: AyahProps) {
  return (
    <article id={'ayah-' + a.n} className={'qr-ayah ' + (active ? 'qr-ayah-active' : '')}>
      <div className="qr-ayah-top">
        <span className="qr-verse-num">{digits(a.n)}</span>
        <div className="qr-ayah-actions">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={`${active && playing ? 'إيقاف مؤقت' : active && canResume ? 'استئناف' : 'استماع إلى'} الآية ${digits(a.n)}`}
          >
            {active && playing ? 'Ⅱ إيقاف مؤقت' : active && canResume ? '▷ استئناف' : '▷ استماع'}
          </button>
          <button type="button" aria-expanded={tafsirOpen} aria-controls={'tafsir-' + a.n} onClick={onToggleTafsir}>
            {tafsirOpen ? 'إخفاء التفسير' : 'التفسير'}
          </button>
        </div>
      </div>
      <p className="qr-quran-text" style={{fontSize: font}}>{a.n === 1 && basmala ? a.text.slice(basmala.length).trimStart() : a.text}</p>
      {tafsirOpen && (
        <div className="qr-tafsir" id={'tafsir-' + a.n}>
          <h3>التفسير الميسّر</h3>
          <p>{a.tafsir}</p>
        </div>
      )}
    </article>
  );
}
