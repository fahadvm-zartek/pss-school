import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const server = await createServer({ configFile: 'frontend/vite.config.ts', server: { middlewareMode: true }, appType: 'custom' });
try {
  await server.ssrLoadModule('/features/home/utils/resolve-home-section.test.ts');
  const { default: App } = await server.ssrLoadModule('/app/app.tsx');
  const { default: Navbar } = await server.ssrLoadModule('/components/layout/navigation/navbar.tsx');
  const { headerSectionLinks } = await server.ssrLoadModule('/components/layout/navigation/navigation-config.ts');
  const html = renderToStaticMarkup(React.createElement(App));

  await test('the homepage links to the public disclosure document table', async () => {
    assert.equal(html.split('href="/mandatory-public-disclosure/"').length - 1, 2);

    const { default: DisclosurePage } = await server.ssrLoadModule('/features/disclosure/disclosure-page.tsx');
    const markup = renderToStaticMarkup(React.createElement(DisclosurePage));
    assert.match(markup, /<h1[^>]*>Mandatory Public Disclosure<\/h1>/);
    assert.equal(markup.split('href="https://psspublicschool.com/wp-content/uploads/').length - 1, 13);
    assert(markup.includes('href="https://psspublicschool.com/wp-content/uploads/2020/11/CALENDER%202022-23%20%281%29.pdf"'));
    assert(markup.includes('href="https://psspublicschool.com/wp-content/uploads/2020/11/NOC%20%281%29.pdf"'));
  });

  test('every navbar destination exists exactly once on the homepage', () => {
    for (const item of headerSectionLinks) {
      assert.equal(html.split(`id="${item.sectionId}"`).length - 1, 1, item.label);
      assert(html.includes(`href="#${item.sectionId}"`), `${item.label} link missing`);
    }
    assert(!html.includes('SCROLL TO EXPLORE'));
  });

  test('each section can be highlighted as the active desktop navbar link', () => {
    for (const item of headerSectionLinks) {
      const markup = renderToStaticMarkup(React.createElement(Navbar, { activeNav: item.label, onNavigate: () => {} }));
      assert(markup.includes(`href="#${item.sectionId}" aria-current="location"`), item.label);
      assert.equal(markup.split('aria-current="location"').length - 1, 1);
    }
  });

  test('the header links to Gallery and omits Admissions and Campus Life', () => {
    const markup = renderToStaticMarkup(React.createElement(Navbar, { activeNav: 'Home', onNavigate: () => {} }));
    assert.match(markup, /href="#gallery-section"[^>]*>Gallery<\/a>/);
    assert.doesNotMatch(markup, /href="#(?:admissions|campus-life)-section"/);
  });

  await test('standalone pages share navigation with links back to the homepage', async () => {
    const pages = [
      ['/features/gallery/views/gallery-page.tsx', '/gallery/'],
      ['/features/events/views/events-page.tsx', '/events/'],
      ['/features/disclosure/disclosure-page.tsx', '/mandatory-public-disclosure/'],
    ];

    for (const [module, route] of pages) {
      const { default: Page } = await server.ssrLoadModule(module);
      const markup = renderToStaticMarkup(React.createElement(Page));
      assert(markup.includes('aria-label="Main navigation"'), route);
      assert(markup.includes('href="/#academics-section"'), route);
      assert(markup.includes('href="#main-content"') && markup.includes('id="main-content"'), route);
      assert.match(markup, /href="\/#gallery-section"[^>]*>Gallery<\/a>/);
      if (route !== '/gallery/') {
        assert.match(markup, new RegExp(`href="${route}"[^>]*aria-current="page"`), route);
      }
    }
  });
} finally {
  await server.close();
}
