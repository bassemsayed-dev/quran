import React from 'react';
import ornament from '../assets/images/ramadan-pattern.png';
import lightOrnament from '../assets/images/ramadan-light.png';
import {StringLights} from './StringLights';

/**
 * Decorative banner. The artwork is ornamental only: it contains no Quran
 * text and stays separate from the ayah text.
 */
export function Hero({theme}: {theme: string}) {
  return (
    <header className="qr-hero">
      <StringLights />
      <div>
        <p className="qr-eyebrow">قراءة · تفسير · تلاوة</p>
        <h1>القرآن الكريم</h1>
        <p className="qr-subtitle">اقرأ الآيات، وتدبّر معانيها<br />مع التفسير الميسّر.</p>
      </div>
      <img src={theme === 'dark' ? ornament : lightOrnament} className="qr-hero-art" alt="" />
    </header>
  );
}
