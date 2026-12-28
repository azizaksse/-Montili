// Writes the finished page into dist/index.html, so that phones and search engines see it before JavaScript loads.
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
const {render} = await import(pathToFileURL(path.resolve('.ssr/entry-server.js')).href);
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
// The two fonts of the first screen start loading straight away.
const fonts = fs.readdirSync('dist/assets').filter((f) => /^(aref-ruqaa-arabic-700|ibm-plex-sans-arabic-arabic-400).*woff2$/.test(f))
  .map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${f}">`).join('');
const html = fs.readFileSync('dist/index.html', 'utf8')
  .replace('<!--app-->', () => render())
  .replace('</title>', () => `</title>${fonts}`)
  .replaceAll('__SITE_URL__', host ? `https://${host}` : '');
if (!html.includes('id="top"')) throw new Error('prerender failed: the page is empty');
fs.writeFileSync('dist/index.html', html);
console.log(`prerendered ${(html.length / 1024).toFixed(0)} KB`);
