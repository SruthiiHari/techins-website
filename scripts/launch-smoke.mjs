import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const base = 'http://127.0.0.1:4173';
const browser = await chromium.launch({ headless: true });
const sizes = [{ width: 360, height: 800 }, { width: 768, height: 1024 }, { width: 1024, height: 768 }, { width: 1440, height: 900 }];
const routes = ['/', '/about', '/edutins', '/resins', '/innovins', '/systins', '/courses', '/courses/lifewise', '/join', '/contact'];
const failures = [];
await mkdir('qa-screenshots', { recursive: true });
try {
  for (const viewport of sizes) {
    const page = await browser.newPage({ viewport, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    for (const path of routes) {
      try {
        const response = await page.goto(base + path, { waitUntil: 'domcontentloaded' });
        assert.equal(response.status(), 200);
        await page.locator('main h1').first().waitFor({ state: 'visible' });
        assert.equal(await page.locator('main h1').count(), 1, 'one main heading');
        await page.waitForFunction(() => document.title.includes('TECHINS'));
        assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://techins.in' + path);
        const widths = await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth, header: document.querySelector('.site-nav').scrollWidth }));
        assert.ok(widths.document <= widths.viewport + 2, JSON.stringify(widths));
        assert.ok(widths.header <= widths.viewport + 2, 'header overflow: ' + JSON.stringify(widths));
        if (['/', '/courses', '/contact'].includes(path)) {
          await page.screenshot({ path: 'qa-screenshots/' + viewport.width + '-' + (path.slice(1) || 'home') + '.png', animations: 'disabled' });
        }
        console.log('PASS', viewport.width, path);
      } catch (e) { failures.push(viewport.width + ' ' + path + ': ' + e.message); }
    }
    try {
      await page.goto(base, { waitUntil: 'domcontentloaded' });
      if (viewport.width < 1024) {
        await page.getByRole('button', { name: 'Open menu' }).click();
        await page.locator('#mobile-menu').getByRole('button', { name: 'Sectors' }).click();
        await page.locator('#mobile-sector-links a').first().waitFor({ state: 'visible' });
        await page.keyboard.press('Escape');
        assert.equal(await page.getByRole('button', { name: 'Open menu' }).getAttribute('aria-expanded'), 'false');
        await page.getByRole('button', { name: 'Open menu' }).click();
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.waitForFunction(() => document.body.style.overflow !== 'hidden');
      } else {
        const sectors = page.locator('.desktop-nav').getByRole('button', { name: 'Sectors' });
        await sectors.click();
        assert.equal(await sectors.getAttribute('aria-expanded'), 'true');
        await page.keyboard.press('Escape');
        assert.equal(await sectors.getAttribute('aria-expanded'), 'false');
      }
      assert.deepEqual(errors, []);
    } catch (e) { failures.push(viewport.width + ' navigation: ' + e.message); }
    await page.close();
  }

  const page = await browser.newPage({ reducedMotion: 'reduce' });
  try {
    await page.goto(base + '/courses/missing-course', { waitUntil: 'domcontentloaded' });
    await page.getByRole('heading', { name: 'Page not found' }).waitFor();
    await page.waitForFunction(() => document.querySelector('meta[data-techins-route-robots]')?.content.includes('noindex'));
    for (const audience of ['students', 'schools', 'researchers', 'organisations']) {
      await page.goto(base + '/contact?audience=' + audience, { waitUntil: 'domcontentloaded' });
      await page.locator('form.portal-form').waitFor();
    }
    await page.goto(base + '/contact?audience=constructor', { waitUntil: 'domcontentloaded' });
    await page.locator('form.contact-form').waitFor();
    let requests = 0;
    let mockSuccess = false;
    await page.route('https://example.invalid/techins-qa', async route => {
      requests++;
      const payload = route.request().postDataJSON();
      assert.equal(payload.email, 'qa@example.invalid');
      await route.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, json: mockSuccess ? { ok: true } : { ok: false, error: 'QA temporary failure' } });
    });
    await page.locator('[name=name]').fill('QA Test');
    await page.locator('[name=email]').fill('qa@example.invalid');
    await page.locator('[name=enquiryType]').selectOption({ index: 1 });
    await page.locator('[name=subject]').fill('Local QA');
    await page.locator('[name=message]').fill('This test never sends a real enquiry.');
    await page.locator('[name=attachment]').setInputFiles({ name: 'unsupported.exe', mimeType: 'application/octet-stream', buffer: Buffer.from('test') });
    await page.getByRole('button', { name: 'Send Enquiry' }).click();
    await page.getByText('This file type is not accepted.', { exact: false }).waitFor();
    assert.equal(requests, 0);
    await page.locator('[name=attachment]').setInputFiles([]);
    await page.getByRole('button', { name: 'Send Enquiry' }).click();
    await page.getByText('QA temporary failure').waitFor();
    mockSuccess = true;
    await page.getByRole('button', { name: 'Send Enquiry' }).click();
    await page.getByRole('heading', { name: 'Thank you.' }).waitFor();
    assert.equal(requests, 2);
    console.log('PASS invalid route, all audience forms, attachment rejection, mocked submission error and success');
  } catch (e) { failures.push('Forms and 404: ' + e.message); }
  await page.close();
} finally { await browser.close(); }
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
}
