import React from 'react';

/** Bulb positions along the draped wire, as [x, y] in the viewBox. */
const BULB_POSITIONS: Array<readonly [number, number]> = [
  [10, 17],
  [70, 35],
  [130, 49],
  [190, 56],
  [250, 58],
  [310, 55],
  [370, 44],
  [430, 28],
  [490, 12],
  [550, 1],
  [610, 1],
  [670, 7],
  [730, 20],
  [790, 35],
  [850, 47],
  [910, 50],
  [970, 38],
];

/** Small static warm lights in the decorative header, away from the verses. */
export function StringLights() {
  return (
    <span className="qr-string-lights" aria-hidden="true">
      <svg viewBox="0 0 1000 120" preserveAspectRatio="none">
        <path d="M-20 7 Q250 105 520 9 T1020 12" />
        {BULB_POSITIONS.map(([x, y], i) => (
          <g key={i}>
            <line x1={x} y1={y} x2={x} y2={y + 10} />
            <circle cx={x} cy={y + 13} r="3.3" className={i % 3 === 0 ? 'qr-bulb-soft' : ''} />
          </g>
        ))}
      </svg>
    </span>
  );
}
