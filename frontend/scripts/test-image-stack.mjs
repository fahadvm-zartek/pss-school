import assert from 'node:assert/strict';
import { withBrowser } from './lib/browser.mjs';

await withBrowser(async ({ evaluate, click, send, viewport, navigate, waitFor, delay, screenshot, errors }) => {
  await navigate('#about-section');
  const region = '[aria-roledescription="carousel"]';
  const caption = () => evaluate('document.querySelector(' + JSON.stringify(region) + ').querySelector("p").innerText');
  const settled = () => waitFor(() => evaluate('!document.querySelector(\'button[aria-label="Next school photo"]\').disabled'), 'Photo controls did not unlock');
  await waitFor(() => evaluate('[...document.querySelectorAll(\'[aria-roledescription="carousel"] img\')].every(image=>image.complete&&image.naturalWidth>0)'));
  const first = await caption();
  await click('button[aria-label="Previous school photo"]');
  await waitFor(async () => (await caption()).includes('6 / 6'));
  await settled();
  await click('button[aria-label="Next school photo"]');
  await waitFor(async () => (await caption()) === first);
  await settled();
  for (const title of ['A place to learn', 'From the principal’s office', 'Our founder', 'School management', 'Our principal', 'Our campus']) {
    await click('button[aria-label="Next school photo"]');
    await waitFor(async () => (await caption()).includes(title));
    await settled();
  }
  await delay(5000);
  assert.equal(await caption(), first, 'Reduced motion must disable automatic shuffling');
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
  await waitFor(async () => (await caption()) !== first, 'Automatic card shuffle did not advance');
  await settled();
  await evaluate('document.querySelector(\'button[aria-label="Previous school photo"]\').focus()');
  const focused = await caption();
  await delay(5000);
  assert.equal(await caption(), focused, 'Keyboard focus should pause autoplay');
  await click('button[aria-label="Previous school photo"]');
  await waitFor(async () => (await caption()) === first);
  await settled();
  await click('button[aria-label="Next school photo"]');
  await waitFor(async () => (await caption()).includes('2 / 6'));
  await settled();
  const beforeResume = await caption();
  await evaluate('document.activeElement.blur()');
  await waitFor(async () => (await caption()) !== beforeResume, 'Shuffle did not resume after focus left');
  await settled();
  await evaluate('document.querySelector(\'button[aria-label="Previous school photo"]\').focus()');
  await screenshot('.artifacts/redesign/about-card-stack.png');
  for (const width of [1440, 1024, 390, 320]) {
    await viewport(width, 900); await delay(150);
    const bounds = await evaluate('(() => {const section=document.getElementById("about-section");const image=section.querySelector(\'[aria-roledescription="carousel"]\').getBoundingClientRect();const text=section.querySelector("h2").parentElement.getBoundingClientRect();return {top:image.top,bottom:image.bottom,height:image.height,textTop:text.top,textBottom:text.bottom,overflow:document.documentElement.scrollWidth>innerWidth}})()');
    assert(bounds.height > 0);
    assert(!bounds.overflow, 'Horizontal overflow at ' + width);
    if (width >= 1024) { assert(Math.abs(bounds.top - bounds.textTop) < 2); assert(Math.abs(bounds.bottom - bounds.textBottom) < 2); }
  }
  assert.deepEqual(errors, []);
  console.log('PASS: Previous/Next wraparound with reduced and full motion, autoplay, keyboard pause, and responsive alignment.');
});
