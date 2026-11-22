import React from 'react';
import {digits} from '../lib/arabic';
import {RECITER_IDS, RECITER_NAMES} from '../lib/reciters';
import type {Recitation} from '../hooks/useRecitation';

interface ControlsProps {
  recitation: Recitation;
  font: number;
  onFontChange: React.Dispatch<React.SetStateAction<number>>;
  jump: string;
  jumpError: string;
  onJumpChange: (value: string) => void;
  onJumpSubmit: () => void;
}

const FONT_MIN = 24;
const FONT_MAX = 42;
const FONT_STEP = 2;

/** Reciter picker, continuous playback, ayah jump, and font size controls. */
export function Controls({recitation, font, onFontChange, jump, jumpError, onJumpChange, onJumpSubmit}: ControlsProps) {
  const {reciter, active, playing, continuous} = recitation;
  return (
    <section className="qr-controls" aria-label="إعدادات القراءة والتلاوة">
      <div>
        <span className="qr-label">القارئ</span>
        <div className="qr-reciters">
          {RECITER_IDS.map((r) => (
            <button
              type="button"
              aria-pressed={reciter === r}
              key={r}
              className={reciter === r ? 'qr-reciter-active' : ''}
              onClick={() => recitation.changeReciter(r)}
            >
              {RECITER_NAMES[r]}
            </button>
          ))}
        </div>
      </div>
      <div className="qr-tools">
        <button
          type="button"
          className="qr-primary"
          onClick={() => {
            if (playing && continuous) recitation.pause();
            else void recitation.startOrResume(active || 1, true);
          }}
        >
          {playing && continuous ? 'إيقاف مؤقت' : active && recitation.canResume(active) ? '▷ استئناف متتابع' : '▷ استماع متتابع'}
        </button>
        <label className="qr-jump">الآية<input
            aria-label="رقم الآية"
            inputMode="numeric"
            aria-invalid={!!jumpError}
            aria-describedby={jumpError ? 'qr-jump-error' : undefined}
            value={jump}
            onChange={(e) => onJumpChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onJumpSubmit();
            }}
          /><button type="button" onClick={onJumpSubmit}>انتقل</button></label>
        <div className="qr-font" aria-label="حجم الخط">
          <button type="button" aria-label="تصغير خط الآيات" disabled={font <= FONT_MIN} onClick={() => onFontChange((f) => Math.max(FONT_MIN, f - FONT_STEP))}>
            أ−
          </button>
          <button type="button" aria-label="تكبير خط الآيات" disabled={font >= FONT_MAX} onClick={() => onFontChange((f) => Math.min(FONT_MAX, f + FONT_STEP))}>
            أ+
          </button>
        </div>
      </div>
      {jumpError && (
        <p id="qr-jump-error" className="qr-status" role="alert">
          {jumpError}
        </p>
      )}
      <p className="qr-player-note">{active ? `الآية ${digits(active)} · ${RECITER_NAMES[reciter]}` : 'اختر آية للاستماع، أو شغّل التلاوة المتتابعة.'}</p>
      <audio ref={recitation.audio} controls={active > 0} dir="ltr" preload="none" {...recitation.audioProps} />
      <p className="qr-status" role="status">{recitation.status}</p>
    </section>
  );
}
