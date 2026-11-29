# PasswordInputComponent

Password entry with a visibility toggle.

Selector `ui-password-input`.

## Usage

```ts
import { PasswordInputComponent } from 'angular-ui-controls';
```

Add `PasswordInputComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-password-input inputId="password" label="Password" [(ngModel)]="password" />
```

Example fields in the host component.

```ts
password = '';
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input                 | Type               | Required | Default     | Description                                                                                                                       |
| --------------------- | ------------------ | -------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `preventCopyPasteCut` | `boolean`          | No       | `false`     | Blocks copy, cut, and paste on the field when enabled.                                                                            |
| `inputId`             | `string`           | Yes      | —           | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                         |
| `label`               | `string`           | No       | `''`        | Label text or translation key displayed for this control.                                                                         |
| `errorMessage`        | `string`           | No       | `''`        | Error message shown when validation fails.                                                                                        |
| `required`            | `boolean`          | No       | `false`     | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `fieldName`           | `string \| number` | No       | `undefined` | Consumer-defined field identifier included in event metadata.                                                                     |
| `placeholder`         | `string`           | No       | `''`        | Hint text or translation key displayed while the control is empty.                                                                |
| `readonly`            | `boolean`          | No       | `false`     | Requests the existing read-only behavior without disabling the parent form control.                                               |
| `enableArabicInput`   | `boolean`          | No       | `false`     | Passes the Arabic typing flag to the existing utility directive.                                                                  |
| `disabled`            | `boolean`          | No       | `false`     | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`            | `string`           | No       | `''`        | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`               | `string \| null`   | No       | `null`      | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output         | Payload                         | When it fires                                                           |
| -------------- | ------------------------------- | ----------------------------------------------------------------------- |
| `modelChange`  | `PasswordInputModelChangeEvent` | Emits a model-change event with field metadata.                         |
| `inputChanged` | `PasswordInputInputEvent`       | Emits when the user edits the field.                                    |
| `focusGained`  | `PasswordInputFocusEvent`       | Emits when the inner field gains focus.                                 |
| `focusLost`    | `PasswordInputBlurEvent`        | Emits when the inner field loses focus.                                 |
| `keyPressed`   | `PasswordInputKeydownEvent`     | Emits on the inner field keydown event.                                 |
| `keyReleased`  | `PasswordInputKeyupEvent`       | Emits on the inner field keyup event.                                   |
| `enterPressed` | `PasswordInputKeyEnterEvent`    | Emits when Enter is released in the inner field.                        |
| `valueChange`  | `string \| null`                | Emits the raw value once per committed user edit. Supports `[(value)]`. |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface PasswordInputModelChangeEvent extends PasswordInputFieldInfo {
  /** Updated password value */
  modelChangeEvent: string;
}

export interface PasswordInputFieldInfo {
  /** Current password value */
  modelValue: number;

  /** Field name provided by parent component */
  textFieldName: string | number;

  /** Native input element reference (if inputId exists) */
  inputRef?: Element | null;
}

export interface PasswordInputInputEvent extends PasswordInputFieldInfo {
  /** Native input event */
  inputChangeEvent: Event;
}

export interface PasswordInputFocusEvent extends PasswordInputFieldInfo {
  /** Native focus event */
  focusEvent: FocusEvent;
}

export interface PasswordInputBlurEvent extends PasswordInputFieldInfo {
  /** Native blur event */
  blurEvent: FocusEvent;
}

export interface PasswordInputKeydownEvent extends PasswordInputFieldInfo {
  /** Native keyboard event */
  keyDownEvent: KeyboardEvent;
}

export interface PasswordInputKeyupEvent extends PasswordInputFieldInfo {
  /** Native keyboard event */
  keyUpEvent: KeyboardEvent;
}

export interface PasswordInputKeyEnterEvent extends PasswordInputFieldInfo {
  /** Enter key or input-related event */
  keyEnterEvent: Event;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property            | Type                         | Description                                                                                |
| ------------------- | ---------------------------- | ------------------------------------------------------------------------------------------ |
| `modelValue`        | `any`                        | Internal model getter/setter backed by the shared control value.                           |
| `showPassword`      | `boolean`                    | Toggles visibility of the password.                                                        |
| `onChangeCallback`  | `(value: T \| null) => void` | Standard change and touch callbacks.                                                       |
| `onTouchedCallback` | `() => void`                 | —                                                                                          |
| `effectiveId`       | `string`                     | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                     | Description                                                                              |
| ------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `modelValueChange`  | `(modelValueChange: string): void`            | Emits when the password model value changes.                                             |
| `inputChange`       | `(changeValue: Event): void`                  | Emits on input change event.                                                             |
| `focusChange`       | `(onFocusEvent: FocusEvent): void`            | Emits when input gains focus.                                                            |
| `blurChange`        | `(blurEvent: FocusEvent): void`               | Emits when input loses focus.                                                            |
| `keydownHandle`     | `(event: KeyboardEvent): void`                | Emits on keydown event.                                                                  |
| `keyupHandle`       | `(event: KeyboardEvent): void`                | Emits on keyup event.                                                                    |
| `keyEnterHandle`    | `(event: Event): void`                        | Emits when Enter key is pressed.                                                         |
| `configureId`       | `(): void`                                    | —                                                                                        |
| `commitValue`       | `(value?: string \| null): void`              | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`    | `(event: FocusEvent): void`                   | Touch the outer control only when focus leaves the whole composite control.              |
| `writeValue`        | `(value: string \| null): void`               | Writes a new value from the form model to the view.                                      |
| `registerOnChange`  | `(fn: (value: string \| null) => void): void` | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched` | `(fn: () => void): void`                      | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`  | `(isDisabled: boolean): void`                 | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/password-input/password-input.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
