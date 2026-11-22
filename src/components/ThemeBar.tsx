import React from 'react';

interface ThemeBarProps {
  theme: string;
  themeReady: boolean;
  onChangeTheme: () => void;
  /** Shown when the theme cannot be persisted or the host reports a problem. */
  notice: string;
}

/** Day/night reading-mode switch, with an optional persistence notice. */
export function ThemeBar({theme, themeReady, onChangeTheme, notice}: ThemeBarProps) {
  return (
    <>
      <div className="qr-displaybar">
        <span>وضع القراءة</span>
        <button type="button" onClick={onChangeTheme} disabled={!themeReady} aria-pressed={theme === 'dark'}>
          {theme === 'dark' ? '☀ الوضع النهاري' : '☾ الوضع الليلي'}
        </button>
      </div>
      {notice && (
        <p className="qr-storage-note" role="status">
          {notice}
        </p>
      )}
    </>
  );
}
