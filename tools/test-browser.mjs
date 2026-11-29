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
    await page.locator('#department').press('Enter');
    const viewport = page.locator('.cdk-overlay-pane cdk-virtual-scroll-viewport');
    await viewport.evaluate((el) => el.scrollTo(0, el.scrollHeight));
    await page.getByRole('option', { name: 'Regional office 75', exact: true }).click();
    assert.match(await card('Searchable select').innerText(), /Value: 78/);
    await page.locator('#advancedDepartments').press('Enter');
    await page.getByRole('option', { name: 'Frontend', exact: true }).click();
    await page.keyboard.press('Escape');
    assert.match(await card('Advanced select').innerText(), /101/);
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
    assert.match(await page.locator('ui-pdf-viewer iframe').getAttribute('src'), /^blob:/);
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
