# SearchableSelectComponent

Searchable option list.

Selector `ui-searchable-select`.

## Usage

```ts
import { SearchableSelectComponent } from 'angular-ui-controls/forms';
```

Add `SearchableSelectComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-searchable-select
  inputId="department"
  label="Department"
  [(ngModel)]="department"
  [options]="departments"
  labelKey="name"
  valueKey="id"
  [hideAllOption]="true"
/>
```

Example fields in the host component.

```ts
department: number | null = null;
departments = [
    { id: 1, name: 'Engineering' },
    { id: 2, name: 'Design' },
    { id: 3, name: 'Support' },
    ...Array.from({ length: 75 }, (_, i) => ({ id: i + 4, name: 'Regional office ' + (i + 1) })),
  ];
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input                             | Type                       | Required | Default              | Description                                                                                                                       |
| --------------------------------- | -------------------------- | -------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `itemSize`                        | `number`                   | No       | `36`                 | Height in pixels of each option for virtual scrolling (defaults to 36px).                                                         |
| `inputId`                         | `string`                   | Yes      | —                    | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                         |
| `label`                           | `string`                   | No       | `''`                 | Label text or translation key displayed for this control.                                                                         |
| `showSearch`                      | `boolean`                  | No       | `true`               | Enable the search in the option.                                                                                                  |
| `errorMessage`                    | `string`                   | No       | `''`                 | Error message shown when validation fails.                                                                                        |
| `required`                        | `boolean`                  | No       | `false`              | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `fieldName`                       | `string \| number`         | No       | `undefined`          | Consumer-defined field identifier included in event metadata.                                                                     |
| `selectPlaceholder`               | `string`                   | No       | `''`                 | Placeholder text for the select field.                                                                                            |
| `searchPlaceholder`               | `string`                   | No       | `''`                 | Placeholder text for search input.                                                                                                |
| `readonly`                        | `boolean`                  | No       | `false`              | Requests the existing read-only behavior without disabling the parent form control.                                               |
| `showToggleAllCheckbox`           | `boolean`                  | No       | `false`              | Displays "Select All" checkbox.                                                                                                   |
| `noEntriesFoundLabel`             | `string`                   | No       | `'No Entries Found'` | Label shown when no entries are found.                                                                                            |
| `toggleAllCheckboxTooltipMessage` | `string`                   | No       | `''`                 | Tooltip message for select-all checkbox.                                                                                          |
| `showSearchCheckbox`              | `boolean`                  | No       | `false`              | Shows checkbox in search area.                                                                                                    |
| `multiple`                        | `boolean`                  | No       | `false`              | Enables the existing multiple-selection mode.                                                                                     |
| `options`                         | `SearchableSelectOption[]` | No       | `[]`                 | Options rendered by the control; use the label/value key inputs for object options.                                               |
| `labelKey`                        | `string`                   | No       | `''`                 | Property name read from an option object to obtain its visible label.                                                             |
| `valueKey`                        | `string`                   | No       | `''`                 | Property name used to identify or extract an option value.                                                                        |
| `hiddenKey`                       | `string`                   | No       | `'isHidden'`         | Key in option object used to determine if the option should be hidden from dropdown. Defaults to 'isHidden'.                      |
| `serverSideSearch`                | `boolean`                  | No       | `false`              | Enables server-side/external search by bypassing local pipe filtering.                                                            |
| `searchStartsWith`                | `boolean`                  | No       | `false`              | Configuration for search starts with.                                                                                             |
| `showClearIcon`                   | `boolean`                  | No       | `false`              | To clear the selected dropdown list.                                                                                              |
| `enableAllOption`                 | `boolean`                  | No       | `false`              | Key used to map model value to option.                                                                                            |
| `hideAllOption`                   | `boolean`                  | No       | `false`              | Removes the "All" option that is otherwise added automatically in multi-select mode.                                              |
| `enableSorting`                   | `boolean`                  | No       | `false`              | Key used to enable / disable sorting.                                                                                             |
| `singleLineOption`                | `boolean`                  | No       | `false`              | Keeps each option on a single line with ellipsis; full text is shown in a tooltip on hover when truncated.                        |
| `sortAscending`                   | `boolean`                  | No       | `true`               | Defines whether the list should be sorted in ascending order.                                                                     |
| `sortKey`                         | `string`                   | No       | `''`                 | Key used to sort the array.                                                                                                       |
| `disabled`                        | `boolean`                  | No       | `false`              | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`                        | `string`                   | No       | `''`                 | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`                           | `any`                      | No       | `null`               | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output             | Payload                                | When it fires                                                           |
| ------------------ | -------------------------------------- | ----------------------------------------------------------------------- |
| `selectAllChange`  | `SearchableSelectToggleAllEvent`       | Emits when the select-all action runs.                                  |
| `selectionChange`  | `SearchableSelectSelectionChangeEvent` | Emits when the selection handler processes a selection.                 |
| `panelOpenChange`  | `SearchableSelectOpenCloseEvent`       | Emits when the select panel open state changes.                         |
| `panelOpened`      | `SearchableSelectFieldInfo`            | Emits when the select panel opens.                                      |
| `panelClosed`      | `SearchableSelectFieldInfo`            | Emits when the select panel closes.                                     |
| `blurred`          | `SearchableSelectFieldInfo`            | Emits when the control loses focus.                                     |
| `optionClicked`    | `SearchableSelectOptionClickEvent`     | Emits when an option is clicked.                                        |
| `searchTextChange` | `string`                               | Emits the updated search string for consumer filtering.                 |
| `valueChange`      | `any`                                  | Emits the raw value once per committed user edit. Supports `[(value)]`. |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export type SearchableSelectOption =
  | string
  | number
  | SearchableSelectOptionItem
  | Record<string, any>;

export interface SearchableSelectOptionItem {
  [key: string]: any;
  isDisabled?: boolean;
  isHidden?: boolean;
}

export interface SearchableSelectToggleAllEvent extends SearchableSelectFieldInfo {
  /** True if all options are selected, false if cleared */
  selectAllValue: boolean;
}

export interface SearchableSelectFieldInfo {
  /** Current value(s) bound to the select */
  value: any;
  /** @deprecated Use value. */
  modelValue: any;

  /** Field identifier used in parent component */
  fieldName: string | number;
  /** @deprecated Use fieldName. */
  textFieldName: string | number;

  /** Optional reference to native input element */
  inputRef?: Element | null;
}

export interface SearchableSelectSelectionChangeEvent extends SearchableSelectFieldInfo {
  /** MatSelect change event containing selected value(s) */
  selectionChange: MatSelectChange | null;
}

export interface SearchableSelectOpenCloseEvent extends SearchableSelectFieldInfo {
  /** Boolean indicating whether the dropdown is opened or closed */
  isOpen: boolean;
  /** @deprecated Use isOpen. */
  selectionChange: boolean;
}

export interface SearchableSelectOptionClickEvent {
  /** The clicked option */
  activeOption: SearchableSelectOption;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property                   | Type                                      | Description                                                                                |
| -------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------ |
| `searchText`               | `string`                                  | Search text entered by the user.                                                           |
| `hasSelectedValue`         | `boolean`                                 | —                                                                                          |
| `selectedValue`            | `any`                                     | Internal model bound to mat-select.                                                        |
| `inputModelValue`          | `any`                                     | **Deprecated.** Use selectedValue for direct component access.                             |
| `internalSelectList`       | `any[]`                                   | —                                                                                          |
| `modelValue`               | `any`                                     | Internal model getter/setter backed by the shared control value.                           |
| `filterConditionStartWith` | `boolean`                                 | Enable/disable search in the starting/conatin mode.                                        |
| `hiddenOptions`            | `Signal<any[]>`                           | —                                                                                          |
| `trackByFn`                | `(index: number, item: any) => any`       | —                                                                                          |
| `compareObjects`           | `(option1: any, option2: any) => boolean` | —                                                                                          |
| `onChangeCallback`         | `(value: T \| null) => void`              | Standard change and touch callbacks.                                                       |
| `onTouchedCallback`        | `() => void`                              | —                                                                                          |
| `effectiveId`              | `string`                                  | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method                  | Signature                                     | Description                                                                              |
| ----------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `writeValue`            | `(value: any): void`                          | Intercept values written by Angular Forms framework (e.g., ngModel).                     |
| `getSelectedModelValue` | `(selectedValue: any): any`                   | —                                                                                        |
| `handleSelectionChange` | `(event: MatSelectChange): void`              | Emits when the selected value changes in the dropdown.                                   |
| `toggleSelectAll`       | `(selectAllValue: boolean): void`             | Handles select-all toggle action from search checkbox.                                   |
| `handleOpenedChange`    | `(isOpen: boolean): void`                     | —                                                                                        |
| `openedChange`          | `(opened: boolean): void`                     | Emits when the open state of the dropdown changes.                                       |
| `opened`                | `(): void`                                    | Emits when the dropdown panel is opened.                                                 |
| `closed`                | `(): void`                                    | Emits when the dropdown panel is closed.                                                 |
| `blur`                  | `(): void`                                    | Emits when the select element loses focus.                                               |
| `optionClick`           | `(selectedOption: any): void`                 | Emits when a select option is clicked.                                                   |
| `searchTextModelChange` | `(changedSearchText: string): void`           | —                                                                                        |
| `isTooltipDisabled`     | `(optionRef: unknown, text: string): boolean` | —                                                                                        |
| `getTriggerText`        | `(): string`                                  | —                                                                                        |
| `optionSelectionChange` | `(event: any, option: any): void`             | —                                                                                        |
| `open`                  | `(): void`                                    | Opens the dropdown panel programmatically.                                               |
| `clearSelect`           | `(): void`                                    | —                                                                                        |
| `configureId`           | `(): void`                                    | —                                                                                        |
| `commitValue`           | `(value?: any \| null): void`                 | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`        | `(event: FocusEvent): void`                   | Touch the outer control only when focus leaves the whole composite control.              |
| `registerOnChange`      | `(fn: (value: any \| null) => void): void`    | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched`     | `(fn: () => void): void`                      | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`      | `(isDisabled: boolean): void`                 | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/searchable-select/searchable-select.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
