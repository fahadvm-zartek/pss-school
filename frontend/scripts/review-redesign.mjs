import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { withBrowser } from './lib/browser.mjs';

const folder = '.artifacts/redesign/';
fs.mkdirSync(folder, { recursive: true });
const baseline = fs.existsSync(folder + 'baseline.json') ? JSON.parse(fs.readFileSync(folder + 'baseline.json', 'utf8')) : null;
if (baseline) {
  const hero = fs.readFileSync('frontend/src/features/home/components/hero/index.tsx', 'utf8').replace('school-section-label text-xs', 'text-xs');
  assert.equal(crypto.createHash('sha256').update(hero).digest('hex'), baseline.hero, 'Hero layout/content must remain unchanged apart from the shared heading line');
}

await withBrowser(async ({ evaluate, click, key, screenshot, viewport, navigate, waitFor, delay, errors, failedRequests }) => {
  const ids = ['home-section', 'about-section', 'academics-section', 'admissions-section', 'campus-life-section', 'events-section', 'contact-section'];
  for (const width of [1440, 1024, 768, 390, 320]) {
    await viewport(width, width < 600 ? 844 : 1000);
    await delay(150);
    for (const id of ids) {
      if (width < 1280) {
        await click('button[aria-label="Toggle menu"]');
        await waitFor(() => evaluate('!!document.getElementById("mobile-navigation")'));
        await click('#mobile-navigation a[href="#' + id + '"]');
      } else await click('nav[aria-label="Main navigation"] a[href="#' + id + '"]');
      await waitFor(() => evaluate('document.querySelector(\'nav[aria-label="Main navigation"] a[aria-current="location"]\')?.hash === ' + JSON.stringify('#' + id)), 'Active section did not update: ' + width + ' ' + id);
      assert.equal(await evaluate('!!document.getElementById("mobile-navigation")'), false);
      const rect = await evaluate('document.getElementById(' + JSON.stringify(id) + ').getBoundingClientRect().top');
      assert(rect >= -1 && rect <= 129, 'Heading hidden: ' + width + ' ' + id + ' at ' + rect);
      assert.equal(await evaluate('document.documentElement.scrollWidth > innerWidth'), false, 'Horizontal overflow: ' + width + ' ' + id);
      if (width === 1440 || width === 390) await screenshot(folder + width + '-' + id + '.png');
    }
    console.log('PASS: seven destinations, active states, offsets, mobile closing, no overflow at ' + width + 'px.');
  }
  await viewport(390, 844);
  for (const [index, color] of ['rgb(15, 118, 110)', 'rgb(154, 52, 18)', 'rgb(109, 40, 217)'].entries()) {
    const icon = `document.querySelectorAll("#campus-life-section article span")[${index}]`;
    await evaluate(`window.scrollBy({ top: ${icon}.getBoundingClientRect().top - innerHeight * 0.45, behavior: "instant" })`);
    await waitFor(() => evaluate(`getComputedStyle(${icon}).color === ${JSON.stringify(color)}`));
    await evaluate('window.scrollBy({ top: innerHeight * 0.35, behavior: "instant" })');
    await delay(100);
    assert.equal(await evaluate(`getComputedStyle(${icon}).color`), color);
  }
  await evaluate('window.scrollTo({ top: 0, behavior: "instant" })');
  await waitFor(() => evaluate('getComputedStyle(document.querySelector("#campus-life-section article span")).color === "rgb(15, 43, 92)"'));
  await viewport(1440);
  assert(await evaluate('!!document.querySelector("#about-section dl#institution-section")'));
  for (const id of ['institution-section', 'principal-message']) {
    await evaluate('document.getElementById(' + JSON.stringify(id) + ').scrollIntoView({behavior:"instant"})');
    await screenshot(folder + '1440-' + id + '.png');
  }
  await click('#principal-message button[aria-controls="principal-full-message"]');
  assert(await evaluate('document.querySelector(\'#principal-message button[aria-controls="principal-full-message"]\').getAttribute("aria-expanded") === "true"'));
  assert(await evaluate('!document.getElementById("principal-full-message").hidden && document.getElementById("principal-full-message").innerText.includes("Dear Parents and Students")'));
  await navigate('#academics-section');
  await waitFor(() => evaluate('document.querySelector(\'nav[aria-label="Main navigation"] a[aria-current="location"]\')?.hash === "#academics-section"'));
  await click('#admissions-section button.school-button-light');
  await waitFor(() => evaluate('!!document.querySelector("[role=dialog]")'));
  await screenshot(folder + 'admission-dialog.png');
  assert.equal(await evaluate('document.activeElement?.id'), "admission-parent");
  const fill = (id, value) => evaluate(`(() => {
    const input = document.getElementById(${JSON.stringify(id)});
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, ${JSON.stringify(value)});
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  assert.equal(await evaluate('document.querySelectorAll("[aria-invalid=true]").length'), 0);
  await evaluate('document.getElementById("admission-email").focus()');
  await fill("admission-email", "invalid");
  await key("Tab");
  assert.equal(await evaluate('document.getElementById("admission-email-error")?.textContent'), "Enter a valid email address.");
  await fill("admission-email", "qa@example.test");
  assert.equal(await evaluate('document.getElementById("admission-email").getAttribute("aria-invalid")'), null);
  await fill("admission-phone", "123");
  assert.equal(await evaluate(`(() => {
    const open = window.open;
    let opened = false;
    window.open = () => { opened = true; };
    try { document.querySelector("[role=dialog] form").requestSubmit(); }
    finally { window.open = open; }
    return opened;
  })()`), false);
  assert.equal(await evaluate('document.activeElement?.id'), "admission-parent");
  assert.equal(await evaluate('document.querySelectorAll("[aria-invalid=true]").length'), 2);
  await fill("admission-parent", "QA Parent");
  assert.equal(await evaluate('document.getElementById("admission-phone-prefix").textContent.trim()'), '+91');
  await fill("admission-phone", "+91 12345 abc 67890 99");
  assert.equal(await evaluate('document.getElementById("admission-phone").value'), '1234567890');
  assert.equal(await evaluate('document.querySelectorAll("[aria-invalid=true]").length'), 0);
  const enquiryUrl = new URL(await evaluate(`(() => {
    const open = window.open;
    let url;
    window.open = (destination) => { url = destination; };
    try {
      document.querySelector("[role=dialog] form").requestSubmit();
      return url ?? "";
    } finally {
      window.open = open;
    }
  })()`), "https://example.test");
  assert.equal(enquiryUrl.origin, "https://wa.me");
  assert.equal(enquiryUrl.pathname, "/919846213514");
  assert.equal(enquiryUrl.searchParams.get('text'), [
    "*Admission Enquiry | PSS Public School*",
    "",
    "Dear Admissions Team,",
    "",
    "I would like to enquire about admission to PSS Public School. Please find my details below.",
    "",
    "*Parent / Guardian Full Name:* QA Parent",
    "*Mobile Contact:* +91 1234567890",
    "*Grade of Admission:* Kindergarten (LKG / UKG)",
    "*Email Address:* qa@example.test",
    "",
    "Could you please let me know the next steps in the admission process?",
    "",
    "Thank you for your time.",
  ].join('\n'));
  await waitFor(() => evaluate('document.getElementById("admission-dialog-title")?.textContent.includes("Send your enquiry in WhatsApp")'));
  assert.equal(await evaluate('document.activeElement?.id'), 'admission-dialog-title');
  assert.equal(await evaluate('document.querySelectorAll("#admission-dialog-title").length'), 1);
  await key('Tab');
  assert(await evaluate('document.querySelector("[role=dialog]").contains(document.activeElement)'));
  await key('Tab');
  assert(await evaluate('document.querySelector("[role=dialog]").contains(document.activeElement)'));
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(button=>button.innerText.trim()==="Done").click()');
  await waitFor(() => evaluate('!document.querySelector("[role=dialog]")'));
  await click('button[aria-label="Search the school"]');
  await waitFor(() => evaluate('!!document.querySelector("[role=dialog]")'));
  await evaluate('(() => {const input = document.querySelector("[role=dialog] input"); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set; set.call(input,"Science"); input.dispatchEvent(new Event("input",{bubbles:true})); })()');
  await delay(100);
  assert(await evaluate('document.querySelector("[role=dialog]").innerText.includes("Science")'));
  await screenshot(folder + 'search-dialog.png');
  await key('Escape');
  await evaluate('document.getElementById("events-section").scrollIntoView({behavior:"instant"})');
  await click('#events-section button[aria-label="Select date 22"]');
  assert(await evaluate('document.getElementById("events-section").innerText.includes("Aug 22: Inter-House")'));
  await click('button[aria-label="Next month"]');
  assert(await evaluate('document.getElementById("events-section").innerText.includes("September 2024")'));
  await evaluate('[...document.querySelectorAll("#events-section button")].find(button=>button.innerText.includes("PSS Live Updates")).click()');
  await screenshot(folder + 'noticeboard-dialog.png');
  await evaluate('[...document.querySelectorAll("[role=dialog] button")].find(button=>button.innerText.trim()==="Academic").click()');
  assert(!await evaluate('document.querySelector("[role=dialog]").innerText.includes("Flag Hoisting Programme")'));
  await key('Escape');
  await evaluate('[...document.querySelectorAll("footer button")].find(button=>button.innerText.trim()==="Privacy Policy").click()');
  await screenshot(folder + 'preview-dialog.png');
  assert.equal(await evaluate('document.querySelector("[role=dialog] input").type'), 'email');
  await evaluate('(() => { const input = document.getElementById("preview-email"); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set.call(input,"qa@example.test"); input.dispatchEvent(new Event("input",{bubbles:true})); })()');
  await evaluate('document.querySelector("[role=dialog] form").requestSubmit()');
  await waitFor(() => evaluate('document.querySelector("[role=dialog]").innerText.includes("Thank you!")'));
  await key('Escape');
  assert.equal(await evaluate('document.body.style.overflow'), '');
  await viewport(390, 844);
  const mobileDialogs = [
    ['admission', () => click('#admissions-section button.school-button-light')],
    ['search', async () => { await click('button[aria-label="Toggle menu"]'); await click('#mobile-navigation button'); }],
    ['noticeboard', () => evaluate('[...document.querySelectorAll("#events-section button")].find(button=>button.innerText.includes("PSS Live Updates")).click()')],
    ['preview', () => evaluate('[...document.querySelectorAll("footer button")].find(button=>button.innerText.trim()==="Privacy Policy").click()')],
  ];
  for (const [name, open] of mobileDialogs) {
    await open();
    await waitFor(() => evaluate('!!document.querySelector("[role=dialog]")'));
    assert.equal(await evaluate('document.querySelector("[role=dialog]").scrollWidth > document.querySelector("[role=dialog]").clientWidth'), false, 'Mobile dialog overflow: ' + name);
    await screenshot(folder + '390-' + name + '-dialog.png');
    await key('Escape');
  }
  await evaluate('window.scrollTo({top:document.documentElement.scrollHeight,behavior:"instant"})');
  await screenshot(folder + '390-footer.png');
  await viewport(1440);
  await evaluate('window.scrollTo({top:document.documentElement.scrollHeight,behavior:"instant"})');
  await screenshot(folder + '1440-footer.png');
  assert.deepEqual(errors, []);
  const fonts = await evaluate('[...document.fonts].filter(font=>font.status==="loaded").map(font=>font.family)');
  assert(fonts.some(font => font.includes('Plus Jakarta Sans')), 'Rounded theme font did not load');
  assert(fonts.some(font => font.includes('Playfair Display')), 'Preserved hero font did not load');
  assert.deepEqual(failedRequests, [], 'Page assets should not fail to load');
  fs.writeFileSync(folder + 'browser-results.json', JSON.stringify({ widths: [1440, 1024, 768, 390, 320], errors, failedRequests, fonts, heroUnchanged: baseline ? true : 'No baseline supplied' }, null, 2));
  console.log('PASS: direct section link, principal disclosure, form validation, search, notices, calendar, dialogs, Escape, and hero preservation.');
  console.log('Loaded fonts:', [...new Set(fonts)].join(', '));
});
