import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { createRequire } from 'node:module';
import { chromium, firefox, webkit } from 'playwright-core';

const root = resolve(process.argv[2]);
const types = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.html': 'text/html',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
};
const server = createServer(async (req, res) => {
  const file = resolve(root, '.' + new URL(req.url, 'http://localhost').pathname);
  if (file !== root && !file.startsWith(root + sep)) return res.writeHead(403).end();
  const target = file === root ? resolve(root, 'index.html') : file;
  try {
    const content = await readFile(target);
    res
      .writeHead(200, { 'content-type': types[extname(target)] ?? 'application/octet-stream' })
      .end(content);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
let browser;
try {
  const engine = { chromium, firefox, webkit }[process.env.UI_BROWSER_ENGINE || 'chromium'];
  browser = await engine.launch({
    executablePath: process.env.UI_BROWSER_EXECUTABLE || undefined,
    ...(engine === firefox ? { firefoxUserPrefs: { 'pdfjs.disabled': false } } : {}),
  });
  for (const width of [1280, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: 840 },
      hasTouch: width < 500,
      isMobile: width < 500 && engine !== firefox,
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    page.setDefaultTimeout(8000);
    await page.goto('http://127.0.0.1:' + server.address().port);
    const edit = page.locator('ui-rich-text-editor [contenteditable=true]');
    await edit.waitFor();
    const card = (name) =>
      page.locator('article').filter({ has: page.getByRole('heading', { name, exact: true }) });
    assert.equal(await page.locator('article').count(), 23);
    for (const [id, value] of [
      ['name', 'Browser test'],
      ['quantity', '37'],
      ['password', 'example'],
      ['searchText', 'Sample'],
      ['searchFilter-search', 'Filter text'],
    ]) {
      await page.locator('#' + id).fill(value);
      await page.locator('#' + id).press('Tab');
      assert.equal(await page.locator('#' + id).inputValue(), value);
    }
    await card('Password input').getByRole('button').click();
    assert.equal(await page.locator('#password').getAttribute('type'), 'text');
    await page.locator('#country').fill('Ind');
    await page.getByRole('option', { name: 'India', exact: true }).click();
    const rowHeight = width < 500 ? 48 : 46;
    const selectAt = async (id, optionName, position) => {
      const trigger = page.locator(id);
      await trigger.press('Enter');
      const panel = page.locator(`[id="${await trigger.getAttribute('aria-controls')}"]`);
      const viewport = panel.locator('cdk-virtual-scroll-viewport');
      const row = viewport.locator('.ui-virtual-option').first();
      await row.waitFor();
      await row.evaluate((element) =>
        Promise.all(element.getAnimations().map((animation) => animation.finished)),
      );
      assert.equal(await row.evaluate((element) => element.offsetHeight), rowHeight);
      await viewport.evaluate((element, fraction) => {
        element.scrollTop = (element.scrollHeight - element.clientHeight) * fraction;
      }, position);
      await panel.getByRole('option', { name: optionName, exact: true }).click();
    };
    await selectAt('#department', 'Regional office 38', 0.5);
    assert.match(await card('Searchable select').innerText(), /Value: 41/);
    await selectAt('#department', 'Regional office 75', 1);
    assert.match(await card('Searchable select').innerText(), /Value: 78/);
    await selectAt('#advancedDepartments', 'Product role 37', 0.5);
    await page.keyboard.press('Escape');
    assert.match(await card('Advanced select').innerText(), /Product role 37/);
    await selectAt('#advancedDepartments', 'Product role 75', 1);
    await page.keyboard.press('Escape');
    assert.match(await card('Advanced select').innerText(), /Product role 75/);
    for (const id of ['date', 'rangeStart', 'rangeEnd', 'dateTime']) {
      await page.locator('#' + id).fill('11/20/2026');
      await page.locator('#' + id).press('Tab');
    }
    await page.locator('#timePicker').fill('09:30');
    await page.locator('#timeHr').fill('09');
    await page.locator('#timeMin').fill('45');
    await card('Checkbox').getByRole('checkbox').press('Space');
    assert.match(await card('Checkbox').innerText(), /true/);
    await card('Slide toggle').getByRole('switch').press('Space');
    assert.match(await card('Slide toggle').innerText(), /false/);
    await card('Radio button').getByRole('radio', { name: 'High' }).check();
    await card('Segmented control').getByRole('button', { name: 'Weekly' }).press('Enter');
    await card('Selection list').getByRole('option', { name: 'Audit log' }).click();
    await card('File upload')
      .locator('input[type=file]')
      .setInputFiles({
        name: 'sample.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('example'),
      });
    assert.match(await card('File upload').innerText(), /sample.txt/);
    await card('Action menu').getByRole('button').press('Enter');
    await page.getByRole('menuitem', { name: 'Edit' }).click();
    assert.match(await card('Action menu').innerText(), /Last action: Edit/);
    await card('Highlighted textarea').getByRole('textbox').fill('New API note');
    await edit.fill('Saved editor test');
    await edit.press('Control+a');
    await edit.press('Control+b');
    await card('Rich text editor').getByRole('button', { name: 'Save draft' }).click();
    assert.match(
      await page.evaluate(() => localStorage.getItem('ui-controls-editor-draft')),
      /<strong>Saved editor test<\/strong>/,
    );
    await page.reload();
    await edit.waitFor();
    assert.equal(await edit.locator('strong').innerText(), 'Saved editor test');
    await card('PDF viewer').getByRole('button').click();
    const pdfFrame = page.locator('ui-pdf-viewer iframe');
    const pdfUrl = new URL(await pdfFrame.getAttribute('src'));
    assert.equal(pdfUrl.pathname, '/sample.pdf');
    const pdf = await page.request.get(pdfUrl.href);
    assert.equal(pdf.status(), 200);
    assert.match(pdf.headers()['content-type'], /application\/pdf/);
    assert.match((await pdf.body()).toString('latin1'), /^%PDF-/);
    if (engine === firefox) {
      await pdfFrame.scrollIntoViewIfNeeded();
      const viewer = pdfFrame.contentFrame().locator('#viewer');
      await viewer.locator('.page canvas').first().waitFor();
      await viewer.getByText('Angular UI Controls', { exact: true }).waitFor();
      assert.equal(await viewer.locator('.page').count(), 1);
    }
    await page.addScriptTag({
      path: createRequire(import.meta.url).resolve('axe-core/axe.min.js'),
    });
    const violations = await page.evaluate(async () =>
      (
        await window.axe.run(document, {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] },
        })
      ).violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    );
    assert.deepEqual(violations, []);
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      true,
    );
    assert.deepEqual(errors, []);
    console.log(
      '23 control workflows and automated accessibility checks passed at ' + width + 'px.',
    );
    await context.close();
  }
} finally {
  await browser?.close();
  server.close();
}
