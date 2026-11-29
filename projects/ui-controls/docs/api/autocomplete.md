# AutocompleteComponent

Suggestions while typing.

Selector `ui-autocomplete`.

## Usage

```ts
import { AutocompleteComponent } from 'angular-ui-controls';
```

Add `AutocompleteComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-autocomplete
  inputId="country"
  label="Country"
  [(ngModel)]="country"
  [options]="countries"
  labelKey="label"
  valueKey="code"
/>
```

Example fields in the host component.

```ts
country: string | null = null;
countries = [
    { code: 'IN', label: 'India' },
    { code: 'US', label: 'United States' },
    { code: 'DE', label: 'Germany' },
    { code: 'JP', label: 'Japan' },
  ];
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input                    | Type                                                                                             | Required | Default                                     | Description                                                                                                                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------------------ | -------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `inputId`                | `string`                                                                                         | Yes      | —                                           | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                                                                             |
| `readonly`               | `boolean`                                                                                        | No       | `false`                                     | Requests the existing read-only behavior without disabling the parent form control.                                                                                                   |
| `required`               | `boolean`                                                                                        | No       | `false`                                     | Marks the control as required. Configure any parent-form validators separately.                                                                                                       |
| `options`                | `any[]`                                                                                          | No       | `[]`                                        | Options rendered by the control; use the label/value key inputs for object options.                                                                                                   |
| `label`                  | `string`                                                                                         | No       | `''`                                        | Label text or translation key displayed for this control.                                                                                                                             |
| `maxLength`              | `number`                                                                                         | No       | `0`                                         | Maximum character length for the autocomplete input.                                                                                                                                  |
| `labelKey`               | `string`                                                                                         | No       | `''`                                        | Property name read from an option object to obtain its visible label.                                                                                                                 |
| `valueKey`               | `string`                                                                                         | No       | `''`                                        | Property name used to identify or extract an option value.                                                                                                                            |
| `optionNgClass`          | `\| ((option: any) => string \| string[] \| Set<string> \| Record<string, boolean>)     \| null` | No       | `null`                                      | Optional resolver returning an ngClass value for each option (conditional coloring/styling). Receives the raw option and may return a string, string[] or { className: boolean } map. |
| `panelClass`             | `string \| string[]`                                                                             | No       | `''`                                        | Additional CSS class or classes applied to the existing overlay panel.                                                                                                                |
| `errorMessage`           | `string`                                                                                         | No       | `''`                                        | to show error message.                                                                                                                                                                |
| `virtualScroll`          | `boolean`                                                                                        | No       | `false`                                     | Renders the options inside a cdk virtual scroll viewport (use for large lists).                                                                                                       |
| `singleLineOption`       | `boolean`                                                                                        | No       | `false`                                     | Keeps each option on a single line with ellipsis; full text is shown in a tooltip on hover when truncated.                                                                            |
| `virtualScrollItemSize`  | `number`                                                                                         | No       | `48`                                        | Height (px) of a single option row; must match the rendered mat-option height when virtualScroll is on.                                                                               |
| `virtualScrollMaxHeight` | `number`                                                                                         | No       | `256`                                       | Maximum height (px) of the virtual scroll viewport (mat-autocomplete panel max-height is 256px).                                                                                      |
| `autocompleteModel`      | `AutocompleteModel`                                                                              | No       | `{ value: '', fieldId: '', fieldName: '' }` | Autocomplete value and field metadata object; its value is synchronized with the shared control value.                                                                                |
| `fieldName`              | `string \| number`                                                                               | No       | `undefined`                                 | Consumer-defined field identifier included in event metadata.                                                                                                                         |
| `placeholder`            | `string`                                                                                         | No       | `''`                                        | Hint text or translation key displayed while the control is empty.                                                                                                                    |
| `disabled`               | `boolean`                                                                                        | No       | `false`                                     | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion.                                                     |
| `idPrefix`               | `string`                                                                                         | No       | `''`                                        | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                                                                                  |
| `value`                  | `any`                                                                                            | No       | `null`                                      | Canonical value binding. Programmatic writes never emit user change events.                                                                                                           |

## Outputs

| Output         | Payload | When it fires                                                               |
| -------------- | ------- | --------------------------------------------------------------------------- |
| `valueChanged` | `any`   | Emits the existing value-change payload; remains separate from modelChange. |
| `modelChange`  | `any`   | Emits a model-change event with field metadata.                             |
| `inputChanged` | `any`   | Emits when the user edits the field.                                        |
| `focusGained`  | `any`   | Emits when the inner field gains focus.                                     |
| `focusLost`    | `any`   | Emits when the inner field loses focus.                                     |
| `keyPressed`   | `any`   | Emits on the inner field keydown event.                                     |
| `keyReleased`  | `any`   | Emits on the inner field keyup event.                                       |
| `enterPressed` | `any`   | Emits when Enter is released in the inner field.                            |
| `valueChange`  | `any`   | Emits the raw value once per committed user edit. Supports `[(value)]`.     |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface AutocompleteModel {
  value?: any;
  fieldId?: string | number;
  fieldName?: string | number;
  textFieldName?: string | number;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property                | Type                                  | Description                                                                                                                                                                                             |
| ----------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `searchText`            | `string`                              | —                                                                                                                                                                                                       |
| `panelClassList`        | `string`                              | —                                                                                                                                                                                                       |
| `autoComplete`          | `NgModel`                             | —                                                                                                                                                                                                       |
| `autoCompleteBindvalue` | `(autocompleteOption: any) => string` | Determines the display value for an autocomplete option. Priority: 1. labelKey of the list item matching a bound primitive value (e.g. an id) 2. valueKey 3. labelKey 4. fallback to the option itself. |
| `trackByFn`             | `(index: number, option: any) => any` | Track function for cdkVirtualFor.                                                                                                                                                                       |
| `onChangeCallback`      | `(value: T \| null) => void`          | Standard change and touch callbacks.                                                                                                                                                                    |
| `onTouchedCallback`     | `() => void`                          | —                                                                                                                                                                                                       |
| `effectiveId`           | `string`                              | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead).                                                                                                              |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                  | Description                                                                                                                                                             |
| ------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `searchTextChanges` | `(changeEvent: Event): void`               | Handles changes in the input text field. Updates the local searchText value. If the input is cleared, resets the autocomplete model and emits a selection change event. |
| `modelValueChange`  | `(): void`                                 | Emits an event whenever the bound model value changes. Typically triggered by Angular's ngModelChange.                                                                  |
| `inputChange`       | `(): void`                                 | Emits an event on every input value change (typing). Used for live search or filtering behaviors.                                                                       |
| `focusChange`       | `(): void`                                 | Emits an event when the input field gains focus.                                                                                                                        |
| `blurChange`        | `(): void`                                 | Emits an event when the input field loses focus.                                                                                                                        |
| `keydownHandle`     | `(event: KeyboardEvent): void`             | Emits the raw keyboard event when a key is pressed down.                                                                                                                |
| `keyupHandle`       | `(event: KeyboardEvent): void`             | Emits the raw keyboard event when a key is released.                                                                                                                    |
| `keyEnterHandle`    | `(event: Event): void`                     | Emits an event when the Enter key is pressed.                                                                                                                           |
| `onSelectionChange` | `(): void`                                 | Handles selection changes from the autocomplete dropdown. Emits the selected value and resets the search text.                                                          |
| `getViewportHeight` | `(count?: number): number`                 | Calculates the virtual scroll viewport height so short lists don't leave empty space and long lists are capped.                                                         |
| `onPanelOpened`     | `(): void`                                 | The viewport is measured while the overlay is being attached, so re-measure once the panel is rendered to avoid a blank list.                                           |
| `onPanelClosed`     | `(): void`                                 | Reset the virtual scroll position so the next open starts from the top.                                                                                                 |
| `configureId`       | `(): void`                                 | —                                                                                                                                                                       |
| `commitValue`       | `(value?: any \| null): void`              | Commit a view edit after the inner control has updated its local model.                                                                                                 |
| `handleFocusOut`    | `(event: FocusEvent): void`                | Touch the outer control only when focus leaves the whole composite control.                                                                                             |
| `writeValue`        | `(value: any \| null): void`               | Writes a new value from the form model to the view.                                                                                                                     |
| `registerOnChange`  | `(fn: (value: any \| null) => void): void` | Registers a callback function that is called when the control's value changes in the UI.                                                                                |
| `registerOnTouched` | `(fn: () => void): void`                   | Registers a callback function that is called when the control is touched.                                                                                               |
| `setDisabledState`  | `(isDisabled: boolean): void`              | Updates the disabled state from the form model.                                                                                                                         |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/autocomplete/autocomplete.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
