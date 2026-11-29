# SelectionListComponent

A list of selectable items.

Selector `ui-selection-list`.

## Usage

```ts
import { SelectionListComponent } from 'angular-ui-controls';
```

Add `SelectionListComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-selection-list
  inputId="features"
  label="Features"
  [(ngModel)]="selectedFeatures"
  [options]="featureOptions"
  labelKey="name"
  valueKey="id"
  [multiple]="true"
/>
```

Example fields in the host component.

```ts
selectedFeatures: string[] = ['dark-mode'];
featureOptions = [
    { id: 'dark-mode', name: 'Dark mode' },
    { id: 'email-digest', name: 'Email digest' },
    { id: 'audit-log', name: 'Audit log' },
  ];
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input          | Type               | Required | Default     | Description                                                                                                                       |
| -------------- | ------------------ | -------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `inputId`      | `string`           | Yes      | —           | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                         |
| `tooltip`      | `string`           | No       | `''`        | Tooltip text displayed on hover.                                                                                                  |
| `label`        | `string`           | No       | `''`        | Label text or translation key displayed for this control.                                                                         |
| `errorMessage` | `string`           | No       | `''`        | Error message displayed for validation.                                                                                           |
| `required`     | `boolean`          | No       | `false`     | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `multiple`     | `boolean`          | No       | `true`      | Enables the existing multiple-selection mode.                                                                                     |
| `options`      | `any[]`            | No       | `[]`        | Options rendered by the control; use the label/value key inputs for object options.                                               |
| `labelKey`     | `string`           | No       | `''`        | Property name read from an option object to obtain its visible label.                                                             |
| `valueKey`     | `string`           | No       | `''`        | Property name used to identify or extract an option value.                                                                        |
| `fieldName`    | `string \| number` | No       | `undefined` | Consumer-defined field identifier included in event metadata.                                                                     |
| `disabled`     | `boolean`          | No       | `false`     | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`     | `string`           | No       | `''`        | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`        | `any`              | No       | `null`      | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output            | Payload                             | When it fires                                                           |
| ----------------- | ----------------------------------- | ----------------------------------------------------------------------- |
| `selectionChange` | `SelectionListSelectionChangeEvent` | Emits when the selection handler processes a selection.                 |
| `modelChange`     | `SelectionListModelChangeEvent`     | Emits a model-change event with field metadata.                         |
| `valueChange`     | `any`                               | Emits the raw value once per committed user edit. Supports `[(value)]`. |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface SelectionListSelectionChangeEvent extends SelectionListFieldInfo {
  selectionChangeEvent: MatSelectionListChange;
}

export interface SelectionListFieldInfo {
  /** Native input element reference (if inputId is provided) */
  inputRef?: Element | null;

  /** Current selected value(s) bound to the model */
  modelValue: any;

  /** Field name identifier provided by parent */
  textFieldName: string | number;
}

export interface SelectionListModelChangeEvent extends SelectionListFieldInfo {
  modelChangeEvent: any;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property            | Type                                | Description                                                                                |
| ------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------ |
| `modelValue`        | `any`                               | Internal model getter/setter backed by the shared control value.                           |
| `inputModelValue`   | `any`                               | **Deprecated.** Use value for direct component access.                                     |
| `trackByFn`         | `(index: number, item: any) => any` | Track by function for performance optimization.                                            |
| `onChangeCallback`  | `(value: T \| null) => void`        | Standard change and touch callbacks.                                                       |
| `onTouchedCallback` | `() => void`                        | —                                                                                          |
| `effectiveId`       | `string`                            | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                     | Description                                                                              |
| ------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `modelValueChange`  | `(val: any): void`                            | Emits updated model value when ngModel changes.                                          |
| `selectionChanged`  | `(changeValue: MatSelectionListChange): void` | Handles selection change event.                                                          |
| `configureId`       | `(): void`                                    | —                                                                                        |
| `commitValue`       | `(value?: any \| null): void`                 | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`    | `(event: FocusEvent): void`                   | Touch the outer control only when focus leaves the whole composite control.              |
| `writeValue`        | `(value: any \| null): void`                  | Writes a new value from the form model to the view.                                      |
| `registerOnChange`  | `(fn: (value: any \| null) => void): void`    | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched` | `(fn: () => void): void`                      | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`  | `(isDisabled: boolean): void`                 | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/selection-list/selection-list.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
