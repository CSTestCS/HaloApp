// Bundles the customizer into android/app/src/main/assets/www
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';

const OUT = path.resolve('../android/app/src/main/assets/www');
const serve = process.argv.includes('--serve');

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'fonts'), { recursive: true });

await esbuild.build({
  entryPoints: ['src/main.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['chrome74'],
  outfile: path.join(OUT, 'app.js'),
  legalComments: 'none',
});

for (const f of ['index.html', 'style.css']) fs.copyFileSync(f, path.join(OUT, f));
const fonts = [
  ['node_modules/@fontsource/rajdhani/files/rajdhani-latin-500-normal.woff2', 'rajdhani-500.woff2'],
  ['node_modules/@fontsource/rajdhani/files/rajdhani-latin-600-normal.woff2', 'rajdhani-600.woff2'],
  ['node_modules/@fontsource/rajdhani/files/rajdhani-latin-700-normal.woff2', 'rajdhani-700.woff2'],
  ['node_modules/@fontsource/oxanium/files/oxanium-latin-500-normal.woff2', 'oxanium-500.woff2'],
  ['node_modules/@fontsource/oxanium/files/oxanium-latin-700-normal.woff2', 'oxanium-700.woff2'],
];
for (const [src, dst] of fonts) fs.copyFileSync(src, path.join(OUT, 'fonts', dst));
console.log('built ->', OUT);

if (serve) {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
  http.createServer((req, res) => {
    const p = path.join(OUT, decodeURIComponent(req.url.split('?')[0]).replace(/^\/$/, '/index.html'));
    fs.readFile(p, (err, data) => {
      if (err) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' });
      res.end(data);
    });
  }).listen(8123, () => console.log('serving http://localhost:8123'));
}
