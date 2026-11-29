# DatePickerComponent

Single date.

Selector `ui-date-picker`.

## Usage

```ts
import { DatePickerComponent } from 'angular-ui-controls';
```

Add `DatePickerComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-date-picker inputId="date" label="Choose a date" [(ngModel)]="date" />
```

Example fields in the host component.

```ts
date: Date | null = null;
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input                  | Type               | Required | Default     | Description                                                                                                                       |
| ---------------------- | ------------------ | -------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `inputId`              | `string`           | Yes      | —           | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                         |
| `label`                | `string`           | No       | `''`        | Label text or translation key displayed for this control.                                                                         |
| `errorMessage`         | `string`           | No       | `''`        | Error message displayed for validation.                                                                                           |
| `required`             | `boolean`          | No       | `false`     | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `fieldName`            | `string \| number` | No       | `undefined` | Consumer-defined field identifier included in event metadata.                                                                     |
| `placeholder`          | `string`           | No       | `''`        | Hint text or translation key displayed while the control is empty.                                                                |
| `readonly`             | `boolean`          | No       | `false`     | Requests the existing read-only behavior without disabling the parent form control.                                               |
| `autoPopulateDateTime` | `boolean`          | No       | `true`      | Automatically populate current date on load.                                                                                      |
| `minDate`              | `Date`             | No       | `undefined` | Minimum selectable date.                                                                                                          |
| `maxDate`              | `Date`             | No       | `undefined` | Maximum selectable date.                                                                                                          |
| `showTodayDate`        | `boolean`          | No       | `false`     | Flag to control whether today's date should be displayed in the UI.                                                               |
| `disabled`             | `boolean`          | No       | `false`     | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`             | `string`           | No       | `''`        | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`                | `Date \| null`     | No       | `null`      | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output            | Payload                      | When it fires                                                           |
| ----------------- | ---------------------------- | ----------------------------------------------------------------------- |
| `modelChange`     | `DatePickerModelChangeEvent` | Emits a model-change event with field metadata.                         |
| `changeCommitted` | `DatePickerChangeEvent`      | Emits from the existing change handler.                                 |
| `inputChanged`    | `DatePickerInputEvent`       | Emits when the user edits the field.                                    |
| `focusGained`     | `DatePickerFocusEvent`       | Emits when the inner field gains focus.                                 |
| `focusLost`       | `DatePickerBlurEvent`        | Emits when the inner field loses focus.                                 |
| `keyPressed`      | `DatePickerKeyDownEvent`     | Emits on the inner field keydown event.                                 |
| `keyReleased`     | `DatePickerKeyUpEvent`       | Emits on the inner field keyup event.                                   |
| `enterPressed`    | `DatePickerEnterEvent`       | Reserved for compatibility. This component currently does not emit it.  |
| `dateChange`      | `DatePickerDateChangeEvent`  | Emits when the date-selection handler runs.                             |
| `valueChange`     | `Date \| null`               | Emits the raw value once per committed user edit. Supports `[(value)]`. |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface DatePickerModelChangeEvent extends DatePickerFieldInfo {
  modelChangeEvent: Date | null;
}

export interface DatePickerFieldInfo {
  /** Native input reference (available when inputId is provided) */
  inputRef?: HTMLElement | null;

  /** Current selected date value */
  modelValue: Date | null;

  /** Field identifier from parent component */
  textFieldName: string | number;
}

export interface DatePickerChangeEvent extends DatePickerFieldInfo {
  onChangeEvent: Event;
}

export interface DatePickerInputEvent extends DatePickerFieldInfo {
  changeEvent: Event;
}

export interface DatePickerFocusEvent extends DatePickerFieldInfo {
  onFocusEvent: FocusEvent;
}

export interface DatePickerBlurEvent extends DatePickerFieldInfo {
  onBlurEvent: FocusEvent;
}

export interface DatePickerKeyDownEvent extends DatePickerFieldInfo {
  onkeyDownEvent: KeyboardEvent;
}

export interface DatePickerKeyUpEvent extends DatePickerFieldInfo {
  onKeyUpEvent: KeyboardEvent;
}

export interface DatePickerEnterEvent extends DatePickerFieldInfo {
  onKeyUpEvent: KeyboardEvent;
}

export interface DatePickerDateChangeEvent extends DatePickerFieldInfo {
  dateChangeEvent: MatDatepickerInputEvent<Date>;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property            | Type                         | Description                                                                                                                                                          |
| ------------------- | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `modelValue`        | `Date`                       | Internal model getter/setter backed by the shared control value.                                                                                                     |
| `datePickerFooter`  | `ElementRef`                 | ViewChild reference to the custom footer DOM element. This element is appended manually to the mat-calendar rendered inside the Angular Material datepicker overlay. |
| `datePicker`        | `MatDatepicker<any>`         | ViewChild reference to the MatDatepicker component. Used to detect when the datepicker opens so overlay DOM manipulation can be safely performed.                    |
| `todayDate`         | `string`                     | —                                                                                                                                                                    |
| `onChangeCallback`  | `(value: T \| null) => void` | Standard change and touch callbacks.                                                                                                                                 |
| `onTouchedCallback` | `() => void`                 | —                                                                                                                                                                    |
| `effectiveId`       | `string`                     | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead).                                                                           |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method               | Signature                                                  | Description                                                                              |
| -------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `handleDateChange`   | `(onDateChangeEvent: MatDatepickerInputEvent<Date>): void` | Handles date picker change event.                                                        |
| `handleModelChange`  | `(modelChange: Date \| null): void`                        | Handles ngModel change event.                                                            |
| `onFocus`            | `(onFocus: FocusEvent): void`                              | Handles focus event.                                                                     |
| `onBlur`             | `(onBlur: FocusEvent): void`                               | Handles blur event.                                                                      |
| `onKeyUp`            | `(onkeyUp: KeyboardEvent): void`                           | Handles keyup event.                                                                     |
| `onKeyDown`          | `(onkeyDown: KeyboardEvent): void`                         | Handles keydown event.                                                                   |
| `onInput`            | `(event: Event): void`                                     | Handles keydown event.                                                                   |
| `onChangeHandler`    | `(event: any): void`                                       | Handles change event.                                                                    |
| `calendarOpen`       | `(): void`                                                 | Retained for compatibility; Material owns overlay rendering.                             |
| `todayDateSelection` | `(): void`                                                 | —                                                                                        |
| `configureId`        | `(): void`                                                 | —                                                                                        |
| `commitValue`        | `(value?: Date \| null): void`                             | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`     | `(event: FocusEvent): void`                                | Touch the outer control only when focus leaves the whole composite control.              |
| `writeValue`         | `(value: Date \| null): void`                              | Writes a new value from the form model to the view.                                      |
| `registerOnChange`   | `(fn: (value: Date \| null) => void): void`                | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched`  | `(fn: () => void): void`                                   | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`   | `(isDisabled: boolean): void`                              | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/date-picker/date-picker.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
