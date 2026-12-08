import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

// Every built HTML page (except the meta-refresh stubs) is scanned.
function pages(dir = 'dist'): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return name === '_astro' || name === 'og' ? [] : pages(full);
    if (!name.endsWith('.html') || ['works-2.html', 'work-single.html'].includes(name)) return [];
    const rel = '/' + relative('dist', full).split(sep).join('/');
    return [rel.replace(/index\.html$/, '')];
  });
}

async function expectAccessible(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(' ')).join(', ')})`)).toEqual([]);
}

for (const theme of ['light', 'dark'] as const) {
  for (const path of pages()) {
    test(`${path} (${theme}) has no WCAG 2.2 AA violations`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem('theme', t), theme);
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en-CA');
      await expectAccessible(page);
    });
  }
}

test('skip link moves focus to main content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('project filter works with the keyboard and announces results', async ({ page }) => {
  await page.goto('/projects/');
  const fintech = page.getByRole('button', { name: 'Fintech' });
  await fintech.focus();
  await page.keyboard.press('Enter');
  await expect(fintech).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-filter-status]')).toHaveText(/1 project shown/);
});

test('theme toggle is a labelled, pressable button', async ({ page }) => {
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Switch colour theme' });
  const before = await page.locator('html').getAttribute('data-theme');
  await toggle.click();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', before ?? '');
});

test('every page has one h1, a canonical URL and valid JSON-LD', async ({ page }) => {
  for (const path of pages()) {
    if (path === '/404.html') continue;
    await page.goto(path);
    await expect(page.locator('h1'), path).toHaveCount(1);
    const canonical = await page.locator('link[rel=canonical]').getAttribute('href');
    expect(canonical, path).toBe(`https://nimeshpoudel.com.np${path}`);
    for (const block of await page.locator('script[type="application/ld+json"]').allTextContents()) {
      expect(() => JSON.parse(block), path).not.toThrow();
    }
  }
});
