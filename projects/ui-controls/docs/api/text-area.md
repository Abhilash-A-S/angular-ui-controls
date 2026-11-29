# TextAreaComponent

Multiline text with optional highlighting.

Selector `ui-text-area`.

## Usage

```ts
import { TextAreaComponent } from 'angular-ui-controls';
```

Add `TextAreaComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-text-area
  inputId="notes"
  label="Notes"
  [(ngModel)]="notes"
  [useAbbreviationHighlight]="true"
  [abbreviationList]="abbreviations"
  [restrictedWords]="restricted"
  [maxLength]="300"
/>
```

Example fields in the host component.

```ts
notes = 'API integration';
abbreviations = [{ abbreviation: 'API', remarks: 'Application Programming Interface' }];
restricted = [{ word: 'restricted' }];
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input                       | Type                                  | Required | Default                                                                        | Description                                                                                                                       |
| --------------------------- | ------------------------------------- | -------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `inputId`                   | `string`                              | Yes      | —                                                                              | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                         |
| `showExpandButton`          | `boolean`                             | No       | `false`                                                                        | Show the optional inline editor expansion action.                                                                                 |
| `resize`                    | `boolean`                             | No       | `false`                                                                        | Enables or disables textarea resize.                                                                                              |
| `preventCopyPasteCut`       | `boolean`                             | No       | `false`                                                                        | Blocks copy, cut, and paste on the field when enabled.                                                                            |
| `minRows`                   | `number`                              | No       | `3`                                                                            | Minimum visible textarea rows passed to the existing textarea configuration.                                                      |
| `maxRows`                   | `number`                              | No       | `6`                                                                            | Maximum textarea rows passed to the existing textarea configuration.                                                              |
| `columns`                   | `number`                              | No       | `0`                                                                            | Textarea column count passed to the native cols attribute.                                                                        |
| `label`                     | `string`                              | No       | `''`                                                                           | Label text or translation key displayed for this control.                                                                         |
| `maxLength`                 | `number`                              | No       | `0`                                                                            | Maximum allowed characters.                                                                                                       |
| `showCharacterCount`        | `boolean`                             | No       | `true`                                                                         | Controls display of the existing character-count indicator.                                                                       |
| `errorMessage`              | `string`                              | No       | `''`                                                                           | Error message or translation key displayed when validation fails.                                                                 |
| `required`                  | `boolean`                             | No       | `false`                                                                        | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `showRemainingCharacters`   | `boolean`                             | No       | `false`                                                                        | Shows the remaining-character indicator when the existing focus/maxLength conditions allow it.                                    |
| `fieldName`                 | `string \| number \| undefined`       | No       | `undefined`                                                                    | Consumer-defined field identifier included in event metadata.                                                                     |
| `placeholder`               | `string`                              | No       | `''`                                                                           | Hint text or translation key displayed while the control is empty.                                                                |
| `readonly`                  | `boolean`                             | No       | `false`                                                                        | Requests the existing read-only behavior without disabling the parent form control.                                               |
| `mentionsList`              | `any`                                 | No       | `[]`                                                                           | Mention list for @ mentions.                                                                                                      |
| `mentionConfig`             | `MentionConfig`                       | No       | `{     labelKey: 'abbreviation',     mentionSelect: this.onMentionSelect,   }` | Mention configuration.                                                                                                            |
| `useAbbreviationHighlight`  | `boolean`                             | No       | `false`                                                                        | Enables abbreviation highlight textarea.                                                                                          |
| `abbreviationList`          | `AbbreviationEntry[]`                 | No       | `[]`                                                                           | Allowed abbreviations.                                                                                                            |
| `enableArabicInput`         | `boolean`                             | No       | `false`                                                                        | Passes the Arabic typing flag to the existing utility directive.                                                                  |
| `restrictedWords`           | `AbbreviationEntry[]`                 | No       | `[]`                                                                           | Restricted words list.                                                                                                            |
| `abbreviationMentionConfig` | `AbbreviationMentionConfig[] \| null` | No       | `null`                                                                         | Optional replacement configuration for abbreviation mentions; null uses the component-built configuration.                        |
| `trimOnBlur`                | `boolean`                             | No       | `false`                                                                        | Trims leading and trailing whitespace when the textarea loses focus.                                                              |
| `assistantFieldId`          | `string`                              | No       | `''`                                                                           | Value written to the existing ChatGptAttr DOM attribute for field discovery.                                                      |
| `disabled`                  | `boolean`                             | No       | `false`                                                                        | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`                  | `string`                              | No       | `''`                                                                           | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`                     | `any`                                 | No       | `null`                                                                         | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output            | Payload | When it fires                                                                                                                                                          |
| ----------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `valueChanged`    | `any`   | Emits the existing value-change payload; remains separate from modelChange. Emits `{ value: any; textFieldName: string \| number \| undefined; labelField: string; }`. |
| `expandRequested` | `any`   | Emits when the expand or collapse action changes the textarea size. Payload `{ expanded: boolean; value: any; }`.                                                      |
| `inputChanged`    | `any`   | Emits when the user edits the field. Emits `{ changeEvent: Event; modelValue: any; fieldName: string \| number \| undefined; }`.                                       |
| `itemSelected`    | `any`   | Emits when an abbreviation is picked from the mention list.                                                                                                            |
| `valueChange`     | `any`   | Emits the raw value once per committed user edit. Supports `[(value)]`.                                                                                                |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface AbbreviationEntry extends HighlightEntry {}

export interface HighlightEntry {
  abbreviation?: string;
  word?: string;
  text?: string;
  remarks?: string;
  [key: string]: unknown;
}

export interface AbbreviationMentionConfig {
  items: any[];
  triggerChar?: string;
  labelKey?: string;
  isShortCut?: boolean;
  mentionSelect?: (item: any) => string;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property                           | Type                          | Description                                                                                |
| ---------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------ |
| `container`                        | `ViewContainerRef`            | —                                                                                          |
| `expandInput`                      | `boolean`                     | Indicates whether expandable view is active.                                               |
| `modelValue`                       | `any`                         | Internal model getter/setter backed by the shared control value.                           |
| `selectedLanguage`                 | `Language`                    | —                                                                                          |
| `arabicLanguage`                   | `string`                      | —                                                                                          |
| `isFocused`                        | `boolean`                     | —                                                                                          |
| `showWordsLimitLabel`              | `boolean`                     | **Deprecated.** Use isFocused when inspecting focus state.                                 |
| `shouldShowRemainingCharacters`    | `boolean`                     | —                                                                                          |
| `characterCount`                   | `number`                      | —                                                                                          |
| `remainingCharacters`              | `number`                      | —                                                                                          |
| `abbreviationHighlightMentionList` | `AbbreviationMentionConfig[]` | —                                                                                          |
| `onChange`                         | `(value: any) => void`        | —                                                                                          |
| `onTouched`                        | `() => void`                  | —                                                                                          |
| `onChangeCallback`                 | `(value: T \| null) => void`  | Standard change and touch callbacks.                                                       |
| `onTouchedCallback`                | `() => void`                  | —                                                                                          |
| `effectiveId`                      | `string`                      | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method                   | Signature                                   | Description                                                                              |
| ------------------------ | ------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `updateChanges`          | `(): void`                                  | Emits value changes and updates form control.                                            |
| `changeTextareaValue`    | `(e: Event): void`                          | Handles native textarea input change.                                                    |
| `writeValue`             | `(value: any): void`                        | Writes value from form control.                                                          |
| `onTextAreaFocus`        | `(): void`                                  | Shows remaining characters on focus.                                                     |
| `onTextAreaBlur`         | `(): void`                                  | Hides remaining characters on blur.                                                      |
| `openExpandableTextArea` | `(): void`                                  | Toggle the inline expanded editor and notify consumers.                                  |
| `expandButton`           | `(): void`                                  | —                                                                                        |
| `onMentionSelect`        | `(selection: { remarks: string; }): string` | Handles mention selection.                                                               |
| `configureId`            | `(): void`                                  | —                                                                                        |
| `commitValue`            | `(value?: any \| null): void`               | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`         | `(event: FocusEvent): void`                 | Touch the outer control only when focus leaves the whole composite control.              |
| `registerOnChange`       | `(fn: (value: any \| null) => void): void`  | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched`      | `(fn: () => void): void`                    | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`       | `(isDisabled: boolean): void`               | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/text-area/text-area.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
