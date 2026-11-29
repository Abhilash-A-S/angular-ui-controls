# RadioGroupComponent

One choice from a set.

Selector `ui-radio-group`. The package also exports this component as `RadioButtonComponent` with the `ui-radio-button` selector.

## Usage

```ts
import { RadioGroupComponent } from 'angular-ui-controls';
```

Add `RadioGroupComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-radio-group
  inputId="priority"
  label="Priority"
  [(ngModel)]="priority"
  [options]="priorities"
  labelKey="label"
  valueKey="value"
/>
```

Example fields in the host component.

```ts
priority = 'medium';
priorities = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input          | Type                  | Required | Default     | Description                                                                                                                       |
| -------------- | --------------------- | -------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `inputId`      | `string`              | Yes      | —           | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                         |
| `label`        | `string`              | No       | `''`        | Label text or translation key displayed for this control.                                                                         |
| `labelKey`     | `string`              | No       | `''`        | Property name read from an option object to obtain its visible label.                                                             |
| `options`      | `RadioButtonOption[]` | No       | `[]`        | Options rendered by the control; use the label/value key inputs for object options.                                               |
| `errorMessage` | `string`              | No       | `''`        | Error message displayed on validation failure.                                                                                    |
| `required`     | `boolean`             | No       | `false`     | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `fieldName`    | `string \| number`    | No       | `undefined` | Consumer-defined field identifier included in event metadata.                                                                     |
| `valueKey`     | `string`              | No       | `''`        | Property name used to identify or extract an option value.                                                                        |
| `disabled`     | `boolean`             | No       | `false`     | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`     | `string`              | No       | `''`        | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`        | `any`                 | No       | `null`      | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output         | Payload                       | When it fires                                                           |
| -------------- | ----------------------------- | ----------------------------------------------------------------------- |
| `modelChange`  | `RadioButtonModelChangeEvent` | Emits a model-change event with field metadata.                         |
| `inputChanged` | `RadioButtonInputEvent`       | Emits when the user edits the field.                                    |
| `valueChange`  | `any`                         | Emits the raw value once per committed user edit. Supports `[(value)]`. |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export type RadioButtonOption = string | number | Record<string, any>;

export interface RadioButtonModelChangeEvent extends RadioButtonFieldInfo {
  /** Updated selected radio value */
  modelChangeEvent: any;
  index?: number;
}

export interface RadioButtonFieldInfo {
  /** Currently selected radio value */
  modelValue: any;

  /** Field identifier used by parent component */
  textFieldName: string | number;

  /** Optional native input element reference */
  inputRef?: Element | null;
}

export interface RadioButtonInputEvent extends RadioButtonFieldInfo {
  /** Native input event */
  changeEvent: Event;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property            | Type                         | Description                                                                                |
| ------------------- | ---------------------------- | ------------------------------------------------------------------------------------------ |
| `modelValue`        | `any`                        | Internal model getter/setter backed by the shared control value.                           |
| `inputModelValue`   | `any`                        | **Deprecated.** Use value for direct component access.                                     |
| `onChangeCallback`  | `(value: T \| null) => void` | Standard change and touch callbacks.                                                       |
| `onTouchedCallback` | `() => void`                 | —                                                                                          |
| `effectiveId`       | `string`                     | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                  | Description                                                                              |
| ------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `onGroupChange`     | `(event: MatRadioChange): void`            | —                                                                                        |
| `modelValueChange`  | `(modelChange: RadioButtonOption): void`   | Emits when the selected radio value changes.                                             |
| `inputChange`       | `(changeValue: Event): void`               | Emits when a radio input change event occurs.                                            |
| `getOptionValue`    | `(option: RadioButtonOption): any`         | —                                                                                        |
| `getOptionLabel`    | `(option: RadioButtonOption): any`         | —                                                                                        |
| `isOptionDisabled`  | `(option: RadioButtonOption): boolean`     | —                                                                                        |
| `getModelValue`     | `(): any`                                  | —                                                                                        |
| `configureId`       | `(): void`                                 | —                                                                                        |
| `commitValue`       | `(value?: any \| null): void`              | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`    | `(event: FocusEvent): void`                | Touch the outer control only when focus leaves the whole composite control.              |
| `writeValue`        | `(value: any \| null): void`               | Writes a new value from the form model to the view.                                      |
| `registerOnChange`  | `(fn: (value: any \| null) => void): void` | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched` | `(fn: () => void): void`                   | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`  | `(isDisabled: boolean): void`              | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/radio-button/radio-button.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
