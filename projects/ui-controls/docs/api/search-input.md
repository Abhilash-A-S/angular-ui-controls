# SearchInputComponent

Search box with a search action.

Selector `ui-search-input`.

## Usage

```ts
import { SearchInputComponent } from 'angular-ui-controls';
```

Add `SearchInputComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-search-input
  inputId="searchText"
  label="Search"
  placeholder="Type to search..."
  [(ngModel)]="searchText"
/>
```

Example fields in the host component.

```ts
searchText = '';
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input                  | Type                                 | Required | Default     | Description                                                                                                                       |
| ---------------------- | ------------------------------------ | -------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `preventCopyPasteCut`  | `boolean`                            | No       | `false`     | Blocks copy, cut, and paste on the field when enabled.                                                                            |
| `inputId`              | `string`                             | Yes      | —           | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                         |
| `label`                | `string`                             | No       | `''`        | Label text or translation key displayed for this control.                                                                         |
| `searchDisabled`       | `boolean`                            | No       | `false`     | Disables the search text input independently of the search button.                                                                |
| `searchButtonDisabled` | `boolean`                            | No       | `false`     | Disables the search action button independently of the text input.                                                                |
| `fieldName`            | `string \| number`                   | No       | `undefined` | Consumer-defined field identifier included in event metadata.                                                                     |
| `placeholder`          | `string`                             | No       | `''`        | Hint text or translation key displayed while the control is empty.                                                                |
| `readonly`             | `boolean`                            | No       | `false`     | Requests the existing read-only behavior without disabling the parent form control.                                               |
| `maxLength`            | `number`                             | No       | `undefined` | Maximum number of characters allowed.                                                                                             |
| `searchButtonPosition` | `'before' \| 'after'`                | No       | `'after'`   | Determines where the search button is rendered relative to the input.                                                             |
| `inputType`            | `'text' \| 'number' \| 'percentage'` | No       | `'text'`    | Defines input behavior: number or percentage.                                                                                     |
| `errorMessage`         | `string`                             | No       | `''`        | Error message displayed when validation fails.                                                                                    |
| `required`             | `boolean`                            | No       | `false`     | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `searchButtonTooltip`  | `string`                             | No       | `''`        | Tooltip text or translation key for the search button.                                                                            |
| `disabled`             | `boolean`                            | No       | `false`     | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`             | `string`                             | No       | `''`        | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`                | `any`                                | No       | `null`      | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output          | Payload                       | When it fires                                                           |
| --------------- | ----------------------------- | ----------------------------------------------------------------------- |
| `modelChange`   | `SearchInputModelChangeEvent` | Emits a model-change event with field metadata.                         |
| `inputChanged`  | `SearchInputInputEvent`       | Emits when the user edits the field.                                    |
| `focusGained`   | `SearchInputFocusEvent`       | Emits when the inner field gains focus.                                 |
| `focusLost`     | `SearchInputBlurEvent`        | Emits when the inner field loses focus.                                 |
| `keyPressed`    | `SearchInputKeydownEvent`     | Emits on the inner field keydown event.                                 |
| `keyReleased`   | `SearchInputKeyupEvent`       | Emits on the inner field keyup event.                                   |
| `enterPressed`  | `SearchInputKeyEnterEvent`    | Emits when Enter is released in the inner field.                        |
| `inputClicked`  | `SearchInputClickEvent`       | Emits when the inner input is clicked.                                  |
| `searchClicked` | `SearchInputInfo`             | Emits when the search action is activated.                              |
| `valueChange`   | `any`                         | Emits the raw value once per committed user edit. Supports `[(value)]`. |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface SearchInputModelChangeEvent extends SearchInputInfo {
  /** Updated input value */
  modelChangeEvent: any;
}

export interface SearchInputInfo {
  /** Current input value */
  modelValue: any;

  /** Field identifier used by parent component */
  fieldName: string | number;

  /** Native input element reference (if inputId is provided) */
  inputRef?: Element | null;
}

export interface SearchInputInputEvent extends SearchInputInfo {
  /** Native input/change event */
  changeEvent: Event;
}

export interface SearchInputFocusEvent extends SearchInputInfo {
  /** Native focus event */
  focusEvent: FocusEvent;
}

export interface SearchInputBlurEvent extends SearchInputInfo {
  /** Native blur event */
  blurEvent: FocusEvent;
}

export interface SearchInputKeydownEvent extends SearchInputInfo {
  /** Native keyboard event */
  keyDownEvent: KeyboardEvent;
}

export interface SearchInputKeyupEvent extends SearchInputInfo {
  /** Native keyboard event */
  keyUpEvent: KeyboardEvent;
}

export interface SearchInputKeyEnterEvent extends SearchInputInfo {
  /** Enter key or input-related event */
  keyEnterEvent: Event;
}

export interface SearchInputClickEvent extends SearchInputInfo {
  /** Mouse click event */
  clickEvent: MouseEvent;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property            | Type                         | Description                                                                                |
| ------------------- | ---------------------------- | ------------------------------------------------------------------------------------------ |
| `modelValue`        | `any`                        | Internal model getter/setter backed by the shared control value.                           |
| `onChangeCallback`  | `(value: T \| null) => void` | Standard change and touch callbacks.                                                       |
| `onTouchedCallback` | `() => void`                 | —                                                                                          |
| `effectiveId`       | `string`                     | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                  | Description                                                                              |
| ------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `modelValueChange`  | `(modelChangeEvent: string): void`         | Emits when the model value changes.                                                      |
| `inputChange`       | `(changeValue: Event): void`               | Emits on input value change.                                                             |
| `focusChange`       | `(onFocusEvent: FocusEvent): void`         | Emits when input gains focus.                                                            |
| `blurChange`        | `(blurEvent: FocusEvent): void`            | Emits when input loses focus.                                                            |
| `keydownHandle`     | `(keyDownEvent: KeyboardEvent): void`      | Emits on keydown action.                                                                 |
| `keyupHandle`       | `(keyUpEvent: KeyboardEvent): void`        | Emits on keyup action.                                                                   |
| `keyEnterHandle`    | `(event: Event): void`                     | Emits when Enter key is pressed.                                                         |
| `inputClick`        | `(clickEvent: MouseEvent): void`           | Emits when input field is clicked.                                                       |
| `onSearchClick`     | `(): void`                                 | Emits when search button field is clicked.                                               |
| `configureId`       | `(): void`                                 | —                                                                                        |
| `commitValue`       | `(value?: any \| null): void`              | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`    | `(event: FocusEvent): void`                | Touch the outer control only when focus leaves the whole composite control.              |
| `writeValue`        | `(value: any \| null): void`               | Writes a new value from the form model to the view.                                      |
| `registerOnChange`  | `(fn: (value: any \| null) => void): void` | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched` | `(fn: () => void): void`                   | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`  | `(isDisabled: boolean): void`              | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/search-input/search-input.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
