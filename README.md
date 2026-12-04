# Quran Reader

Developed by [Bassem Sayed](https://www.linkedin.com/in/bassem-sayed-05115a11b/).

The footer currently links to Bassem's LinkedIn profile. Once his GitHub profile exists, change the author-credit link in `src/components/Footer.tsx` to that verified GitHub profile URL and rebuild. Do not guess the future username or URL.

An Arabic-first Quran website with the Uthmani text, Al-Tafsir Al-Muyassar, and verse-by-verse recitations by Muhammad Siddiq Al-Minshawi and Mahmoud Khalil Al-Husary.

> Content licensing: see [NOTICE.md](NOTICE.md). Al-Tafsir Al-Muyassar (King Fahd Quran Complex) is used unchanged from the Tafsir Center for Quranic Studies edition (CC BY 4.0, https://tafsir.net); Quran text is from Al Quran Cloud. Neither is covered by any project license. This site is non-commercial.

## Features

- Browse all 114 surahs and 6,236 ayahs.
- Search surahs by Arabic name, English name, or number.
- Open the original Arabic Al-Muyassar explanation beside each ayah.
- Play individual ayahs or continue through the current surah. Both custom controls pause and resume from the same timestamp.
- Switch reciters without changing the selected ayah.
- Jump to an ayah using Arabic or Western digits. Invalid input shows the selected surah's valid range and is announced to assistive technology.
- Adjust the Quran reading font size.
- Switch between a white day theme (with gold and green accents) and a deep-green night theme.
- Remember the theme on the same browser using local storage. If storage is unavailable, the switch still works for the current visit and shows a notice.
- Use a responsive layout with locally bundled Arabic fonts.
- Read a one-line dedication under the header, and two Arabic dedications in gold frames in the footer: one for Mostafa Elrayes and one for Mrs. Hala Mostafa Elrayes. The header also has small static warm string lights.
- Follow the recitation on screen. While audio plays, the page scrolls to the ayah being recited and gives it a soft, see-through gold highlight. With reduced motion turned on, it jumps instead of scrolling.

The Quran text and tafsir are bundled with the site. Once the page is loaded, browsing those texts does not depend on the source API staying online. This is not an installable offline app: a fresh visit or reload still needs the site files unless the browser has cached them. Audio always needs internet access.

## Stack

- React 18.3.1, shipped locally with the site.
- TypeScript/TSX source, compiled to static JavaScript.
- CSS, with no UI framework or external stylesheet service.
- esbuild for optional rebuilds.
- No backend, database, API keys, paid APIs, or ad service. Visits are counted anonymously with GoatCounter (no cookies, no personal data).

The prepared `index.html`, `dist/`, and `vendor/` files are ready to publish. You do not need to install Node.js or run a build to deploy this package as supplied.

## Sources and handling

Data snapshot: **21 November 2026**.

| Content | Source |
| --- | --- |
| Uthmani Quran text | https://api.alquran.cloud/v1/quran/quran-uthmani |
| Al-Tafsir Al-Muyassar (King Fahd Complex), CC BY 4.0, via Tafsir Center for Quranic Studies | https://huggingface.co/datasets/tafsircenter/tafsir-mcp-data |
| Al-Minshawi audio metadata | https://api.alquran.cloud/v1/quran/ar.minshawi |
| Al-Husary audio metadata | https://api.alquran.cloud/v1/quran/ar.husary |
| Provider documentation | https://alquran.cloud/api |

Al-Muyassar is the work of the King Fahd Quran Complex, taken unchanged from the Tafsir Center for Quranic Studies edition (attribution: Tafsir Center for Quranic Studies, https://tafsir.net). Tafsir is displayed as received, without paraphrasing or newly written religious interpretation. Quran and tafsir ayah numbers were matched across all 6,236 entries.

Surah navigation names are display labels, not ayah text. Quranic vowel and elongation marks are removed from these labels after Unicode normalization, while letters such as آ and أ are preserved. The Quran text itself is not stripped of marks. Where the source includes the basmala before the first ayah, it is displayed on its own line without changing the stored source text. Al-Fatihah and At-Tawbah are handled separately.

### Recitation audio

This standalone site uses the audio URLs returned by Al Quran Cloud on the Islamic Network CDN:

- Al-Minshawi edition: `ar.minshawi`
- Al-Husary edition: `ar.husary`

The data also includes matching ayah links from these EveryAyah collections:

- https://everyayah.com/recitations_ayat.html
- https://everyayah.com/data/Minshawy_Murattal_128kbps/
- https://everyayah.com/data/Husary_128kbps/

The separately hosted demonstration uses EveryAyah because it permits cross-origin fetching in that viewer. Both editions are credited in the interface. Do not assume that recordings with the same reciter and verse are byte-identical across providers.

External sources can change or become unavailable. This project does not guarantee their future availability, claim ownership of the Quran, tafsir, or recordings, or imply endorsement by the reciters or source providers. Keep the source credits when redistributing the website, and review provider terms before commercial use.

## Deploy to GitHub Pages for free

Use a **public repository on GitHub Free** and GitHub's default Pages address. A paid plan, custom domain, credit card, and separate hosting subscription are not needed for this setup. Do not enable paid add-ons.

1. Create a public repository, for example `quran`.
2. Upload the contents of this folder to its `main` branch. Keep `index.html` at the repository root, not inside an extra enclosing folder.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose **main** and **/(root)**, then save.
6. Wait for deployment to finish. Open the actual address shown by GitHub under **Visit site**.

The included `.nojekyll` file tells Pages to serve the prepared static files without a Jekyll build. All asset paths are relative, so the site also works under a repository subpath. Do not substitute an assumed URL for the one GitHub reports.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

GitHub Pages sites are accessible on the internet. Do not put passwords, account exports, private documents, or other sensitive data in the repository. This package contains only site source, the credited Quran data, and the requested author credit.

## Edit and rebuild

Install Node.js, then run:

```sh
npm install
npm run build
```

Edit the files under `src/`. The build replaces `dist/`; keep `index.html` and `vendor/` with it. Upload the changed files to the publishing branch.

For a local preview, serve the folder over HTTP, for example:

```sh
python3 -m http.server 8000
```

Open the local server address in your browser. Do not test the app by double-clicking `index.html` through a `file://` URL.

## Project layout

- `index.html`: entry page and metadata.
- `dist/`: generated build output (application, CSS, and font files). Do not edit by hand; run `npm run build`.
- `vendor/`: local React and ReactDOM production files and their MIT license.
- `src/main.tsx`: standalone entry point; mounts the reader and loads the styles.
- `src/components/`: the UI, one component per file: `QuranReader` (composition and state), `Hero` and `StringLights` (decorative banner), `ThemeBar` (day/night switch), `SurahIndex` (searchable surah list), `Controls` (reciters, playback, jump, font size), `Ayah` (one ayah with tafsir), and `Footer` (credits and dedication).
- `src/hooks/`: `useTheme` (day/night state and persistence) and `useRecitation` (verse-by-verse audio playback).
- `src/lib/`: shared helpers: `arabic` (digits, search and label normalization), `reciters`, and the `types` for the data.
- `src/data/quran.json`: the source-derived Quran, tafsir, and audio links.
- `src/styles/`: the responsive day and night designs, split by concern. Import order in `src/main.tsx` preserves the cascade; append new rules, do not reorder.
- `src/assets/images/`: decorative geometric artwork, lanterns, and crescent.
- `src/assets/fonts/`: Noto Naskh Arabic and Amiri, with their SIL Open Font License texts.
- `build.mjs`, `package.json`: optional build tooling.

The decorative artwork contains no Quranic text and stays separate from the ayah text. The Quran text, tafsir, and source attributions are not covered by a blanket project ownership claim. React is MIT-licensed; the bundled fonts have their own OFL notices.

## Checks performed

The reader was checked at 320, 390, and 1280 CSS pixels in both themes. Checks included all 114 display names, Arabic surah search, Arabic-digit ayah jumping, tafsir expansion, font controls, both reciters' real playback, sequential playback in the demonstration, and theme persistence after reload in the standalone version. Al-Baqarah's 286 ayahs and At-Tawbah's missing opening basmala were checked as edge cases.

The audio tests sampled playback and metadata. They are not a manual scholarly review of every ayah or every recording. Provider attribution is preserved so the original sources remain clear.
