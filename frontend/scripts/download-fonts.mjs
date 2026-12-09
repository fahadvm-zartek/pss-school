import fs from 'node:fs';

const families = 'family=Caveat:wght@600..700&family=Newsreader:ital,wght@0,400..500;1,400&family=Playfair+Display:ital,wght@0,600..900;1,600..700&family=Plus+Jakarta+Sans:wght@400..800&family=Source+Sans+3:wght@400..600';
const headers = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36' };
const response = await fetch('https://fonts.googleapis.com/css2?' + families + '&display=swap', { headers });
if (!response.ok) throw new Error('Font stylesheet failed: ' + response.status);
const css = await response.text();
fs.mkdirSync('.artifacts/redesign', { recursive: true });
fs.writeFileSync('.artifacts/redesign/font-source.css', css);
const blocks = [...css.matchAll(/\/\* latin \*\/\s*(@font-face\s*\{[\s\S]*?\})/g)].map(match => match[1]);
if (blocks.length < 7) throw new Error('Expected Latin font faces missing: ' + blocks.length + '\n' + css.slice(0, 1200));
fs.mkdirSync('frontend/public/fonts', { recursive: true });
const declarations = [];
for (const block of blocks) {
  const family = /font-family: '([^']+)'/.exec(block)[1];
  const style = /font-style: ([^;]+)/.exec(block)[1];
  const url = /url\(([^)]+)\)/.exec(block)[1];
  const filename = family.toLowerCase().replaceAll(' ', '-') + '-' + style + '.woff2';
  const font = await fetch(url);
  if (!font.ok) throw new Error('Font download failed for ' + family);
  fs.writeFileSync('frontend/public/fonts/' + filename, Buffer.from(await font.arrayBuffer()));
  declarations.push(block.replace(url, '/fonts/' + filename));
  console.log('Downloaded ' + filename);
}
for (const family of ['caveat', 'newsreader', 'playfairdisplay', 'plusjakartasans', 'sourcesans3']) {
  const license = await fetch('https://raw.githubusercontent.com/google/fonts/main/ofl/' + family + '/OFL.txt');
  if (!license.ok) throw new Error('Font license download failed for ' + family);
  fs.writeFileSync('frontend/public/fonts/' + family + '-OFL.txt', await license.text());
}
fs.writeFileSync('frontend/src/styles/fonts.css', '/* Self-hosted Latin fonts. Sources: Google Fonts. Licenses: public/fonts/*-OFL.txt. */\n' + declarations.join('\n\n') + '\n');
console.log('Local font styles and all five open-source licenses saved.');
