import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const scratch = mkdtempSync(join(tmpdir(), 'ui-controls-consumer-'));
const app = join(scratch, 'consumer');
const npmCli = process.env.npm_execpath;
if (!npmCli) throw new Error('Run this check with npm run verify:consumer');
const cliVersion = JSON.parse(
  readFileSync('node_modules/@angular/cli/package.json', 'utf8'),
).version;

function runNpm(args, cwd, capture = false) {
  return execFileSync(process.execPath, [npmCli, ...args], {
    cwd,
    encoding: 'utf8',
    stdio: capture ? ['ignore', 'pipe', 'inherit'] : 'inherit',
  });
}

try {
  runNpm(['run', 'build'], process.cwd());
  const [tarball] = JSON.parse(
    runNpm(
      ['pack', './dist/ui-controls', '--pack-destination', scratch, '--json'],
      process.cwd(),
      true,
    ),
  );
  runNpm(
    [
      'exec',
      '--yes',
      '--package',
      `@angular/cli@${cliVersion}`,
      '--',
      'ng',
      'new',
      'consumer',
      '--defaults',
      '--skip-git',
      '--skip-install',
      '--skip-tests',
      '--package-manager=npm',
      '--ssr=false',
    ],
    scratch,
  );
  writeFileSync(
    join(app, 'src/main.ts'),
    `import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { provideTranslateService } from '@ngx-translate/core';
import { TextInputComponent } from 'angular-ui-controls/text-input';
import { SearchableSelectComponent } from 'angular-ui-controls/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule, TextInputComponent, SearchableSelectComponent],
  template: \`<ui-text-input inputId="name" [(ngModel)]="name" />
    <ui-searchable-select inputId="choice" [options]="choices" [(ngModel)]="choice" />\`,
})
class App {
  name = '';
  choices = ['First', 'Second'];
  choice = 'First';
}
bootstrapApplication(App, { providers: [provideHttpClient(), provideTranslateService()] });
`,
  );
  runNpm(
    [
      'install',
      join('..', tarball.filename),
      '--strict-peer-deps',
      '--legacy-peer-deps=false',
      '--no-audit',
      '--no-fund',
    ],
    app,
  );
  runNpm(['ls', '--all', '--omit=optional'], app, true);
  const version = JSON.parse(
    readFileSync(join(app, 'node_modules/@angular/core/package.json'), 'utf8'),
  ).version;
  if (!version.startsWith('20.')) throw new Error('Expected an Angular 20 consumer');
  runNpm(['run', 'build', '--', '--stats-json'], app);
  const stats = JSON.parse(readFileSync(join(app, 'dist/consumer/stats.json'), 'utf8'));
  const heavyModules = Object.keys(stats.inputs).filter((path) =>
    /node_modules\/(?:ckeditor5|@ckeditor|moment|@ngxmc)\//.test(path),
  );
  if (heavyModules.length)
    throw new Error('Unexpected editor/date code in the forms bundle: ' + heavyModules.join(', '));
  // Measure the same two-control screen with the select loaded when it enters the viewport.
  const mainFile = join(app, 'src/main.ts');
  const eagerSource = readFileSync(mainFile, 'utf8');
  writeFileSync(
    mainFile,
    eagerSource.replace(
      /<ui-searchable-select[^>]+\/>/,
      (select) =>
        '@defer (on viewport) { ' + select + ' } @placeholder { <span>Loading choices…</span> }',
    ),
  );
  console.log('Production build with viewport-deferred selection');
  runNpm(['run', 'build'], app);
  if (process.argv.includes('--browser')) {
    cpSync('projects/demo/src', join(app, 'src'), { recursive: true });
    cpSync('projects/demo/public', join(app, 'public'), { recursive: true });
    const configFile = join(app, 'angular.json');
    const config = JSON.parse(readFileSync(configFile, 'utf8'));
    config.projects.consumer.architect.build.options.styles = [
      'src/styles.scss',
      'ckeditor5/ckeditor5.css',
    ];
    // Use the workspace demo's budget for the separate, full-catalog application.
    delete config.projects.consumer.architect.build.configurations.production.budgets;
    writeFileSync(configFile, JSON.stringify(config));
    runNpm(['run', 'build'], app);
    execFileSync(
      process.execPath,
      [resolve('tools/test-browser.mjs'), join(app, 'dist/consumer/browser')],
      { stdio: 'inherit' },
    );
  }
  console.log(`Packed library installed and built in a fresh Angular ${version} application.`);
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
