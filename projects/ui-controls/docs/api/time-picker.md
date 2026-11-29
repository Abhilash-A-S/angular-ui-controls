# TimePickerComponent

Time of day.

Selector `ui-time-picker`.

## Usage

```ts
import { TimePickerComponent } from 'angular-ui-controls';
```

Add `TimePickerComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-time-picker inputId="timePicker" label="Time picker (native 24h)" [(ngModel)]="timePicker" />
```

Example fields in the host component.

```ts
timePicker = '';
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input          | Type               | Required | Default     | Description                                                                                                                       |
| -------------- | ------------------ | -------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `inputId`      | `string`           | Yes      | —           | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                         |
| `label`        | `string`           | No       | `''`        | Label text or translation key displayed for this control.                                                                         |
| `errorMessage` | `string`           | No       | `''`        | Validation error message.                                                                                                         |
| `required`     | `boolean`          | No       | `false`     | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `fieldName`    | `string \| number` | No       | `undefined` | Consumer-defined field identifier included in event metadata.                                                                     |
| `placeholder`  | `string`           | No       | `''`        | Hint text or translation key displayed while the control is empty.                                                                |
| `readonly`     | `boolean`          | No       | `false`     | Requests the existing read-only behavior without disabling the parent form control.                                               |
| `minTime`      | `string`           | No       | `undefined` | Minimum selectable time.                                                                                                          |
| `maxTime`      | `string`           | No       | `undefined` | Maximum selectable time.                                                                                                          |
| `disabled`     | `boolean`          | No       | `false`     | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`     | `string`           | No       | `''`        | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`        | `string \| null`   | No       | `null`      | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output            | Payload                   | When it fires                                                           |
| ----------------- | ------------------------- | ----------------------------------------------------------------------- |
| `modelChange`     | `TimePickerFieldInfo`     | Emits a model-change event with field metadata.                         |
| `changeCommitted` | `TimePickerChange`        | Emits from the existing change handler.                                 |
| `inputChanged`    | `TimePickerChangeEvent`   | Emits when the user edits the field.                                    |
| `focusGained`     | `TimePickerFocusEvent`    | Emits when the inner field gains focus.                                 |
| `focusLost`       | `TimePickerFocusEvent`    | Emits when the inner field loses focus.                                 |
| `keyPressed`      | `TimePickerKeyboardEvent` | Emits on the inner field keydown event.                                 |
| `keyReleased`     | `TimePickerKeyboardEvent` | Emits on the inner field keyup event.                                   |
| `enterPressed`    | `TimePickerKeyboardEvent` | Emits when Enter is released in the inner field.                        |
| `valueChange`     | `string \| null`          | Emits the raw value once per committed user edit. Supports `[(value)]`. |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface TimePickerFieldInfo {
  /** Selected time value (model value) */
  modelValue: string;

  /** Field identifier used by parent components */
  textFieldName: string | number;

  /** Optional reference to the input element */
  inputRef?: HTMLElement | null;
}

export interface TimePickerChange extends TimePickerFieldInfo {
  /** Native input or change event */
  changeEvent?: Event;
}

export interface TimePickerChangeEvent extends TimePickerFieldInfo {
  /** Native input or change event */
  changeEvent?: Event;
}

export interface TimePickerFocusEvent extends TimePickerFieldInfo {
  /** Native focus or blur event */
  focusEvent?: FocusEvent;
}

export interface TimePickerKeyboardEvent extends TimePickerFieldInfo {
  /** Keyboard event object */
  keyboardEvent?: KeyboardEvent;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property            | Type                           | Description                                                                                |
| ------------------- | ------------------------------ | ------------------------------------------------------------------------------------------ |
| `timeInput`         | `ElementRef<HTMLInputElement>` | —                                                                                          |
| `modelValue`        | `string`                       | Internal model getter/setter backed by the shared control value.                           |
| `onChangeCallback`  | `(value: T \| null) => void`   | Standard change and touch callbacks.                                                       |
| `onTouchedCallback` | `() => void`                   | —                                                                                          |
| `effectiveId`       | `string`                       | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                     | Description                                                                              |
| ------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `openTimePicker`    | `(): void`                                    | Opens the browser native time picker popup window.                                       |
| `handleModelChange` | `(event: any): void`                          | Handles ngModel value change.                                                            |
| `onFocus`           | `(): void`                                    | Handles focus event.                                                                     |
| `onBlur`            | `(): void`                                    | Handles blur event.                                                                      |
| `onKeyUp`           | `(event: KeyboardEvent): void`                | Handles keyup event.                                                                     |
| `onKeyDown`         | `(event: KeyboardEvent): void`                | Handles keydown event.                                                                   |
| `onInput`           | `(event: Event): void`                        | Handles input event.                                                                     |
| `onChangeHandler`   | `(event: any): void`                          | Handles change event.                                                                    |
| `onEnter`           | `(event: Event): void`                        | —                                                                                        |
| `configureId`       | `(): void`                                    | —                                                                                        |
| `commitValue`       | `(value?: string \| null): void`              | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`    | `(event: FocusEvent): void`                   | Touch the outer control only when focus leaves the whole composite control.              |
| `writeValue`        | `(value: string \| null): void`               | Writes a new value from the form model to the view.                                      |
| `registerOnChange`  | `(fn: (value: string \| null) => void): void` | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched` | `(fn: () => void): void`                      | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`  | `(isDisabled: boolean): void`                 | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/time-picker/time-picker.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
