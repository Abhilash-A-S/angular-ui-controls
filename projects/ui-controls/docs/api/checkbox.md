# CheckboxComponent

Boolean selection.

Selector `ui-checkbox`.

## Usage

```ts
import { CheckboxComponent } from 'angular-ui-controls';
```

Add `CheckboxComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-checkbox inputId="updates" label="Receive updates" [(ngModel)]="updates" />
```

Example fields in the host component.

```ts
updates = false;
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input           | Type               | Required | Default     | Description                                                                                                                              |
| --------------- | ------------------ | -------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `inputId`       | `string`           | Yes      | —           | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                                |
| `tooltip`       | `string`           | No       | `''`        | Tooltip text displayed on hover.                                                                                                         |
| `label`         | `string`           | No       | `''`        | Label text or translation key displayed for this control.                                                                                |
| `errorMessage`  | `string`           | No       | `''`        | Error message displayed for validation.                                                                                                  |
| `required`      | `boolean`          | No       | `false`     | Marks the control as required. Configure any parent-form validators separately.                                                          |
| `fieldName`     | `string \| number` | No       | `undefined` | Consumer-defined field identifier included in event metadata.                                                                            |
| `indeterminate` | `boolean`          | No       | `false`     | The indeterminate state is typically used in a "select all" scenario, where it indicates that some but not all child items are selected. |
| `disabled`      | `boolean`          | No       | `false`     | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion.        |
| `idPrefix`      | `string`           | No       | `''`        | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                                     |
| `value`         | `boolean \| null`  | No       | `null`      | Canonical value binding. Programmatic writes never emit user change events.                                                              |

## Outputs

| Output         | Payload                    | When it fires                                                           |
| -------------- | -------------------------- | ----------------------------------------------------------------------- |
| `clicked`      | `MouseEvent`               | Emits when the existing click handler runs.                             |
| `modelChange`  | `CheckboxFieldInfo`        | Emits a model-change event with field metadata.                         |
| `inputChanged` | `CheckboxInputChangeEvent` | Emits when the user edits the field.                                    |
| `valueChange`  | `boolean \| null`          | Emits the raw value once per committed user edit. Supports `[(value)]`. |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface CheckboxFieldInfo {
  inputRef?: Element | null;
  modelValue: boolean;
  textFieldName: string | number;
}

export interface CheckboxInputChangeEvent extends CheckboxFieldInfo {
  changeEvent: Event | MatCheckboxChange;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property            | Type                         | Description                                                                                |
| ------------------- | ---------------------------- | ------------------------------------------------------------------------------------------ |
| `isChecked`         | `boolean`                    | Internal model bound to checkbox.                                                          |
| `inputModelValue`   | `boolean`                    | **Deprecated.** Use isChecked for direct component access.                                 |
| `modelValue`        | `boolean`                    | Internal model alias for template/fieldInfo compatibility.                                 |
| `onChangeCallback`  | `(value: T \| null) => void` | Standard change and touch callbacks.                                                       |
| `onTouchedCallback` | `() => void`                 | —                                                                                          |
| `effectiveId`       | `string`                     | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                                      | Description                                                                              |
| ------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `modelValueChange`  | `(): void`                                                     | Emits updated model value when ngModel changes.                                          |
| `inputChange`       | `(changeValue: Event, typeofChange: string): void`             | Emits input event details along with field info.                                         |
| `onChangeHandle`    | `(changeValue: MatCheckboxChange, typeofChange: string): void` | Handles checkbox change event.                                                           |
| `onCheckboxClick`   | `(event: MouseEvent): void`                                    | Emits click event when checkbox is clicked.                                              |
| `configureId`       | `(): void`                                                     | —                                                                                        |
| `commitValue`       | `(value?: boolean \| null): void`                              | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`    | `(event: FocusEvent): void`                                    | Touch the outer control only when focus leaves the whole composite control.              |
| `writeValue`        | `(value: boolean \| null): void`                               | Writes a new value from the form model to the view.                                      |
| `registerOnChange`  | `(fn: (value: boolean \| null) => void): void`                 | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched` | `(fn: () => void): void`                                       | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`  | `(isDisabled: boolean): void`                                  | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/checkbox/checkbox.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
