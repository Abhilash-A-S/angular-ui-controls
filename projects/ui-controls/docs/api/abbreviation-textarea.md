# AbbreviationTextareaComponent

Standalone textarea with abbreviation and restricted-word highlighting.

Selector `ui-abbreviation-textarea`.

## Usage

```ts
import { AbbreviationTextareaComponent } from 'angular-ui-controls/forms';
```

Add `AbbreviationTextareaComponent` to the host component's imports.

```html
<ui-abbreviation-textarea [(value)]="notes" />
```

Example fields in the host component.

```ts
notes = '';
```

## Inputs

| Input              | Type                                  | Required | Default                                                     | Description                   |
| ------------------ | ------------------------------------- | -------- | ----------------------------------------------------------- | ----------------------------- |
| `id`               | `string`                              | No       | `ui-abbreviation-${AbbreviationTextareaComponent.nextId++}` | —                             |
| `placeholder`      | `string`                              | No       | `''`                                                        | —                             |
| `accessibleLabel`  | `string`                              | No       | `''`                                                        | —                             |
| `disabled`         | `boolean`                             | No       | `false`                                                     | —                             |
| `required`         | `boolean`                             | No       | `false`                                                     | —                             |
| `readOnly`         | `boolean`                             | No       | `false`                                                     | **Deprecated.** Use readonly. |
| `readonly`         | `boolean`                             | No       | `false`                                                     | —                             |
| `maxLength`        | `number \| null`                      | No       | `null`                                                      | —                             |
| `minRows`          | `number`                              | No       | `3`                                                         | —                             |
| `maxRows`          | `number`                              | No       | `6`                                                         | —                             |
| `preventCopy`      | `boolean`                             | No       | `false`                                                     | —                             |
| `preventCut`       | `boolean`                             | No       | `false`                                                     | —                             |
| `preventPaste`     | `boolean`                             | No       | `false`                                                     | —                             |
| `abbreviationList` | `AbbreviationEntry[]`                 | No       | `[]`                                                        | —                             |
| `restrictedWords`  | `AbbreviationEntry[]`                 | No       | `[]`                                                        | —                             |
| `mentionConfig`    | `AbbreviationMentionConfig[] \| null` | No       | `null`                                                      | —                             |
| `assistantFieldId` | `string`                              | No       | `''`                                                        | —                             |
| `value`            | `string`                              | No       | `''`                                                        | —                             |

## Outputs

| Output              | Payload      | When it fires |
| ------------------- | ------------ | ------------- |
| `valueChange`       | `string`     | —             |
| `controlTextChange` | `string`     | —             |
| `focusIn`           | `FocusEvent` | —             |
| `focusOut`          | `FocusEvent` | —             |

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

| Property           | Type                              | Description |
| ------------------ | --------------------------------- | ----------- |
| `input`            | `ElementRef<HTMLTextAreaElement>` | —           |
| `highlight`        | `ElementRef<HTMLElement>`         | —           |
| `stateChanges`     | `Subject<void>`                   | —           |
| `controlType`      | `"ui-abbreviation-textarea"`      | —           |
| `autofilled`       | `false`                           | —           |
| `focused`          | `boolean`                         | —           |
| `errorState`       | `boolean`                         | —           |
| `describedBy`      | `string`                          | —           |
| `tokens`           | `HighlightToken[]`                | —           |
| `mentionOptions`   | `any`                             | —           |
| `empty`            | `boolean`                         | —           |
| `shouldLabelFloat` | `boolean`                         | —           |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                         | Description |
| ------------------- | ------------------------------------------------- | ----------- |
| `writeValue`        | `(value: string \| null): void`                   | —           |
| `registerOnChange`  | `(fn: (value: string) => void): void`             | —           |
| `registerOnTouched` | `(fn: () => void): void`                          | —           |
| `setDisabledState`  | `(disabled: boolean): void`                       | —           |
| `setDescribedByIds` | `(ids: string[]): void`                           | —           |
| `onContainerClick`  | `(): void`                                        | —           |
| `onInput`           | `(event: Event): void`                            | —           |
| `onFocus`           | `(event: FocusEvent): void`                       | —           |
| `onBlur`            | `(event: FocusEvent): void`                       | —           |
| `syncScroll`        | `(): void`                                        | —           |
| `block`             | `(event: ClipboardEvent, prevent: boolean): void` | —           |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/utilities/abbreviation-textarea.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
