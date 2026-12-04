import React, {useEffect, useRef} from 'react';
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
  const ref = useRef<HTMLElement>(null);
  const following = active && playing;

  // Keep the ayah being recited in view as playback moves from one ayah to the next.
  useEffect(() => {
    if (!following) return;
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    ref.current?.scrollIntoView({behavior: calm ? 'auto' : 'smooth', block: 'center'});
  }, [following]);

  return (
    <article ref={ref} id={'ayah-' + a.n} className={'qr-ayah ' + (active ? 'qr-ayah-active' : '')}>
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
