# RichTextEditorComponent

Editing formatted HTML.

Selector `ui-rich-text-editor`.

## Usage

```ts
import { RichTextEditorComponent } from 'angular-ui-controls';
```

Add `RichTextEditorComponent` to the host component's imports. Add `FormsModule` for this example. Load the CKEditor stylesheet and supply the license configuration described in the README.

```html
<ui-rich-text-editor inputId="richEditor" [(ngModel)]="richContent" />
```

Example fields in the host component.

```ts
richContent = '<p>Write your notes here.</p>';
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input                | Type               | Required | Default | Description                                                                                                                       |
| -------------------- | ------------------ | -------- | ------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `licenseKey`         | `string`           | No       | `'GPL'` | CKEditor license configuration; GPL requires a GPL-compatible use case.                                                           |
| `inputId`            | `string`           | Yes      | —       | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                         |
| `hiddenToolbarItems` | `string[]`         | No       | `[]`    | Toolbar item identifiers removed from the editor configuration.                                                                   |
| `editorType`         | `string \| number` | No       | `''`    | Editor type identifier.                                                                                                           |
| `errorMessage`       | `string`           | No       | `''`    | Error message or translation key displayed when validation fails.                                                                 |
| `required`           | `boolean`          | No       | `false` | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `placeholder`        | `string`           | No       | `''`    | Hint text or translation key displayed while the control is empty.                                                                |
| `readonly`           | `boolean`          | No       | `false` | Requests the existing read-only behavior without disabling the parent form control.                                               |
| `disabled`           | `boolean`          | No       | `false` | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`           | `string`           | No       | `''`    | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`              | `string \| null`   | No       | `null`  | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output             | Payload          | When it fires                                                                                                  |
| ------------------ | ---------------- | -------------------------------------------------------------------------------------------------------------- |
| `editorLoadFailed` | `unknown`        | —                                                                                                              |
| `modelChange`      | `any`            | Emits a model-change event with field metadata. Emits `{ editorType: string \| number; modelValue: string; }`. |
| `blurred`          | `any`            | Emits when the control loses focus. Emits `{ editorType: string \| number; modelValue: string; }`.             |
| `valueChange`      | `string \| null` | Emits the raw value once per committed user edit. Supports `[(value)]`.                                        |

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property            | Type                         | Description                                                                                |
| ------------------- | ---------------------------- | ------------------------------------------------------------------------------------------ |
| `showEditor`        | `boolean`                    | Controls editor rendering (used for language reload).                                      |
| `decoupledEditor`   | `any`                        | CKEditor decoupled editor reference.                                                       |
| `editorLoadError`   | `boolean`                    | —                                                                                          |
| `editorConfig`      | `any`                        | CKEditor configuration object.                                                             |
| `modelValue`        | `string`                     | Internal model getter/setter backed by the shared control value.                           |
| `onChangeCallback`  | `(value: T \| null) => void` | Standard change and touch callbacks.                                                       |
| `onTouchedCallback` | `() => void`                 | —                                                                                          |
| `effectiveId`       | `string`                     | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                     | Description                                                                                          |
| ------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `reportError`       | `(error: unknown): void`                      | —                                                                                                    |
| `configureToolbar`  | `(): void`                                    | Filters CKEditor toolbar items Removes tools listed in hiddenToolbarItems input.                     |
| `onReady`           | `(editor: any): void`                         | CKEditor ready callback - Moves toolbar above editable area - Registers custom image upload adapter. |
| `onChangeHandler`   | `(): void`                                    | Handles editor content change Emits updated value to parent component.                               |
| `onBlurHandler`     | `(): void`                                    | Marks the form control touched and emits the blur event payload.                                     |
| `configureId`       | `(): void`                                    | —                                                                                                    |
| `commitValue`       | `(value?: string \| null): void`              | Commit a view edit after the inner control has updated its local model.                              |
| `handleFocusOut`    | `(event: FocusEvent): void`                   | Touch the outer control only when focus leaves the whole composite control.                          |
| `writeValue`        | `(value: string \| null): void`               | Writes a new value from the form model to the view.                                                  |
| `registerOnChange`  | `(fn: (value: string \| null) => void): void` | Registers a callback function that is called when the control's value changes in the UI.             |
| `registerOnTouched` | `(fn: () => void): void`                      | Registers a callback function that is called when the control is touched.                            |
| `setDisabledState`  | `(isDisabled: boolean): void`                 | Updates the disabled state from the form model.                                                      |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/rich-text-editor/rich-text-editor.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
