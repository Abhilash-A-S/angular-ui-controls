# DateTimePickerComponent

Date and time in one control.

Selector `ui-date-time-picker`.

## Usage

```ts
import { DateTimePickerComponent } from 'angular-ui-controls';
```

Add `DateTimePickerComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-date-time-picker inputId="dateTime" label="Date & time" [(ngModel)]="dateTime" />
```

Example fields in the host component.

```ts
dateTime: Date | null = null;
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input                  | Type               | Required | Default     | Description                                                                                                                       |
| ---------------------- | ------------------ | -------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `label`                | `string`           | No       | `''`        | Label text or translation key displayed for this control.                                                                         |
| `inputId`              | `string`           | Yes      | —           | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                         |
| `errorMessage`         | `string`           | No       | `''`        | Error message displayed for validation.                                                                                           |
| `required`             | `boolean`          | No       | `false`     | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `fieldName`            | `string \| number` | No       | `undefined` | Consumer-defined field identifier included in event metadata.                                                                     |
| `placeholder`          | `string`           | No       | `''`        | Hint text or translation key displayed while the control is empty.                                                                |
| `readonly`             | `boolean`          | No       | `false`     | Requests the existing read-only behavior without disabling the parent form control.                                               |
| `autoPopulateDateTime` | `boolean`          | No       | `true`      | Automatically populate current date-time.                                                                                         |
| `minDate`              | `Date`             | No       | `undefined` | Minimum selectable date-time.                                                                                                     |
| `maxDate`              | `Date`             | No       | `undefined` | Maximum selectable date-time.                                                                                                     |
| `disabled`             | `boolean`          | No       | `false`     | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`             | `string`           | No       | `''`        | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`                | `Date \| null`     | No       | `null`      | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output            | Payload                          | When it fires                                                           |
| ----------------- | -------------------------------- | ----------------------------------------------------------------------- |
| `dateChange`      | `DateTimePickerDateChangeEvent`  | Emits when the date-selection handler runs.                             |
| `modelChange`     | `DateTimePickerModelChangeEvent` | Emits a model-change event with field metadata.                         |
| `changeCommitted` | `DateTimePickerChangeEvent`      | Emits from the existing change handler.                                 |
| `inputChanged`    | `DateTimePickerInputEvent`       | Emits when the user edits the field.                                    |
| `focusGained`     | `DateTimePickerFocusEvent`       | Emits when the inner field gains focus.                                 |
| `focusLost`       | `DateTimePickerBlurEvent`        | Emits when the inner field loses focus.                                 |
| `keyPressed`      | `DateTimePickerKeydownEvent`     | Emits on the inner field keydown event.                                 |
| `keyReleased`     | `DateTimePickerKeyupEvent`       | Emits on the inner field keyup event.                                   |
| `enterPressed`    | `DateTimePickerKeyEnter`         | Emits when Enter is released in the inner field.                        |
| `valueChange`     | `Date \| null`                   | Emits the raw value once per committed user edit. Supports `[(value)]`. |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface DateTimePickerDateChangeEvent extends DateTimePickerFieldInfo {
  /** Date-time picker change value */
  dateChangeEvent: NgxMatDatepickerInputEvent<any, any>;
}

export interface DateTimePickerFieldInfo {
  /** Current date-time value */
  modelValue: Date;

  /** Field name provided by parent */
  textFieldName: string | number;

  /** Native input element reference (if inputId provided) */
  inputRef?: Element | null;
}

export interface DateTimePickerModelChangeEvent extends DateTimePickerFieldInfo {
  /** Updated model value */
  modelChangeEvent: Date;
}

export interface DateTimePickerChangeEvent extends DateTimePickerFieldInfo {
  /** Native change event */
  changeEvent: Event;
}

export interface DateTimePickerInputEvent extends DateTimePickerFieldInfo {
  /** Native input event */
  inputChangeEvent: Event;
}

export interface DateTimePickerFocusEvent extends DateTimePickerFieldInfo {
  /** Native focus event */
  focusEvent: FocusEvent;
}

export interface DateTimePickerBlurEvent extends DateTimePickerFieldInfo {
  /** Native blur event */
  blurEvent: FocusEvent;
}

export interface DateTimePickerKeydownEvent extends DateTimePickerFieldInfo {
  /** Native keyboard event */
  keyDownEvent: KeyboardEvent;
}

export interface DateTimePickerKeyupEvent extends DateTimePickerFieldInfo {
  /** Native keyboard event */
  keyUpEvent: KeyboardEvent;
}

export interface DateTimePickerKeyEnter extends DateTimePickerFieldInfo {
  /** Native keyboard event */
  keyDownEvent: KeyboardEvent;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property            | Type                         | Description                                                                                |
| ------------------- | ---------------------------- | ------------------------------------------------------------------------------------------ |
| `pickerWithActions` | `NgxMatDatetimepicker<any>`  | —                                                                                          |
| `modelValue`        | `Date`                       | Internal model getter/setter backed by the shared control value.                           |
| `onChangeCallback`  | `(value: T \| null) => void` | Standard change and touch callbacks.                                                       |
| `onTouchedCallback` | `() => void`                 | —                                                                                          |
| `effectiveId`       | `string`                     | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                                  | Description                                                                              |
| ------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `isApplyDisabled`   | `(_picker?: unknown): boolean`                             | Compatibility helper. The picker input validates min/max through its public API.         |
| `handleDateChange`  | `(dateChange: NgxMatDatepickerInputEvent<any, any>): void` | Handles date-time picker change event.                                                   |
| `handleModelChange` | `(modelValueChange: Date): void`                           | Handles ngModel value change.                                                            |
| `onFocus`           | `(onFocus: FocusEvent): void`                              | Handles focus event.                                                                     |
| `onBlur`            | `(onBlur: FocusEvent): void`                               | Handles blur event.                                                                      |
| `onKeyUp`           | `(onKeyUp: KeyboardEvent): void`                           | Handles keyup event.                                                                     |
| `onKeyDown`         | `(onKeyDown: KeyboardEvent): void`                         | Handles keydown event.                                                                   |
| `onInput`           | `(onInputChange: Event): void`                             | Handles input event.                                                                     |
| `onChangeHandler`   | `(changeEvent: Event): void`                               | Handles change event.                                                                    |
| `onPickerOpened`    | `(): void`                                                 | Kept for callers; defaultTime and startAt configure the public picker API.               |
| `onEnter`           | `(event: Event): void`                                     | —                                                                                        |
| `configureId`       | `(): void`                                                 | —                                                                                        |
| `commitValue`       | `(value?: Date \| null): void`                             | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`    | `(event: FocusEvent): void`                                | Touch the outer control only when focus leaves the whole composite control.              |
| `writeValue`        | `(value: Date \| null): void`                              | Writes a new value from the form model to the view.                                      |
| `registerOnChange`  | `(fn: (value: Date \| null) => void): void`                | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched` | `(fn: () => void): void`                                   | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`  | `(isDisabled: boolean): void`                              | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/date-time-picker/date-time-picker.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
