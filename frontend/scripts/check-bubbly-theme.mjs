import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { withBrowser } from './lib/browser.mjs';

const folder = '.artifacts/bubbly-theme/';
fs.mkdirSync(folder, { recursive: true });
const baselineMode = process.argv.includes('--baseline');
const heroFile = 'frontend/src/features/home/components/hero/index.tsx';
const hash = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const baselineFile = folder + 'hero-baseline.json';

await withBrowser(async ({ evaluate, viewport, navigate, delay, screenshot, errors }) => {
  const result = { heroSource: hash(heroFile), widths: {} };
  for (const width of [1440, 768, 390, 320]) {
    await viewport(width, 1000);
    await navigate();
    await delay(100);
    result.widths[width] = await evaluate(`(() => {
      const hero = document.getElementById('home-section');
      for (const animation of document.getAnimations()) {
        if (hero.contains(animation.effect?.target)) { animation.pause(); animation.currentTime = 0; }
      }
      return [hero, ...hero.querySelectorAll('*')].map(element => {
        const style = getComputedStyle(element);
        return { tag: element.tagName, classes: element.getAttribute('class'), styles: Object.fromEntries([...style].filter(name => !name.startsWith('--')).map(name => [name, style.getPropertyValue(name)])) };
      });
    })()`);
    assert.equal(await evaluate('document.documentElement.scrollWidth > innerWidth'), false, 'Overflow at ' + width);
    if (!baselineMode) {
      assert.equal(await evaluate('!!document.querySelector("#home-section.bubbly-theme, #home-section .bubbly-theme")'), false);
      const theme = await evaluate(`(() => {
        const heading = document.getElementById('about-heading');
        const button = document.querySelector('#principal-message button[aria-controls]');
        const card = document.querySelector('#academics-section li');
        return { font: getComputedStyle(heading).fontFamily, weight: Number(getComputedStyle(heading).fontWeight), buttonRadius: parseFloat(getComputedStyle(button).borderRadius), cardRadius: parseFloat(getComputedStyle(card).borderRadius) };
      })()`);
      assert(theme.font.includes('Plus Jakarta Sans'));
      assert(theme.weight >= 700);
      assert(theme.buttonRadius >= 24);
      assert(theme.cardRadius >= 20);
      for (const id of ['about-section', 'academics-section', 'principal-message', 'events-section']) {
        await evaluate('document.getElementById(' + JSON.stringify(id) + ').scrollIntoView({behavior:"instant"})');
        if (width === 1440 || width === 390) await screenshot(folder + width + '-' + id + '.png');
      }
    }
  }
  if (baselineMode) fs.writeFileSync(baselineFile, JSON.stringify(result));
  else {
    const baseline = JSON.parse(fs.readFileSync(baselineFile, 'utf8'));
    assert.equal(result.heroSource, baseline.heroSource, 'Hero source changed');
    for (const width of Object.keys(result.widths)) assert.deepEqual(result.widths[width], baseline.widths[width], 'Hero styling changed at ' + width);
    assert.deepEqual(errors, []);
    console.log('PASS: hero source and every computed style unchanged at four widths; bold typography and rounded controls/cards verified.');
  }
  if (baselineMode) console.log('Captured complete hero source/style baseline at four widths.');
});
