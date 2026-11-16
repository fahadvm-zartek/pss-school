import assert from 'node:assert/strict';
import { withBrowser } from './lib/browser.mjs';

await withBrowser(async ({ evaluate, click, send, viewport, navigate, waitFor, delay, errors, screenshot }) => {
  await navigate('#about-section');
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
  await waitFor(() => evaluate('!!document.querySelector(\'button[aria-label="Previous school photo"]\')'));
  await evaluate('document.querySelector(\'button[aria-label="Next school photo"]\').focus()');
  const caption = () => evaluate('document.querySelector(\'[aria-roledescription="carousel"] p\').innerText');
  const ready = async () => { await delay(50); await waitFor(() => evaluate('document.querySelector(\'[aria-roledescription="carousel"]\').getAttribute("aria-busy") !== "true"'), 'Shuffle did not settle'); };
  const bounds = () => evaluate('(() => {const r=document.querySelector(\'[aria-roledescription="carousel"] figure[aria-hidden="false"]\').getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}})()');
  const mouse = (type, x, y) => send('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' ? 'none' : 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 });
  const tap = async (direction) => {
    const r = await bounds(); const x = r.x + r.width * (direction < 0 ? 0.3 : 0.7); const y = r.y + r.height * 0.35;
    await mouse('mousePressed', x, y); await mouse('mouseReleased', x, y);
  };
  const swipe = async (direction, distance = 160, touch = false) => {
    const r = await bounds(); const x = r.x + r.width / 2; const y = r.y + r.height * 0.35;
    if (touch) await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 1 }] });
    else await mouse('mousePressed', x, y);
    for (let step = 1; step <= 8; step++) {
      if (touch) await send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + direction * distance * step / 8, y, id: 1 }] });
      else await mouse('mouseMoved', x + direction * distance * step / 8, y);
      await delay(25);
    }
    if (touch) await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    else await mouse('mouseReleased', x + direction * distance, y);
  };
  const initial = await caption();
  await tap(-1);
  await waitFor(async () => (await caption()) !== initial, 'Tapping the top card must shuffle it');
  await ready();
  assert((await caption()).includes('2 / 3'));
  await swipe(1); await ready();
  assert((await caption()).includes('3 / 3'), 'Right drag must advance exactly once');
  await swipe(-1); await ready();
  assert.equal(await caption(), initial, 'Left drag must preserve cyclic card order');
  await swipe(1, 8); await delay(40);
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await ready();
  assert.equal(await caption(), initial, 'Small drags should return without shuffling');
  await click('button[aria-label="Next school photo"]');
  await waitFor(async () => (await caption()).includes('2 / 3'), 'Preference change during snap-back left the stack locked');
  await click('button[aria-label="Next school photo"]');
  await waitFor(async () => (await caption()).includes('3 / 3'));
  await click('button[aria-label="Next school photo"]');
  await waitFor(async () => (await caption()) === initial);
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
  // A new tap burst should start after drag-generated click suppression expires.
  await delay(400);
  await tap(1);
  for (let index = 0; index < 6; index++) await tap(index % 2 ? 1 : -1);
  await ready();
  assert((await caption()).includes('2 / 3'), 'Rapid taps must not queue or skip cards');
  await screenshot('.artifacts/redesign/about-gesture-stack.png');
  console.log('PASS: left/right taps and drags, snap-back, rapid interaction locking, and card order.');
  await viewport(390, 844);
  await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
  await evaluate('document.querySelector(\'[aria-roledescription="carousel"]\').scrollIntoView({block:"center",behavior:"instant"})');
  await delay(150);
  await swipe(-1, 115, true); await ready();
  assert((await caption()).includes('3 / 3'), 'Mobile left swipe must shuffle');
  await swipe(1, 115, true); await ready();
  assert.equal(await caption(), initial, 'Mobile right swipe must preserve order');
  const cancelled = await bounds();
  const cancelX = cancelled.x + cancelled.width / 2; const cancelY = cancelled.y + cancelled.height * 0.35;
  await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cancelX, y: cancelY, id: 1 }] });
  await send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cancelX - 115, y: cancelY, id: 1 }] });
  await delay(50);
  await send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] });
  await ready();
  assert.equal(await caption(), initial, 'Cancelled touch drags must spring back');
  const beforeScroll = await evaluate('scrollY');
  const r = await bounds();
  await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: r.x + r.width / 2, y: r.y + r.height / 2, id: 1 }] });
  for (let step = 1; step <= 8; step++) { await send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: r.x + r.width / 2, y: r.y + r.height / 2 - step * 15, id: 1 }] }); await delay(20); }
  await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await ready();
  assert.equal(await caption(), initial, 'Vertical page gestures must not shuffle');
  assert(await evaluate('scrollY') > beforeScroll, 'Vertical touch scrolling must remain available');
  await evaluate('document.querySelector(\'[aria-roledescription="carousel"]\').scrollIntoView({block:"center",behavior:"instant"})');
  await evaluate('document.querySelector(\'[aria-roledescription="carousel"] figure[role="button"]\').focus()');
  for (const [key, code, keyCode, expected] of [['Enter', 'Enter', 13, '2 / 3'], [' ', 'Space', 32, '3 / 3'], ['ArrowLeft', 'ArrowLeft', 37, '1 / 3']]) {
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: keyCode });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: keyCode });
    await waitFor(async () => (await caption()).includes(expected), 'Keyboard shuffle failed: ' + code);
    await ready();
    assert((await caption()).includes(expected), 'Keyboard input advanced more than once');
    assert(await evaluate('document.activeElement === document.querySelector(\'[aria-roledescription="carousel"] figure[role="button"]\')'), 'Focus must follow the new top card');
  }
  assert.equal(await evaluate('document.documentElement.scrollWidth > innerWidth'), false);
  assert.deepEqual(errors, []);
  console.log('PASS: touch swipes, cancellation, vertical scrolling, keyboard controls, and no runtime errors or overflow.');
});
