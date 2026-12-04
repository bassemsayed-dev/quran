# How I built a Quran web app, and why it's built that way

Last week I put a Quran reader online: all 114 surahs in Uthmani script, the Al-Muyassar tafsir next to every verse, and recitation by Al-Minshawi and Al-Hussary, verse by verse. Live at https://bassemsayed-dev.github.io/quran/ and the code is open at https://github.com/bassemsayed-dev/quran.

Two decisions took me the most thought, and neither was code. Which reciters to include, because the voice you hear shapes how the whole site feels. And when to build it at all. I weighed that one for a long time, until it was clear the right moment was the one I made.

It's React and TypeScript, but the stack isn't the interesting part. The choices are. Here they are.

## No server at all

The Quran doesn't change, so the app doesn't need an API. The full text and tafsir are bundled into the site as JSON. No database, no keys, no monthly bill. It sits on GitHub Pages for free, and it works whether or not any third-party service is up. Only the audio streams from a CDN, since bundling hours of recitation would be silly.

The cost is a slightly heavier first load. For this project that's a fair trade.

## Small, boring tooling

The build is esbuild and a vendored copy of React. One command, static output. There's no framework to upgrade, so nothing breaks the site two years from now. TypeScript pays for itself on the data: thousands of verses, each with audio links per reciter, is where types catch mistakes early.

## Every file does one thing

`QuranReader` holds the state and ties things together. `SurahIndex`, `Ayah` and `Controls` each render one part of the screen. Logic that isn't display sits in hooks (`useTheme`, `useRecitation`) and plain helper functions in `lib/`. Ask where search normalization lives and the answer is one file with no UI code in it. The CSS is split the same way: base, theme variables, dark, light, decoration.

## The text is never touched

Search should find a surah even when someone types without diacritics. The lazy fix is to strip marks from the data. Here, normalization only happens on temporary copies used for matching. What's displayed is exactly what the source provided.

The basmala needed care too. It's the first verse of Al-Fatihah, it's missing from At-Tawbah, and the source prepends it to the first verse of other surahs. Each case is handled on purpose.

## Arabic done properly

Right-to-left and a good font are the easy part. The app also uses Arabic-Indic digits, follows Arabic plural rules (٧ آيات, but ٢٨٦ آية), and accepts either digit style in the jump-to-verse box. A wrong verse number gets an Arabic message with the valid range. The fonts, Noto Naskh Arabic and Amiri, ship with the site, so it looks the same on any device.

## Audio without the glitches

Click verse 5, then verse 9 before 5 has loaded, and a naive player may end up playing 5. The fix is one shared audio element and a version counter: every play request bumps it, and any slower, older request checks it and quietly drops out. Pause keeps the position, so resume picks up where it stopped. Continuous mode moves to the next verse by itself.

## A small bug I'm glad I caught

Early on, some surah names showed stray gaps, like "ال    عمران" instead of "آل عمران". It looked minor and it wasn't: it's a name from the Quran, so it has to be right. I fixed it, and it hasn't come back.

## Saying so when something can't work

Theme choice is saved in local storage. If the browser blocks storage, the toggle still works for that visit and a short Arabic notice explains it won't be remembered.

## Credit where it's due

The tafsir is used unchanged under CC BY 4.0, with attribution in the README, NOTICE.md and the site footer, plus a table of every data source. Fonts and React carry their own licenses. Nothing in the project claims ownership of the Quran, the tafsir or the recordings.

## What's next

Offline support. Following the verse as it's recited is already in: the page scrolls to the ayah being played and highlights it softly. Same approach as before: small steps, edge cases checked against the real data, and decisions I can explain.
