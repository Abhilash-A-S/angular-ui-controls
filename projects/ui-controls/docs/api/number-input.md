# NumberInputComponent

Numeric values.

Selector `ui-number-input`.

## Usage

```ts
import { NumberInputComponent } from 'angular-ui-controls';
```

Add `NumberInputComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-number-input
  inputId="quantity"
  label="Quantity"
  [(ngModel)]="quantity"
  [minValue]="0"
  [maxValue]="100"
  [allowDecimal]="false"
/>
```

Example fields in the host component.

```ts
quantity = 1;
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input                 | Type                                     | Required | Default     | Description                                                                                                                       |
| --------------------- | ---------------------------------------- | -------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `preventCopyPasteCut` | `boolean`                                | No       | `false`     | Blocks copy, cut, and paste on the field when enabled.                                                                            |
| `inputId`             | `string`                                 | Yes      | —           | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                         |
| `label`               | `string`                                 | No       | `''`        | Label text or translation key displayed for this control.                                                                         |
| `errorMessage`        | `string`                                 | No       | `''`        | Error message displayed when validation fails.                                                                                    |
| `required`            | `boolean`                                | No       | `false`     | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `fieldName`           | `string \| number`                       | No       | `undefined` | Consumer-defined field identifier included in event metadata.                                                                     |
| `placeholder`         | `string`                                 | No       | `''`        | Hint text or translation key displayed while the control is empty.                                                                |
| `readonly`            | `boolean`                                | No       | `false`     | Requests the existing read-only behavior without disabling the parent form control.                                               |
| `inputType`           | `'number' \| 'percentage' \| 'integers'` | No       | `'number'`  | Defines input behavior: number or percentage.                                                                                     |
| `textAlign`           | `'left' \| 'right' \| 'center'`          | No       | `'left'`    | Text alignment inside the input: 'left' \| 'right' \| 'center' (defaults to 'left').                                              |
| `maxDigits`           | `number`                                 | No       | `undefined` | Maximum allowed digits.                                                                                                           |
| `minValue`            | `number`                                 | No       | `undefined` | Minimum allowed numeric value.                                                                                                    |
| `maxValue`            | `number`                                 | No       | `undefined` | Maximum allowed numeric value.                                                                                                    |
| `allowDecimal`        | `boolean`                                | No       | `undefined` | Allows decimal values when true.                                                                                                  |
| `decimalPlaces`       | `number`                                 | No       | `undefined` | Maximum number of decimal places allowed.                                                                                         |
| `allowNegative`       | `boolean`                                | No       | `false`     | Allows negative numbers when true.                                                                                                |
| `prefix`              | `string`                                 | No       | `''`        | Text displayed before the input value (e.g. '$', '+91', 'kg').                                                                    |
| `showPrefix`          | `boolean`                                | No       | `false`     | Controls whether the prefix is rendered. Set to `true` only when the prefix should be visible.                                    |
| `suffix`              | `string`                                 | No       | `''`        | Text displayed after the input, such as a unit or percentage sign.                                                                |
| `showSuffix`          | `boolean`                                | No       | `false`     | Controls whether the suffix is rendered.                                                                                          |
| `disabled`            | `boolean`                                | No       | `false`     | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`            | `string`                                 | No       | `''`        | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`               | `number \| null`                         | No       | `null`      | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output         | Payload                       | When it fires                                                           |
| -------------- | ----------------------------- | ----------------------------------------------------------------------- |
| `modelChange`  | `NumberInputModelChangeEvent` | Emits a model-change event with field metadata.                         |
| `inputChanged` | `NumberInputInputEvent`       | Emits when the user edits the field.                                    |
| `focusGained`  | `NumberInputFocusEvent`       | Emits when the inner field gains focus.                                 |
| `focusLost`    | `NumberInputBlurEvent`        | Emits when the inner field loses focus.                                 |
| `keyPressed`   | `NumberInputKeydownEvent`     | Emits on the inner field keydown event.                                 |
| `keyReleased`  | `NumberInputKeyupEvent`       | Emits on the inner field keyup event.                                   |
| `enterPressed` | `NumberInputKeyEnterEvent`    | Emits when Enter is released in the inner field.                        |
| `valueChange`  | `number \| null`              | Emits the raw value once per committed user edit. Supports `[(value)]`. |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface NumberInputModelChangeEvent extends NumberInputFieldInfo {
  /** Updated numeric value */
  modelChangeEvent: number;
}

export interface NumberInputFieldInfo {
  /** Current numeric value */
  modelValue: number;

  /** Field name provided by parent component */
  textFieldName: string | number;

  /** Native input element reference (if inputId exists) */
  inputRef?: Element | null;
}

export interface NumberInputInputEvent extends NumberInputFieldInfo {
  /** Native input/change event */
  changeEvent: Event;
}

export interface NumberInputFocusEvent extends NumberInputFieldInfo {
  /** Native focus event */
  focusEvent: FocusEvent;
}

export interface NumberInputBlurEvent extends NumberInputFieldInfo {
  /** Native blur event */
  blurEvent: FocusEvent;
}

export interface NumberInputKeydownEvent extends NumberInputFieldInfo {
  /** Native keyboard event */
  keyDownEvent: KeyboardEvent;
}

export interface NumberInputKeyupEvent extends NumberInputFieldInfo {
  /** Native keyboard event */
  keyUpEvent: KeyboardEvent;
}

export interface NumberInputKeyEnterEvent extends NumberInputFieldInfo {
  /** Enter key or input-related event */
  keyEnterEvent: Event;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property            | Type                         | Description                                                                                |
| ------------------- | ---------------------------- | ------------------------------------------------------------------------------------------ |
| `modelValue`        | `number`                     | Internal model getter/setter backed by the shared control value.                           |
| `enablePrefix`      | `boolean`                    | —                                                                                          |
| `enablePostfix`     | `boolean`                    | —                                                                                          |
| `onChangeCallback`  | `(value: T \| null) => void` | Standard change and touch callbacks.                                                       |
| `onTouchedCallback` | `() => void`                 | —                                                                                          |
| `effectiveId`       | `string`                     | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                     | Description                                                                              |
| ------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `modelValueChange`  | `(modelChange: number): void`                 | Emits when the model value changes.                                                      |
| `inputChange`       | `(changeValue: Event): void`                  | Emits when the input value changes.                                                      |
| `focusChange`       | `(onFocus: FocusEvent): void`                 | Emits when input gains focus.                                                            |
| `blurChange`        | `(blurEvent: FocusEvent): void`               | Emits when input loses focus.                                                            |
| `keydownHandle`     | `(event: KeyboardEvent): void`                | Emits on keydown action.                                                                 |
| `keyupHandle`       | `(event: KeyboardEvent): void`                | Emits on keyup action.                                                                   |
| `keyEnterHandle`    | `(event: Event): void`                        | Emits when Enter key is pressed.                                                         |
| `onWheel`           | `(event: WheelEvent): void`                   | —                                                                                        |
| `configureId`       | `(): void`                                    | —                                                                                        |
| `commitValue`       | `(value?: number \| null): void`              | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`    | `(event: FocusEvent): void`                   | Touch the outer control only when focus leaves the whole composite control.              |
| `writeValue`        | `(value: number \| null): void`               | Writes a new value from the form model to the view.                                      |
| `registerOnChange`  | `(fn: (value: number \| null) => void): void` | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched` | `(fn: () => void): void`                      | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`  | `(isDisabled: boolean): void`                 | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/number-input/number-input.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
