// Build the standalone site into dist/: one JS bundle, one CSS bundle, and
// the fonts they reference. React comes from the vendor/ globals loaded by
// index.html (see src/react-shim.js), so the bundle needs no CDN copy.
import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {rmSync} from 'node:fs';

const root = path.dirname(fileURLToPath(import.meta.url));
const outdir = path.join(root, 'dist');

rmSync(outdir, {recursive: true, force: true});

await build({
  entryPoints: [path.join(root, 'src/main.tsx')],
  bundle: true,
  minify: true,
  charset: 'utf8',
  outdir,
  entryNames: 'app',
  assetNames: '[name]-[hash]',
  loader: {'.png': 'dataurl', '.ttf': 'file'},
  plugins: [
    {
      name: 'react-global',
      setup(b) {
        b.onResolve({filter: /^react$/}, () => ({path: path.join(root, 'src/react-shim.js')}));
      },
    },
  ],
});

console.log('Built dist/app.js and dist/app.css');
