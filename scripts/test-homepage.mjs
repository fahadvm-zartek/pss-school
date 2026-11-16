import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  await server.ssrLoadModule('/src/features/home/utils/resolve-home-section.test.ts');
  const { default: App } = await server.ssrLoadModule('/src/app/app.tsx');
  const { default: Navbar } = await server.ssrLoadModule('/src/components/layout/navigation/navbar.tsx');
  const { navItems } = await server.ssrLoadModule('/src/components/layout/navigation/navigation-config.ts');
  const html = renderToStaticMarkup(React.createElement(App));

  test('every navbar destination exists exactly once on the homepage', () => {
    for (const item of navItems) {
      assert.equal(html.split(`id="${item.sectionId}"`).length - 1, 1, item.label);
      assert(html.includes(`href="#${item.sectionId}"`), `${item.label} link missing`);
    }
    assert(!html.includes('SCROLL TO EXPLORE'));
  });

  test('each section can be highlighted as the active desktop navbar link', () => {
    for (const item of navItems) {
      const markup = renderToStaticMarkup(React.createElement(Navbar, { activeNav: item.label, onNavigate: () => {} }));
      assert(markup.includes(`href="#${item.sectionId}" aria-current="location"`), item.label);
      assert.equal(markup.split('aria-current="location"').length - 1, 1);
    }
  });
} finally {
  await server.close();
}
