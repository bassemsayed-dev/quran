import {useEffect, useRef, useState} from 'react';
import type {Reciter} from '../lib/reciters';
import type {Surah} from '../lib/types';

const LOADING_MESSAGE = 'جارٍ تحميل التلاوة…';
const LOAD_ERROR_MESSAGE = 'تعذّر تشغيل التلاوة. تحقّق من اتصالك ثم حاول مرة أخرى.';
const RESUME_ERROR_MESSAGE = 'تعذّر استئناف التلاوة. حاول مرة أخرى.';
const AUDIO_ERROR_MESSAGE = 'تعذّر تحميل الصوت. حاول مرة أخرى.';
const PAUSED_MESSAGE = 'التلاوة متوقفة مؤقتًا';
const FINISHED_MESSAGE = 'انتهت التلاوة.';

/**
 * Verse-by-verse recitation playback for the selected surah.
 *
 * One shared <audio> element plays ayahs one at a time; in continuous mode the
 * next ayah starts when the current one ends. Every load is stamped with a
 * version token so a slow fetch from an older action can never overwrite a
 * newer one. Pause keeps the loaded track, so resume continues from the same
 * timestamp instead of reloading.
 */
export function useRecitation(surah: number, current: Surah, hosted: boolean) {
  const [reciter, setReciter] = useState<Reciter>('minshawi');
  /** Currently loaded or playing ayah number, 0 when nothing was started. */
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState('');
  const [playing, setPlaying] = useState(false);
  const [continuous, setContinuous] = useState(false);
  /** "surah:ayah:reciter" of the loaded track, so resume can detect a match. */
  const loaded = useRef('');
  const audio = useRef<HTMLAudioElement>(null);
  /** Invalidates in-flight loads after a newer action or after unmount. */
  const version = useRef(0);
  /** Object URL of the fetched mirror track (hosted preview only). */
  const blob = useRef('');

  useEffect(
    () => () => {
      version.current++;
      if (blob.current) URL.revokeObjectURL(blob.current);
    },
    []
  );

  async function play(n: number, r: Reciter = reciter, all = continuous) {
    const token = ++version.current;
    const ayah = current.ayahs[n - 1];
    if (!ayah) return;
    loaded.current = '';
    audio.current?.pause();
    setPlaying(false);
    setActive(n);
    setStatus(LOADING_MESSAGE);
    setContinuous(all);
    try {
      let src = ayah.audio[r];
      if (hosted) {
        // The hosted preview cannot stream the CDN directly, so it fetches the
        // CORS-enabled mirror and plays the download from a local object URL.
        const response = await fetch(ayah.mirror[r]);
        if (!response.ok) throw new Error('audio');
        const content = await response.blob();
        if (token !== version.current) return;
        if (blob.current) URL.revokeObjectURL(blob.current);
        blob.current = URL.createObjectURL(content);
        src = blob.current;
      }
      if (token !== version.current || !audio.current) return;
      audio.current.src = src;
      loaded.current = `${surah}:${n}:${r}`;
      await audio.current.play();
      if (token === version.current) {
        setPlaying(true);
        setStatus('');
      }
    } catch {
      if (token === version.current) {
        setPlaying(false);
        setStatus(LOAD_ERROR_MESSAGE);
      }
    }
  }

  /** True when the requested ayah is already loaded and can resume in place. */
  function canResume(n: number, r: Reciter = reciter): boolean {
    const el = audio.current;
    return loaded.current === `${surah}:${n}:${r}` && !!el && el.readyState > 0 && !el.ended && !el.error;
  }

  async function startOrResume(n: number, all = continuous) {
    if (!canResume(n)) {
      void play(n, reciter, all);
      return;
    }
    setContinuous(all);
    setStatus('');
    const token = version.current;
    try {
      await audio.current!.play();
      if (token === version.current) setPlaying(true);
    } catch {
      if (token === version.current) setStatus(RESUME_ERROR_MESSAGE);
    }
  }

  function pause() {
    audio.current?.pause();
    setPlaying(false);
    setStatus(PAUSED_MESSAGE);
  }

  function toggle(n: number) {
    if (active === n && playing) pause();
    else void startOrResume(n);
  }

  function changeReciter(r: Reciter) {
    setReciter(r);
    if (active) void play(active, r);
  }

  /** Stop playback and forget the position when another surah is selected. */
  function reset() {
    version.current++;
    loaded.current = '';
    audio.current?.pause();
    setPlaying(false);
    setStatus('');
    setActive(0);
    setContinuous(false);
  }

  /** Handlers for the shared <audio> element. */
  const audioProps = {
    onPlay: () => {
      setPlaying(true);
      setStatus('');
    },
    onPause: () => setPlaying(false),
    onEnded: () => {
      setPlaying(false);
      if (continuous && active < current.ayahs.length) void play(active + 1);
      else {
        setContinuous(false);
        setStatus(FINISHED_MESSAGE);
      }
    },
    onError: () => {
      setPlaying(false);
      setStatus(AUDIO_ERROR_MESSAGE);
    },
  };

  return {
    reciter,
    active,
    status,
    playing,
    continuous,
    audio,
    audioProps,
    play,
    canResume,
    startOrResume,
    pause,
    toggle,
    changeReciter,
    reset,
  };
}

export type Recitation = ReturnType<typeof useRecitation>;
