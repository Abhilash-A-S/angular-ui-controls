# TextInputComponent

Single-line text.

Selector `ui-text-input`.

## Usage

```ts
import { TextInputComponent } from 'angular-ui-controls/text-input';
```

Add `TextInputComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-text-input inputId="name" label="Your name" [(ngModel)]="name" />
```

Example fields in the host component.

```ts
name = '';
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input                 | Type               | Required | Default     | Description                                                                                                                       |
| --------------------- | ------------------ | -------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `preventCopyPasteCut` | `boolean`          | No       | `false`     | Blocks copy, cut, and paste on the field when enabled.                                                                            |
| `inputId`             | `string`           | Yes      | —           | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                         |
| `tooltip`             | `string`           | No       | `''`        | Legacy tooltip-text input. Use `showTooltip` to display the current value.                                                        |
| `label`               | `string`           | No       | `''`        | Label text or translation key displayed for this control.                                                                         |
| `errorMessage`        | `string`           | No       | `''`        | Validation error message.                                                                                                         |
| `required`            | `boolean`          | No       | `false`     | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `fieldName`           | `string \| number` | No       | `undefined` | Consumer-defined field identifier included in event metadata.                                                                     |
| `placeholder`         | `string`           | No       | `''`        | Hint text or translation key displayed while the control is empty.                                                                |
| `readonly`            | `boolean`          | No       | `false`     | Requests the existing read-only behavior without disabling the parent form control.                                               |
| `maxLength`           | `number`           | No       | `undefined` | Maximum number of characters allowed.                                                                                             |
| `showTooltip`         | `boolean`          | No       | `false`     | Shows the current input value in the tooltip when enabled.                                                                        |
| `assistantFieldId`    | `string`           | No       | `''`        | Value written to the existing ChatGptAttr DOM attribute for field discovery.                                                      |
| `onlyAlphabets`       | `boolean`          | No       | `false`     | Restricts typing to letters using the input rules directive.                                                                      |
| `enableArabicInput`   | `boolean`          | No       | `false`     | Passes the Arabic typing flag to the existing utility directive.                                                                  |
| `prefix`              | `string`           | No       | `''`        | Text displayed before the input value (e.g. '$', '+91', 'kg').                                                                    |
| `showPrefix`          | `boolean`          | No       | `false`     | Controls whether the prefix is rendered. Set to `true` only when the prefix should be visible.                                    |
| `suffix`              | `string`           | No       | `''`        | Text displayed after the input, such as a unit or percentage sign.                                                                |
| `showSuffix`          | `boolean`          | No       | `false`     | Controls whether the suffix is rendered.                                                                                          |
| `disabled`            | `boolean`          | No       | `false`     | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`            | `string`           | No       | `''`        | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`               | `string \| null`   | No       | `null`      | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output         | Payload                     | When it fires                                                           |
| -------------- | --------------------------- | ----------------------------------------------------------------------- |
| `modelChange`  | `TextInputModelChangeEvent` | Emits a model-change event with field metadata.                         |
| `inputChanged` | `TextInputInputEvent`       | Emits when the user edits the field.                                    |
| `focusGained`  | `TextInputFocusEvent`       | Emits when the inner field gains focus.                                 |
| `focusLost`    | `TextInputBlurEvent`        | Emits when the inner field loses focus.                                 |
| `keyPressed`   | `TextInputKeydownEvent`     | Emits on the inner field keydown event.                                 |
| `keyReleased`  | `TextInputKeyupEvent`       | Emits on the inner field keyup event.                                   |
| `enterPressed` | `TextInputKeyEnterEvent`    | Emits when Enter is released in the inner field.                        |
| `inputClicked` | `TextInputClickEvent`       | Emits when the inner input is clicked.                                  |
| `valueChange`  | `string \| null`            | Emits the raw value once per committed user edit. Supports `[(value)]`. |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface TextInputModelChangeEvent extends TextInputFieldInfo {
  /** Updated input value */
  modelChangeEvent: any;
}

export interface TextInputFieldInfo {
  /** Current input value */
  modelValue: any;

  /** Field identifier used by parent component */
  fieldName: string | number;

  /** Native input element reference (if inputId is provided) */
  inputRef?: Element | null;
}

export interface TextInputInputEvent extends TextInputFieldInfo {
  /** Native input/change event */
  changeEvent: Event;
}

export interface TextInputFocusEvent extends TextInputFieldInfo {
  /** Native focus event */
  focusEvent: FocusEvent;
}

export interface TextInputBlurEvent extends TextInputFieldInfo {
  /** Native blur event */
  blurEvent: FocusEvent;
}

export interface TextInputKeydownEvent extends TextInputFieldInfo {
  /** Native keyboard event */
  keyDownEvent: KeyboardEvent;
}

export interface TextInputKeyupEvent extends TextInputFieldInfo {
  /** Native keyboard event */
  keyUpEvent: KeyboardEvent;
}

export interface TextInputKeyEnterEvent extends TextInputFieldInfo {
  /** Enter key or input-related event */
  keyEnterEvent: Event;
}

export interface TextInputClickEvent extends TextInputFieldInfo {
  /** Mouse click event */
  clickEvent: MouseEvent;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property            | Type                         | Description                                                                                |
| ------------------- | ---------------------------- | ------------------------------------------------------------------------------------------ |
| `modelValue`        | `any`                        | Internal model getter/setter backed by the shared control value.                           |
| `enablePrefix`      | `boolean`                    | —                                                                                          |
| `enablePostfix`     | `boolean`                    | —                                                                                          |
| `onChangeCallback`  | `(value: T \| null) => void` | Standard change and touch callbacks.                                                       |
| `onTouchedCallback` | `() => void`                 | —                                                                                          |
| `effectiveId`       | `string`                     | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                     | Description                                                                              |
| ------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `modelValueChange`  | `(modelChangeEvent: string): void`            | Emits when the model value changes.                                                      |
| `inputChange`       | `(changeValue: Event): void`                  | Emits on input value change.                                                             |
| `focusChange`       | `(onFocusEvent: FocusEvent): void`            | Emits when input gains focus.                                                            |
| `blurChange`        | `(blurEvent: FocusEvent): void`               | Emits when input loses focus.                                                            |
| `keydownHandle`     | `(keyDownEvent: KeyboardEvent): void`         | Emits on keydown action.                                                                 |
| `keyupHandle`       | `(keyUpEvent: KeyboardEvent): void`           | Emits on keyup action.                                                                   |
| `keyEnterHandle`    | `(event: Event): void`                        | Emits when Enter key is pressed.                                                         |
| `inputClick`        | `(clickEvent: MouseEvent): void`              | Emits when input field is clicked.                                                       |
| `configureId`       | `(): void`                                    | —                                                                                        |
| `commitValue`       | `(value?: string \| null): void`              | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`    | `(event: FocusEvent): void`                   | Touch the outer control only when focus leaves the whole composite control.              |
| `writeValue`        | `(value: string \| null): void`               | Writes a new value from the form model to the view.                                      |
| `registerOnChange`  | `(fn: (value: string \| null) => void): void` | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched` | `(fn: () => void): void`                      | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`  | `(isDisabled: boolean): void`                 | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/text-input/text-input.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
