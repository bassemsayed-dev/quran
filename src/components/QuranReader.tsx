import React, {useState} from 'react';
import quran from '../data/quran.json';
import {digits, displayName, normalize, parseAyahNumber, verseCount} from '../lib/arabic';
import {useRecitation} from '../hooks/useRecitation';
import {useTheme} from '../hooks/useTheme';
import type {Surah} from '../lib/types';
import {Ayah} from './Ayah';
import {Controls} from './Controls';
import {Footer} from './Footer';
import {Hero} from './Hero';
import {SurahIndex} from './SurahIndex';
import {ThemeBar} from './ThemeBar';
import {TopDedication} from './TopDedication';

// Re-exported for the hosted preview, which reuses this label normalization.
export {displayName} from '../lib/arabic';

const surahs = quran as Surah[];

interface QuranReaderProps {
  /** Hosted mode: the embedding app owns the theme and audio uses mirrors. */
  hosted?: boolean;
  theme?: string;
  onThemeChange?: (value: string) => void;
  themeReady?: boolean;
  themeMessage?: string;
}

export function QuranReader({hosted = false, theme: hostedTheme = 'light', onThemeChange, themeReady = true, themeMessage = ''}: QuranReaderProps) {
  const {theme, storageMessage, changeTheme} = useTheme({hosted, hostedTheme, onThemeChange, themeReady});
  const [surah, setSurah] = useState(1);
  const [query, setQuery] = useState('');
  /** Ayah numbers whose tafsir is expanded. */
  const [opened, setOpened] = useState<number[]>([]);
  const [font, setFont] = useState(30);
  const [jump, setJump] = useState('1');
  const [jumpError, setJumpError] = useState('');
  const current = surahs[surah - 1];
  const recitation = useRecitation(surah, current, hosted);

  // Show the basmala on its own line where the source prepends it to the first
  // ayah. Al-Fatihah's basmala is its first ayah; At-Tawbah has none.
  const firstPrefix = current.ayahs[0].text.match(/^(\S+\s+\S+\s+\S+\s+\S+)\s+/)?.[1] || '';
  const basmala = surah !== 1 && surah !== 9 && normalize(firstPrefix) === normalize('بسم الله الرحمن الرحيم') ? firstPrefix : '';

  const visible = surahs.filter((s) =>
    normalize(s.name + ' ' + s.englishName + ' ' + s.number + ' ' + digits(s.number)).includes(normalize(query.trim()))
  );

  function select(id: number) {
    recitation.reset();
    setJumpError('');
    setOpened([]);
    setSurah(id);
    setJump('1');
  }

  function changeJump(value: string) {
    setJump(value);
    setJumpError('');
  }

  function go() {
    const n = parseAyahNumber(jump);
    if (!Number.isInteger(n) || n < 1 || n > current.ayahs.length) {
      setJumpError(`أدخل رقم آية من ${digits(1)} إلى ${digits(current.ayahs.length)} لهذه السورة.`);
      return;
    }
    setJumpError('');
    document.getElementById('ayah-' + n)?.scrollIntoView({behavior: 'smooth', block: 'center'});
    setOpened((o) => (o.includes(n) ? o : [...o, n]));
  }

  function toggleTafsir(n: number) {
    setOpened((o) => (o.includes(n) ? o.filter((x) => x !== n) : [...o, n]));
  }

  return (
    <div className="qr-app" data-hosted={hosted ? 'true' : 'false'} data-theme={theme} lang="ar" dir="rtl">
      <Hero theme={theme} />
      <TopDedication />
      <ThemeBar theme={theme} themeReady={themeReady} onChangeTheme={changeTheme} notice={themeMessage || storageMessage} />
      <div className="qr-layout">
        <SurahIndex surahs={visible} total={surahs.length} query={query} selected={surah} onQueryChange={setQuery} onSelect={select} />
        <main className="qr-reader" id="reader">
          <div className="qr-surah-heading">
            <p className="qr-eyebrow">
              {current.revelationType === 'Meccan' ? 'مكية' : 'مدنية'} · {verseCount(current.ayahs.length)} · السورة {digits(surah)}
            </p>
            <h2>{displayName(current.name)}</h2>
          </div>
          <Controls
            recitation={recitation}
            font={font}
            onFontChange={setFont}
            jump={jump}
            jumpError={jumpError}
            onJumpChange={changeJump}
            onJumpSubmit={go}
          />
          {basmala && <p className="qr-basmala">{basmala}</p>}
          <div className="qr-ayahs">
            {current.ayahs.map((a) => (
              <Ayah
                key={a.id}
                ayah={a}
                basmala={basmala}
                active={recitation.active === a.n}
                playing={recitation.playing}
                canResume={recitation.canResume(a.n)}
                tafsirOpen={opened.includes(a.n)}
                font={font}
                onTogglePlay={() => recitation.toggle(a.n)}
                onToggleTafsir={() => toggleTafsir(a.n)}
              />
            ))}
          </div>
          <nav className="qr-paging" aria-label="التنقل بين السور">
            <button type="button" disabled={surah === 1} onClick={() => select(surah - 1)}>
              السورة السابقة
            </button>
            <span>{digits(surah)} من {digits(surahs.length)}</span>
            <button type="button" disabled={surah === 114} onClick={() => select(surah + 1)}>
              السورة التالية
            </button>
          </nav>
        </main>
      </div>
      <Footer hosted={hosted} />
    </div>
  );
}
