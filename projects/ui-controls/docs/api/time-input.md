# TimeInputComponent

Separate hour and minute inputs.

Selector `ui-time-input`.

## Usage

```ts
import { TimeInputComponent } from 'angular-ui-controls';
```

Add `TimeInputComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-time-input
  hoursInputId="timeHr"
  minutesInputId="timeMin"
  label="Duration (HH:MM)"
  [(ngModel)]="time"
/>
```

Example fields in the host component.

```ts
time = '';
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input                 | Type               | Required | Default     | Description                                                                                                                       |
| --------------------- | ------------------ | -------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `preventCopyPasteCut` | `boolean`          | No       | `false`     | Blocks copy, cut, and paste on the field when enabled.                                                                            |
| `hoursInputId`        | `string`           | Yes      | —           | Identifier for the hours input, combined with idPrefix when supplied.                                                             |
| `minutesInputId`      | `string`           | Yes      | —           | Identifier for the minutes input, combined with idPrefix when supplied.                                                           |
| `errorMessage`        | `string`           | No       | `''`        | Validation error message.                                                                                                         |
| `required`            | `boolean`          | No       | `false`     | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `fieldName`           | `string \| number` | No       | `undefined` | Consumer-defined field identifier included in event metadata.                                                                     |
| `readonly`            | `boolean`          | No       | `false`     | Requests the existing read-only behavior without disabling the parent form control.                                               |
| `disabled`            | `boolean`          | No       | `false`     | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`            | `string`           | No       | `''`        | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`               | `string \| null`   | No       | `null`      | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output         | Payload          | When it fires                                                                                                                                               |
| -------------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `modelChange`  | `any`            | Emits a model-change event with field metadata. Emits `{ modelChangeEvent: string \| null; modelValue: string \| null; textFieldName: string \| number; }`. |
| `inputChanged` | `any`            | Emits when the user edits the field. Emits `{ changeEvent: Event; modelValue: string \| null; textFieldName: string \| number; }`.                          |
| `focusGained`  | `any`            | Emits when the inner field gains focus. Emits `{ focusEvent: FocusEvent; modelValue: string \| null; textFieldName: string \| number; }`.                   |
| `focusLost`    | `any`            | Emits when the inner field loses focus. Emits `{ blurEvent: FocusEvent; modelValue: string \| null; textFieldName: string \| number; }`.                    |
| `keyPressed`   | `any`            | Emits on the inner field keydown event. Emits `{ keyDownEvent: KeyboardEvent; modelValue: string \| null; textFieldName: string \| number; }`.              |
| `keyReleased`  | `any`            | Emits on the inner field keyup event. Emits `{ keyUpEvent: KeyboardEvent; modelValue: string \| null; textFieldName: string \| number; }`.                  |
| `enterPressed` | `any`            | Emits when Enter is released in the inner field. Emits `{ keyEnterEvent: Event; modelValue: string \| null; textFieldName: string \| number; }`.            |
| `valueChange`  | `string \| null` | Emits the raw value once per committed user edit. Supports `[(value)]`.                                                                                     |

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property            | Type                         | Description                                                                                |
| ------------------- | ---------------------------- | ------------------------------------------------------------------------------------------ |
| `effectiveIdHr`     | `string`                     | —                                                                                          |
| `effectiveIdMin`    | `string`                     | —                                                                                          |
| `hours`             | `string`                     | —                                                                                          |
| `minutes`           | `string`                     | —                                                                                          |
| `modelValue`        | `string`                     | Internal model getter/setter backed by the shared control value.                           |
| `onChangeCallback`  | `(value: T \| null) => void` | Standard change and touch callbacks.                                                       |
| `onTouchedCallback` | `() => void`                 | —                                                                                          |
| `effectiveId`       | `string`                     | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                                                           | Description                                                                              |
| ------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `configureId`       | `(): void`                                                                          | —                                                                                        |
| `writeValue`        | `(savedTime: string \| null): void`                                                 | —                                                                                        |
| `modelValueChange`  | `(_modelChange: unknown): void`                                                     | Emits when the model value changes.                                                      |
| `inputChange`       | `(changeValue: Event): void`                                                        | Emits when the input value changes.                                                      |
| `focusChange`       | `(onFocus: FocusEvent): void`                                                       | Emits when input gains focus.                                                            |
| `blurChange`        | `(blurEvent: FocusEvent): void`                                                     | Emits when input loses focus.                                                            |
| `keydownHandle`     | `(event: KeyboardEvent): void`                                                      | Emits on keydown action.                                                                 |
| `keyupHandle`       | `(event: KeyboardEvent): void`                                                      | Emits on keyup action.                                                                   |
| `keyEnterHandle`    | `(event: Event): void`                                                              | Emits when Enter key is pressed.                                                         |
| `onKeyUp`           | `(event: KeyboardEvent, restrictNumber: number, field: "hours" \| "minutes"): void` | —                                                                                        |
| `setZeroBefore`     | `(): void`                                                                          | —                                                                                        |
| `acceptNumberOnly`  | `(event: KeyboardEvent): boolean`                                                   | —                                                                                        |
| `commitValue`       | `(value?: string \| null): void`                                                    | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`    | `(event: FocusEvent): void`                                                         | Touch the outer control only when focus leaves the whole composite control.              |
| `registerOnChange`  | `(fn: (value: string \| null) => void): void`                                       | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched` | `(fn: () => void): void`                                                            | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`  | `(isDisabled: boolean): void`                                                       | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/time-input/time-input.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
