import React from 'react';

/**
 * Source credits, dedication, and author link. The credits are part of the
 * content licenses: keep them when redistributing the site.
 */
export function Footer({hosted}: {hosted: boolean}) {
  return (
    <footer className="qr-footer" lang="en" dir="ltr">
      <h2>Sources &amp; credits</h2>
      <p>
        Quran text in Uthmani script is supplied by{' '}
        <a href="https://alquran.cloud/api" target="_blank" rel="noopener noreferrer">
          Al Quran Cloud
        </a>
        . Al-Tafsir Al-Muyassar is the work of the King Fahd Glorious Quran Printing Complex, used unchanged from the{' '}
        <a href="https://tafsir.net" target="_blank" rel="noopener noreferrer">
          Tafsir Center for Quranic Studies
        </a>{' '}
        data edition (
        <a href="https://huggingface.co/datasets/tafsircenter/tafsir-mcp-data" target="_blank" rel="noopener noreferrer">
          tafsir-mcp-data
        </a>
        ), licensed CC BY 4.0. The text and tafsir are reproduced without rewriting; no new interpretation has been added.
      </p>
      <p>
        Recitations by Muhammad Siddiq Al-Minshawi and Mahmoud Khalil Al-Husary. {hosted ? 'This preview uses ' : 'Audio is served by '}
        {hosted ? (
          <a href="https://everyayah.com/recitations_ayat.html" target="_blank" rel="noopener noreferrer">
            EveryAyah
          </a>
        ) : (
          <a href="https://alquran.cloud/api" target="_blank" rel="noopener noreferrer">
            Islamic Network
          </a>
        )}
        . Audio requires an internet connection.
      </p>
      <p className="qr-fine">No ads. Anonymous visit counts via GoatCounter, no cookies. Quran text snapshot: 21 November 2026. Tafsir edition: 22 November 2026.</p>
      <div className="qr-dedication-frame" id="dedications">
        <span className="qr-dedication-ornament" aria-hidden="true">
          <i></i>
          <b></b>
          <i></i>
        </span>
        <p className="qr-dedication" lang="ar" dir="rtl">
          خالصًا لوجه الله تعالى وصدقة جارية عن م/ مصطفى الريس .
        </p>
        <span className="qr-dedication-ornament" aria-hidden="true">
          <i></i>
          <b></b>
          <i></i>
        </span>
      </div>
      <div className="qr-dedication-frame">
        <span className="qr-dedication-ornament" aria-hidden="true">
          <i></i>
          <b></b>
          <i></i>
        </span>
        <p className="qr-dedication" lang="ar" dir="rtl">
          خالصًا لوجه الله تعالى وصدقة جارية لروح السيدة/ هالة مصطفى الريس .
        </p>
        <span className="qr-dedication-ornament" aria-hidden="true">
          <i></i>
          <b></b>
          <i></i>
        </span>
      </div>
      <p className="qr-author">
        Developed by{' '}
        <a href="https://www.linkedin.com/in/bassem-sayed-05115a11b/" target="_blank" rel="noopener noreferrer">
          Bassem Sayed
        </a>
      </p>
    </footer>
  );
}
