# SearchFilterComponent

Search box with a category filter.

Selector `ui-search-filter`.

## Usage

```ts
import { SearchFilterComponent } from 'angular-ui-controls';
```

Add `SearchFilterComponent` to the host component's imports. Add `FormsModule` for this example. Import `SearchFilterValue` from `angular-ui-controls` for the example field.

```html
<ui-search-filter
  inputId="searchFilter"
  searchTextLabel="Search"
  searchSelectLabel="Department filter"
  [(ngModel)]="searchFilter"
  [options]="departments"
  labelKey="name"
  valueKey="id"
/>
```

Example fields in the host component.

```ts
searchFilter: SearchFilterValue | null = { searchVal: '', selectVal: null };
departments = [
    { id: 1, name: 'Engineering' },
    { id: 2, name: 'Design' },
    { id: 3, name: 'Support' },
    ...Array.from({ length: 75 }, (_, i) => ({ id: i + 4, name: 'Regional office ' + (i + 1) })),
  ];
```

## Inputs

| Input                 | Type                                 | Required | Default     | Description                                                                                                                       |
| --------------------- | ------------------------------------ | -------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `preventCopyPasteCut` | `boolean`                            | No       | `false`     | Blocks copy, cut, and paste on the field when enabled.                                                                            |
| `idPrefix`            | `string`                             | No       | `''`        | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `inputId`             | `string`                             | Yes      | —           | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                         |
| `searchTextLabel`     | `string`                             | No       | `''`        | Label displayed above the input field.                                                                                            |
| `searchSelectLabel`   | `string`                             | No       | `''`        | Label displayed above the dropdown.                                                                                               |
| `disabled`            | `boolean`                            | No       | `false`     | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `fieldName`           | `string \| number`                   | No       | `undefined` | Consumer-defined field identifier included in event metadata.                                                                     |
| `placeholder`         | `string`                             | No       | `''`        | Hint text or translation key displayed while the control is empty.                                                                |
| `readonly`            | `boolean`                            | No       | `false`     | Requests the existing read-only behavior without disabling the parent form control.                                               |
| `maxLength`           | `number`                             | No       | `undefined` | Maximum number of characters allowed.                                                                                             |
| `inputType`           | `'text' \| 'number' \| 'percentage'` | No       | `'text'`    | Defines input behavior: number or percentage.                                                                                     |
| `errorMessage`        | `string`                             | No       | `''`        | Error message displayed when validation fails.                                                                                    |
| `required`            | `boolean`                            | No       | `false`     | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `searchButtonTooltip` | `string`                             | No       | `''`        | Tooltip text or translation key for the search button.                                                                            |
| `selectPlaceholder`   | `string`                             | No       | `''`        | Placeholder text for select dropdown.                                                                                             |
| `options`             | `any[]`                              | No       | `[]`        | Options rendered by the control; use the label/value key inputs for object options.                                               |
| `labelKey`            | `string`                             | No       | `''`        | Property name read from an option object to obtain its visible label.                                                             |
| `valueKey`            | `string`                             | No       | `''`        | Property name used to identify or extract an option value.                                                                        |
| `multiple`            | `boolean`                            | No       | `false`     | Enables the existing multiple-selection mode.                                                                                     |
| `showClearIcon`       | `boolean`                            | No       | `false`     | Show clear icon button in select dropdown.                                                                                        |
| `value`               | `SearchFilterValue \| null`          | No       | `null`      | Compound model; legacy searchVal/selectVal keys remain stable.                                                                    |

## Outputs

| Output                   | Payload                       | When it fires                                                                                                                                                                                                                                                                      |
| ------------------------ | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `modelChange`            | `SearchInputModelChangeEvent` | Emits a model-change event with field metadata.                                                                                                                                                                                                                                    |
| `inputChanged`           | `SearchInputInputEvent`       | Emits when the user edits the field.                                                                                                                                                                                                                                               |
| `focusGained`            | `SearchInputFocusEvent`       | Emits when the inner field gains focus.                                                                                                                                                                                                                                            |
| `focusLost`              | `SearchInputBlurEvent`        | Emits when the inner field loses focus.                                                                                                                                                                                                                                            |
| `keyPressed`             | `SearchInputKeydownEvent`     | Emits on the inner field keydown event.                                                                                                                                                                                                                                            |
| `keyReleased`            | `SearchInputKeyupEvent`       | Emits on the inner field keyup event.                                                                                                                                                                                                                                              |
| `enterPressed`           | `SearchInputKeyEnterEvent`    | Emits when Enter is released in the inner field.                                                                                                                                                                                                                                   |
| `inputClicked`           | `SearchInputClickEvent`       | Emits when the inner input is clicked.                                                                                                                                                                                                                                             |
| `searchClicked`          | `SearchInputInfo`             | Emits when the search action is activated.                                                                                                                                                                                                                                         |
| `selectionChange`        | `any`                         | Emits when the selection handler processes a selection. Emits `{ selectionChange: unknown; modelValue: any; fieldName: string \| number; inputRef?: Element \| null; }` or `{ selectionChange: null; modelValue: any; fieldName: string \| number; inputRef?: Element \| null; }`. |
| `panelOpenChange`        | `any`                         | Emits when the select panel open state changes. Emits `{ opened: boolean; selectionChange: boolean; modelValue: any; fieldName: string \| number; inputRef?: Element \| null; }`.                                                                                                  |
| `panelOpened`            | `any`                         | Emits when the select panel opens.                                                                                                                                                                                                                                                 |
| `panelClosed`            | `any`                         | Emits when the select panel closes.                                                                                                                                                                                                                                                |
| `blurred`                | `any`                         | Emits when the control loses focus.                                                                                                                                                                                                                                                |
| `optionClicked`          | `any`                         | Emits when an option is clicked. Emits `{ activeOption: unknown; }`.                                                                                                                                                                                                               |
| `optionSelectionChanged` | `any`                         | Emits when the existing option-selection handler runs. Emits `{ event: unknown; option: unknown; }`.                                                                                                                                                                               |
| `valueChange`            | `SearchFilterValue \| null`   | —                                                                                                                                                                                                                                                                                  |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface SearchFilterValue {
  searchVal: string;
  selectVal: any;
}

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

| Property            | Type                                         | Description                                                    |
| ------------------- | -------------------------------------------- | -------------------------------------------------------------- |
| `effectiveId`       | `string`                                     | —                                                              |
| `onChangeCallback`  | `(value: SearchFilterValue \| null) => void` | —                                                              |
| `onTouchedCallback` | `() => void`                                 | —                                                              |
| `modelValue`        | `string`                                     | Getters and setters for the internal form controls.            |
| `selectedValue`     | `any`                                        | —                                                              |
| `inputModelValue`   | `any`                                        | **Deprecated.** Use selectedValue for direct component access. |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method                  | Signature                                                | Description                                     |
| ----------------------- | -------------------------------------------------------- | ----------------------------------------------- |
| `commitValue`           | `(): void`                                               | —                                               |
| `handleFocusOut`        | `(event: FocusEvent): void`                              | —                                               |
| `writeValue`            | `(value: SearchFilterValue \| null): void`               | ControlValueAccessor implementation.            |
| `registerOnChange`      | `(fn: (value: SearchFilterValue \| null) => void): void` | —                                               |
| `registerOnTouched`     | `(fn: () => void): void`                                 | —                                               |
| `setDisabledState`      | `(isDisabled: boolean): void`                            | —                                               |
| `modelValueChange`      | `(modelChangeEvent: string): void`                       | Emits when the model value changes.             |
| `inputChange`           | `(changeValue: Event): void`                             | Emits on input value change.                    |
| `focusChange`           | `(onFocusEvent: FocusEvent): void`                       | Emits when input gains focus.                   |
| `blurChange`            | `(blurEvent: FocusEvent): void`                          | Emits when input loses focus.                   |
| `keydownHandle`         | `(keyDownEvent: KeyboardEvent): void`                    | Emits on keydown action.                        |
| `keyupHandle`           | `(keyUpEvent: KeyboardEvent): void`                      | Emits on keyup action.                          |
| `keyEnterHandle`        | `(event: Event): void`                                   | Emits when Enter key is pressed.                |
| `inputClick`            | `(clickEvent: MouseEvent): void`                         | Emits when input field is clicked.              |
| `onSearchClick`         | `(): void`                                               | Emits when search button is clicked.            |
| `handleSelectionChange` | `(event: unknown): void`                                 | Emits dropdown selection change event.          |
| `openedChange`          | `(opened: boolean): void`                                | Emits dropdown opened/closed change event.      |
| `opened`                | `(): void`                                               | Emits dropdown opened event.                    |
| `closed`                | `(): void`                                               | Emits dropdown closed event.                    |
| `blur`                  | `(): void`                                               | Emits select dropdown blur event.               |
| `optionSelectionChange` | `(event: unknown, option: unknown): void`                | Emits when a dropdown option selection changes. |
| `optionClick`           | `(option: unknown): void`                                | Emits when a dropdown option is clicked.        |
| `clearSelect`           | `(): void`                                               | Clears select dropdown value.                   |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/search-filter/search-filter.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
