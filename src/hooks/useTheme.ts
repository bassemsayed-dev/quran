import {useEffect, useState} from 'react';

const THEME_STORAGE_KEY = 'quran.theme.v1';
const STORAGE_UNAVAILABLE_MESSAGE = 'لن يُحفظ وضع القراءة بعد إغلاق الصفحة في هذا المتصفح.';

interface ThemeOptions {
  /** When hosted inside another app, the host owns the theme. */
  hosted: boolean;
  hostedTheme: string;
  onThemeChange?: (value: string) => void;
  themeReady: boolean;
}

/**
 * Day/night theme state. The standalone site remembers the choice in local
 * storage; when storage is unavailable the switch still works for the visit
 * and a notice is shown.
 */
export function useTheme({hosted, hostedTheme, onThemeChange, themeReady}: ThemeOptions) {
  const [localTheme, setLocalTheme] = useState('light');
  const [storageMessage, setStorageMessage] = useState('');
  const theme = hosted ? hostedTheme : localTheme;

  useEffect(() => {
    if (hosted) return;
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') setLocalTheme(saved);
    } catch {
      setStorageMessage(STORAGE_UNAVAILABLE_MESSAGE);
    }
  }, [hosted]);

  useEffect(() => {
    document.documentElement.dataset.quranTheme = theme;
    return () => {
      delete document.documentElement.dataset.quranTheme;
    };
  }, [theme]);

  function changeTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    if (hosted) {
      if (themeReady) onThemeChange?.(next);
      return;
    }
    setLocalTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      setStorageMessage(STORAGE_UNAVAILABLE_MESSAGE);
    }
  }

  return {theme, storageMessage, changeTheme};
}
