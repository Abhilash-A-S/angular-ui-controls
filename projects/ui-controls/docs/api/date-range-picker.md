# DateRangePickerComponent

Start and end dates.

Selector `ui-date-range-picker`.

## Usage

```ts
import { DateRangePickerComponent } from 'angular-ui-controls';
```

Add `DateRangePickerComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-date-range-picker
  startInputId="rangeStart"
  endInputId="rangeEnd"
  label="Date range (start – end)"
  startPlaceholder="Start date"
  endPlaceholder="End date"
  [(ngModel)]="dateRange"
/>
```

Example fields in the host component.

```ts
dateRange: { start: Date | null; end: Date | null } = { start: null, end: null };
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input                  | Type               | Required | Default     | Description                                                                                                                       |
| ---------------------- | ------------------ | -------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `startInputId`         | `string`           | Yes      | —           | Identifier for the range start input, combined with idPrefix when supplied.                                                       |
| `endInputId`           | `string`           | Yes      | —           | Identifier for the range end input, combined with idPrefix when supplied.                                                         |
| `label`                | `string`           | No       | `''`        | Label text or translation key displayed for this control.                                                                         |
| `errorMessage`         | `string`           | No       | `''`        | Error message displayed for validation.                                                                                           |
| `required`             | `boolean`          | No       | `false`     | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `startDisabled`        | `boolean`          | No       | `false`     | Disable start date input.                                                                                                         |
| `endDisabled`          | `boolean`          | No       | `false`     | Disable end date input.                                                                                                           |
| `fieldName`            | `string \| number` | No       | `undefined` | Consumer-defined field identifier included in event metadata.                                                                     |
| `startPlaceholder`     | `string`           | No       | `''`        | Placeholder for start date input.                                                                                                 |
| `endPlaceholder`       | `string`           | No       | `''`        | Placeholder for end date input.                                                                                                   |
| `endReadonly`          | `boolean`          | No       | `false`     | Makes end date input read-only.                                                                                                   |
| `startReadonly`        | `boolean`          | No       | `false`     | Makes start date input read-only.                                                                                                 |
| `autoPopulateDateTime` | `boolean`          | No       | `true`      | Automatically populate current date.                                                                                              |
| `startMinDate`         | `Date`             | No       | `undefined` | Minimum allowed start date.                                                                                                       |
| `startMaxDate`         | `Date`             | No       | `undefined` | Maximum allowed start date.                                                                                                       |
| `endMinDate`           | `Date`             | No       | `undefined` | Minimum allowed end date.                                                                                                         |
| `endMaxDate`           | `Date`             | No       | `undefined` | Maximum allowed end date.                                                                                                         |
| `disabled`             | `boolean`          | No       | `false`     | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`             | `string`           | No       | `''`        | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`                | `any`              | No       | `null`      | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output            | Payload                     | When it fires                                                           |
| ----------------- | --------------------------- | ----------------------------------------------------------------------- |
| `modelChange`     | `DateRangeModelChangeEvent` | Emits a model-change event with field metadata.                         |
| `changeCommitted` | `DateRangeChangeEvent`      | Emits from the existing change handler.                                 |
| `inputChanged`    | `DateRangeInputEvent`       | Emits when the user edits the field.                                    |
| `focusGained`     | `DateRangeFocusEvent`       | Emits when the inner field gains focus.                                 |
| `focusLost`       | `DateRangeBlurEvent`        | Emits when the inner field loses focus.                                 |
| `keyPressed`      | `DateRangeKeydownEvent`     | Emits on the inner field keydown event.                                 |
| `keyReleased`     | `DateRangeKeyupEvent`       | Emits on the inner field keyup event.                                   |
| `enterPressed`    | `DateRangeEnterEvent`       | Reserved for compatibility. This component currently does not emit it.  |
| `dateChange`      | `DateRangeDateChangeEvent`  | Emits when the date-selection handler runs.                             |
| `valueChange`     | `any`                       | Emits the raw value once per committed user edit. Supports `[(value)]`. |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface DateRangeModelChangeEvent extends DateRangeFieldInfo {
  dateType: DateType;
  modelChangeEvent: Date;
}

export interface DateRangeFieldInfo {
  /** Start date value */
  startDate: Date | null;

  /** End date value */
  endDate: Date | null;

  /** Field name provided by parent */
  fieldName: string | number;
}

export type DateType = 'START_DATE' | 'END_DATE';

export interface DateRangeChangeEvent extends DateRangeFieldInfo {
  dateType: DateType;
  changeEvent: Event;
}

export interface DateRangeInputEvent extends DateRangeFieldInfo {
  dateType: DateType;
  inputChangeEvent: Event;
}

export interface DateRangeFocusEvent extends DateRangeFieldInfo {
  dateType: DateType;
  onFocusEvent: FocusEvent;
}

export interface DateRangeBlurEvent extends DateRangeFieldInfo {
  dateType: DateType;
  blurEvent: FocusEvent;
}

export interface DateRangeKeydownEvent extends DateRangeFieldInfo {
  dateType: DateType;
  keyDownEvent: KeyboardEvent;
}

export interface DateRangeKeyupEvent extends DateRangeFieldInfo {
  dateType: DateType;
  keyUpEvent: KeyboardEvent;
}

export interface DateRangeEnterEvent extends DateRangeFieldInfo {
  dateType: DateType;
  keyUpEvent: KeyboardEvent;
}

export interface DateRangeDateChangeEvent extends DateRangeFieldInfo {
  dateType: DateType;
  dateChangeEvent: any;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property            | Type                         | Description                                                                                |
| ------------------- | ---------------------------- | ------------------------------------------------------------------------------------------ |
| `dateRangePicker`   | `MatDateRangePicker<any>`    | —                                                                                          |
| `effectiveIdFrom`   | `string`                     | —                                                                                          |
| `effectiveIdTo`     | `string`                     | —                                                                                          |
| `startModelValue`   | `Date \| null`               | —                                                                                          |
| `endModelValue`     | `Date \| null`               | —                                                                                          |
| `onChangeCallback`  | `(value: T \| null) => void` | Standard change and touch callbacks.                                                       |
| `onTouchedCallback` | `() => void`                 | —                                                                                          |
| `effectiveId`       | `string`                     | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                          | Description                                                                              |
| ------------------- | -------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `configureId`       | `(): void`                                         | —                                                                                        |
| `handleDateChange`  | `(event: any, dateType: DateType): void`           | Handles date change for start or end date.                                               |
| `handleModelChange` | `(event: Date, dateType: DateType): void`          | Handles ngModel change for start or end date.                                            |
| `onFocus`           | `(event: FocusEvent, dateType: DateType): void`    | Handles focus event for start or end date input.                                         |
| `onBlur`            | `(event: FocusEvent, dateType: DateType): void`    | Handles blur event for start or end date input.                                          |
| `onKeyUp`           | `(event: KeyboardEvent, dateType: DateType): void` | Handles keyup event for start or end date input.                                         |
| `onKeyDown`         | `(event: KeyboardEvent, dateType: DateType): void` | Handles keydown event for start or end date input.                                       |
| `onInput`           | `(event: Event, dateType: DateType): void`         | Handles input event for start or end date input.                                         |
| `onChangeHandler`   | `(event: any, dateType: DateType): void`           | Handles change event for start or end date input.                                        |
| `commitValue`       | `(value?: any \| null): void`                      | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`    | `(event: FocusEvent): void`                        | Touch the outer control only when focus leaves the whole composite control.              |
| `writeValue`        | `(value: any \| null): void`                       | Writes a new value from the form model to the view.                                      |
| `registerOnChange`  | `(fn: (value: any \| null) => void): void`         | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched` | `(fn: () => void): void`                           | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`  | `(isDisabled: boolean): void`                      | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/date-range-picker/date-range-picker.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
