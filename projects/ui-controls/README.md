# Angular UI Controls

Reusable Angular 20 controls with `ui-` selectors, Angular Forms support, and local input utilities.

**Release candidate — not yet published.** Package: `angular-ui-controls`. This build includes compatibility bindings and regression tests. It is not a claim of complete production certification.

The source demo includes all 23 main controls.

## Install the packaged library

From the source workspace, run `npm ci` and `npm run pack:library` to generate the tarball in the workspace root. Then install it from your Angular 20 application:

```bash
npm install /path/to/angular-ui-controls-0.1.0-rc.2.tgz
```

After publication, use `npm install angular-ui-controls@next` for the candidate. The package declares its Angular Material, translation, date, selection, mentions, and editor peer dependencies. Configure a Material theme, animations and translations in the host application. Built-in icons are bundled. Consumer-supplied menu/option SVG icons require host registration. The controls include their layout, spacing and alignment styles. Bootstrap is optional.

```ts
import { FormsModule } from '@angular/forms';
import { TextInputComponent } from 'angular-ui-controls/forms';
// Add both to your standalone component's imports.
```

```html
<ui-text-input inputId="first-name" label="First name" [(ngModel)]="firstName" />
```

Reactive Forms bindings are also supported. For use outside Angular Forms, prefer `[(value)]`. Do not bind `ngModel`, `formControl` and `value` simultaneously on one control.

## Naming and compatibility

- `value` / `valueChange` are the canonical raw-value bindings. Existing Angular inputs and outputs retain their names. The deprecated `inputModelValue` accessors forward direct component-instance reads and writes.
- Prefer `ui-radio-group` / `RadioGroupComponent`; `ui-radio-button` / `RadioButtonComponent` remain compatible.
- Prefer `SegmentOption` and `LanguageService`; existing exports remain available.
- Textarea focus state is `isFocused`; counters use `characterCount`, `remainingCharacters` and `shouldShowRemainingCharacters`.
- `maxLength` takes precedence over the legacy character-limit input `wordsLimit`.
- Programmatic writes no longer emit user-change notifications or mark controls touched. Focus leaving the control marks it touched.
- Number-input user edits now emit `number | null`. Password entry preserves leading spaces.
- Date controls use the Moment date adapter; existing adapter-dependent values are preserved. Search-filter values retain `{searchVal, selectVal}` for compatibility.

## Choosing an import

Use `angular-ui-controls/forms` for `TextInputComponent` and `SearchableSelectComponent`. The forms entry point does not import the date adapters or CKEditor. The root entry point continues to export all 23 controls. npm installs the full package's required peers in both cases.

## PDF viewer

Pass a PDF URL from a source your application trusts. The viewer accepts HTTPS, HTTP, same-origin or other relative URLs resolved against the host application's base URL, and blob URLs created by the host. It embeds the URL in an iframe without a sandbox and does not verify the response type or content. Validate any URLs supplied by users or external data before passing them to the viewer. If your application creates a blob URL, revoke it when the preview is no longer needed.

## Rich-text editor

Import `RichTextEditorComponent` from the root entry point and include `ckeditor5/ckeditor5.css` in your application's global styles. Bind an HTML string using Angular Forms or `[(value)]`. The demo's **Save draft** button stores that HTML in browser storage and restores it on reload. A production application supplies its own persistence.

```html
<ui-rich-text-editor inputId="notes" [(ngModel)]="notesHtml" [licenseKey]="editorLicenseKey" />
```

The demo uses the CKEditor license setting `GPL`. Configure your host's CKEditor license key for your deployment. Check the CKEditor license terms separately from the library's MIT license. If loading fails, subscribe to `editorLoadFailed` for the original error. Multiple installed copies of CKEditor core can cause `ckeditor-duplicated-modules`. The workspace lockfile resolves one copy.

## Select API

| Purpose                             | Preferred API                                    | Compatibility                                                     |
| ----------------------------------- | ------------------------------------------------ | ----------------------------------------------------------------- |
| Raw form value                      | `[(ngModel)]`, reactive forms, or `[(value)]`    | Existing event-specific payloads remain available.                |
| Group advanced options              | `[grouped]`, `groupLabelKey`, `groupChildrenKey` | `isGroupingEnabled` forwards to the same setting.                 |
| Show the search toggle-all checkbox | `showToggleAllCheckbox`                          | `showSearchCheckbox` also enables it.                             |
| Include a selectable “All” item     | `enableAllOption` on advanced select             | This controls the list item independently of the search checkbox. |
| Select event metadata               | `value`, `fieldName`                             | `modelValue`, `textFieldName` carry the same event values.        |
| Panel state                         | `panelOpenChange.isOpen`                         | `selectionChange` on the panel event also carries the boolean.    |

For grouped data choose `labelKey` and `valueKey` for the children. Use `displayFields` and `layoutMode` for option presentation, `hiddenKey` for filtering, and `serverSideSearch` with `searchTextChange` when the host provides filtered options.

## Browser checks

Run `npm test`, `npx playwright-core install chromium`, and `npm run test:browser`. Set `UI_BROWSER_EXECUTABLE` to use an existing browser executable. Run `npm run verify:consumer -- --browser` for a strict npm install, a lightweight production build and browser tests against the installed package. The browser suite exercises desktop and mobile viewports, keyboard actions, accessibility checks, virtual scrolling, and saving formatted editor content. Physical screen-reader testing is a separate manual check.
