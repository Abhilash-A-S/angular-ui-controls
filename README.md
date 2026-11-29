# Angular UI Controls

23 standalone Angular UI components built with Angular Material for Angular 20 forms and data-entry screens. Includes text and number inputs, searchable and grouped selects, date and time controls, file upload, a rich-text editor, and a PDF viewer. Form controls integrate with Angular Forms.

## Install

In your Angular 20 application, install the current release candidate from npm. The peer dependency ranges are listed in the package manifest.

```bash
npm install angular-ui-controls@next
```

## Set up your app

Keep your existing Angular Material theme. If you need one, add a prebuilt theme to the application's `styles` array in `angular.json`, before your application stylesheet.

```json
"styles": [
  "node_modules/@angular/material/prebuilt-themes/azure-blue.css",
  "src/styles.scss"
]
```

Add the following providers to your standalone app configuration. Reuse any matching providers already configured by your app. If you already use ngx-translate, keep your current language and loader configuration.

```ts
// app.config.ts
import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideTranslateService } from '@ngx-translate/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideAnimationsAsync(),
    provideTranslateService({ lang: 'en', fallbackLang: 'en' }),
  ],
};
```

## Quick start

Add a text input and searchable select to a standalone component. Use a unique `inputId` for each instance.

```ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SearchableSelectComponent } from 'angular-ui-controls/forms';
import { TextInputComponent } from 'angular-ui-controls/text-input';

@Component({
  selector: 'app-profile-form',
  imports: [FormsModule, TextInputComponent, SearchableSelectComponent],
  template: `
    <ui-text-input inputId="full-name" label="Full name" [(ngModel)]="fullName" />

    <ui-searchable-select
      inputId="department"
      label="Department"
      [options]="departments"
      [hideAllOption]="true"
      [(ngModel)]="department"
    />
  `,
})
export class ProfileFormComponent {
  fullName = '';
  departments = ['Engineering', 'Design', 'Support'];
  department: string | null = null;
}
```

For **reactive forms**, import `ReactiveFormsModule` and use `[formControl]` or `formControlName`. For standalone value binding, use `[(value)]`. Use one binding approach per control. When using `ngModel` inside a `<form>`, give the control a unique `name`.

## Component catalog

Import any component from `angular-ui-controls`. For a smaller entry point, use `angular-ui-controls/text-input` for the text input or `angular-ui-controls/forms` for the text input and searchable select.

| Component                   | Selector               | Use                                       | Reference                                                                                                                  |
| --------------------------- | ---------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `TextInputComponent`        | `ui-text-input`        | Single-line text                          | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/text-input.md)        |
| `NumberInputComponent`      | `ui-number-input`      | Numeric values                            | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/number-input.md)      |
| `PasswordInputComponent`    | `ui-password-input`    | Password entry with a visibility toggle   | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/password-input.md)    |
| `SearchInputComponent`      | `ui-search-input`      | Search box with a search action           | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/search-input.md)      |
| `SearchFilterComponent`     | `ui-search-filter`     | Search box with a category filter         | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/search-filter.md)     |
| `AutocompleteComponent`     | `ui-autocomplete`      | Suggestions while typing                  | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/autocomplete.md)      |
| `SearchableSelectComponent` | `ui-searchable-select` | Searchable option list                    | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/searchable-select.md) |
| `AdvancedSelectComponent`   | `ui-advanced-select`   | Grouped options and multiple selection    | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/advanced-select.md)   |
| `DatePickerComponent`       | `ui-date-picker`       | Single date                               | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/date-picker.md)       |
| `DateRangePickerComponent`  | `ui-date-range-picker` | Start and end dates                       | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/date-range-picker.md) |
| `DateTimePickerComponent`   | `ui-date-time-picker`  | Date and time in one control              | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/date-time-picker.md)  |
| `TimePickerComponent`       | `ui-time-picker`       | Time of day                               | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/time-picker.md)       |
| `TimeInputComponent`        | `ui-time-input`        | Separate hour and minute inputs           | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/time-input.md)        |
| `CheckboxComponent`         | `ui-checkbox`          | Boolean selection                         | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/checkbox.md)          |
| `SlideToggleComponent`      | `ui-slide-toggle`      | On/off setting                            | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/slide-toggle.md)      |
| `RadioGroupComponent`       | `ui-radio-group`       | One choice from a set                     | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/radio-group.md)       |
| `SegmentedControlComponent` | `ui-segmented-control` | A compact row of choices                  | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/segmented-control.md) |
| `SelectionListComponent`    | `ui-selection-list`    | A list of selectable items                | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/selection-list.md)    |
| `FileUploadComponent`       | `ui-file-upload`       | Local file selection                      | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/file-upload.md)       |
| `ActionMenuComponent`       | `ui-action-menu`       | A menu of actions                         | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/action-menu.md)       |
| `TextAreaComponent`         | `ui-text-area`         | Multiline text with optional highlighting | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/text-area.md)         |
| `RichTextEditorComponent`   | `ui-rich-text-editor`  | Editing formatted HTML                    | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/rich-text-editor.md)  |
| `PdfViewerComponent`        | `ui-pdf-viewer`        | An embedded PDF preview                   | [API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/pdf-viewer.md)        |

Each API page covers the component’s inputs, outputs, payloads, and public members. The same Markdown files are included in the npm package under `docs/api`. [Browse the complete API](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/docs/api/README.md)

### Select controls

For options shaped like `{ id: 1, name: 'Engineering' }`, set `labelKey="name"` and `valueKey="id"`. Use `[grouped]="true"`, `groupLabelKey`, and `groupChildrenKey` for grouped advanced-select data. Set `[multiple]="true"` for multi-selection. `[itemSize]` sets the fixed virtual row height in pixels.

### Rich-text editor

Add `node_modules/ckeditor5/ckeditor5.css` to your application's global styles. The control reads and writes HTML strings. Configure `[licenseKey]` for your CKEditor usage. CKEditor is licensed separately from this library. [CKEditor licensing](https://ckeditor.com/docs/ckeditor5/latest/getting-started/licensing/license-key-and-activation.html)

### PDF viewer

Pass a trusted document URL through `[pdfUrl]`. Supported schemes are HTTP, HTTPS, and blob. Relative paths resolve against your app's base URL. The viewer embeds the URL in an unsandboxed iframe and does not validate the response as a PDF.

## Source and support

- [Source code and playground setup](https://github.com/Abhilash-A-S/angular-ui-controls)
- [Report an issue](https://github.com/Abhilash-A-S/angular-ui-controls/issues)

## License

MIT. Third-party dependencies retain their own licenses.

## Run the playground from source

Use Node.js 22.12 or newer on the Node 22 release line. From the repository root, run the following and open `http://localhost:6006`.

```bash
npm ci
npm run build
npm start
```

The playground shows all 23 controls with light and dark themes.

## Development checks

```bash
npm test
npx playwright-core install chromium
npm run test:browser
npm run verify:consumer -- --browser
```

`npm test` checks formatting, public bindings, unit tests and production builds. The browser suite covers desktop and touch-width workflows. The consumer check installs the built tarball in a fresh Angular app.

For release changes, update both this README and `projects/ui-controls/README.md`. The library build packs the latter for the npm package page. See [CONTRIBUTING.md](CONTRIBUTING.md).
