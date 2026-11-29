# SlideToggleComponent

On/off setting.

Selector `ui-slide-toggle`.

## Usage

```ts
import { SlideToggleComponent } from 'angular-ui-controls';
```

Add `SlideToggleComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-slide-toggle
  inputId="notifications"
  label="Enable notifications"
  [(ngModel)]="notificationsEnabled"
/>
```

Example fields in the host component.

```ts
notificationsEnabled = true;
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input                  | Type                              | Required | Default     | Description                                                                                                                       |
| ---------------------- | --------------------------------- | -------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `inputId`              | `string`                          | Yes      | —           | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                         |
| `required`             | `boolean`                         | No       | `false`     | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `disableRipple`        | `boolean`                         | No       | `false`     | Disable ripple animation effect.                                                                                                  |
| `color`                | `'primary' \| 'accent' \| 'warn'` | No       | `'primary'` | Theme color: 'primary' \| 'accent' \| 'warn'.                                                                                     |
| `labelPosition`        | `'before' \| 'after'`             | No       | `'after'`   | Label position: 'before' \| 'after'.                                                                                              |
| `label`                | `string`                          | No       | `''`        | Label text or translation key displayed for this control.                                                                         |
| `errorMessage`         | `string`                          | No       | `''`        | Optional error message when required validation fails.                                                                            |
| `fieldName`            | `string \| number`                | No       | `undefined` | Consumer-defined field identifier included in event metadata.                                                                     |
| `preventToggleOnClick` | `boolean`                         | No       | `false`     | Whether to prevent the slide toggle from changing its value on click.                                                             |
| `disabled`             | `boolean`                         | No       | `false`     | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`             | `string`                          | No       | `''`        | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`                | `boolean \| null`                 | No       | `null`      | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output         | Payload                | When it fires                                                           |
| -------------- | ---------------------- | ----------------------------------------------------------------------- |
| `stateChange`  | `SlideToggleFieldInfo` | Emits when a permitted toggle state change is processed.                |
| `toggleChange` | `SlideToggleFieldInfo` | Emits when a permitted toggle action is processed.                      |
| `clicked`      | `SlideToggleFieldInfo` | Emits when the existing click handler runs.                             |
| `valueChange`  | `boolean \| null`      | Emits the raw value once per committed user edit. Supports `[(value)]`. |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface SlideToggleFieldInfo {
  /** Currently selected slider value */
  modelValue: boolean;

  /** Field identifier used by parent component */
  textFieldName: string | number;

  /** Optional native input element reference */
  inputRef?: Element | null;
  changeEvent?: MouseEvent;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property            | Type                         | Description                                                                                |
| ------------------- | ---------------------------- | ------------------------------------------------------------------------------------------ |
| `isChecked`         | `boolean`                    | Internal two-way bound value for the toggle (true/false).                                  |
| `inputModelValue`   | `boolean`                    | **Deprecated.** Use isChecked for direct component access.                                 |
| `onChangeCallback`  | `(value: T \| null) => void` | Standard change and touch callbacks.                                                       |
| `onTouchedCallback` | `() => void`                 | —                                                                                          |
| `effectiveId`       | `string`                     | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method                | Signature                                      | Description                                                                              |
| --------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `onToggleValueChange` | `(event: MatSlideToggleChange): void`          | Handles the Material change event.                                                       |
| `onToggleChange`      | `(): void`                                     | Called when the toggle is toggled.                                                       |
| `handleOnClick`       | `(changeValue: MouseEvent): void`              | Called when the toggle is clicked.                                                       |
| `handleOverlayClick`  | `(event: MouseEvent): void`                    | Handles click on the overlay blocker when toggle clicks are prevented.                   |
| `configureId`         | `(): void`                                     | —                                                                                        |
| `commitValue`         | `(value?: boolean \| null): void`              | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`      | `(event: FocusEvent): void`                    | Touch the outer control only when focus leaves the whole composite control.              |
| `writeValue`          | `(value: boolean \| null): void`               | Writes a new value from the form model to the view.                                      |
| `registerOnChange`    | `(fn: (value: boolean \| null) => void): void` | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched`   | `(fn: () => void): void`                       | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`    | `(isDisabled: boolean): void`                  | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/slide-toggle/slide-toggle.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
