import React from 'react';

/**
 * A short line under the banner that names the dedications and points to the
 * full wording in the footer. Decorative only: it holds no Quran text.
 */
export function TopDedication() {
  return (
    <p className="qr-top-dedication" lang="ar" dir="rtl">
      <span className="qr-top-dedication-mark" aria-hidden="true">
        ✦
      </span>
      <span>صدقة جارية عن م/ مصطفى الريس ولروح السيدة/ هالة مصطفى الريس</span>
      <a href="#dedications">التفاصيل في أسفل الصفحة</a>
    </p>
  );
}
