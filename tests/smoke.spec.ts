import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/** Every page template, with one real instance of each dynamic route. */
const pages = [
  { path: '/', name: 'home' },
  { path: '/projects/', name: 'projects' },
  { path: '/projects/stuff-locator/', name: 'case study' },
  { path: '/writing/', name: 'writing' },
  { path: '/cv/', name: 'cv' },
  { path: '/about/', name: 'about' },
];

const themes = ['light', 'dark'] as const;

async function expectNoAxeViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();
  const summary = violations.map(
    ({ id, nodes }) => `${id}: ${nodes.map((n) => n.target).join(', ')}`,
  );
  expect(summary).toEqual([]);
}

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
}

for (const { path, name } of pages) {
  for (const colorScheme of themes) {
    test(`${name} (${path}) loads and passes axe in ${colorScheme} theme`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expectNoHorizontalOverflow(page);
      await expectNoAxeViolations(page);
    });
  }
}

test('unknown paths get the styled 404 page', async ({ page }) => {
  const response = await page.goto('/no-such-page/');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Page not found');
  await expectNoAxeViolations(page);
});

test('drafts are not published', async ({ page }) => {
  const response = await page.goto('/writing/draft-example/');
  expect(response?.status()).toBe(404);
  await page.goto('/writing/');
  await expect(page.getByText('Draft example')).toHaveCount(0);
});

test('Writing is linked only once a post is published', async ({ page }) => {
  await page.goto('/writing/');
  const empty = (await page.getByText('Nothing published yet.').count()) > 0;
  const writingLink = page
    .getByRole('navigation', { name: 'Main' })
    .getByRole('link', { name: 'Writing' });
  await expect(writingLink).toHaveCount(empty ? 0 : 1);
  await expect(page.locator('footer a[href="/rss.xml"]')).toHaveCount(empty ? 0 : 1);
});

test('theme toggle switches and remembers the theme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Dark theme' });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('feeds and sitemap are generated', async ({ request }) => {
  const rss = await request.get('/rss.xml');
  expect(rss.ok()).toBe(true);
  expect(await rss.text()).toContain('<rss');
  const sitemap = await request.get('/sitemap-index.xml');
  expect(sitemap.ok()).toBe(true);
});
