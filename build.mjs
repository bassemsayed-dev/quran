import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {rmSync} from 'node:fs';
const root=path.dirname(fileURLToPath(import.meta.url));
rmSync(path.join(root,'assets'),{recursive:true,force:true});
await build({entryPoints:[path.join(root,'source/main.tsx')],bundle:true,minify:true,charset:'utf8',outdir:path.join(root,'assets'),entryNames:'app',assetNames:'[name]-[hash]',loader:{'.png':'dataurl','.ttf':'file'},plugins:[{name:'react-global',setup(b){b.onResolve({filter:/^react$/},()=>({path:path.join(root,'source/react-shim.js')}));}}]});
console.log('Built assets/app.js and assets/app.css');
