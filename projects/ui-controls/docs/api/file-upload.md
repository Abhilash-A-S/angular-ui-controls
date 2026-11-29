# FileUploadComponent

Local file selection.

Selector `ui-file-upload`.

## Usage

```ts
import { FileUploadComponent } from 'angular-ui-controls';
```

Add `FileUploadComponent` to the host component's imports. Add `FormsModule` for this example.

```html
<ui-file-upload inputId="attachment" [(ngModel)]="uploadedFiles" />
```

Example fields in the host component.

```ts
uploadedFiles: FileList | null = null;
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input           | Type               | Required | Default         | Description                                                                                                                       |
| --------------- | ------------------ | -------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `inputId`       | `string`           | Yes      | —               | Identifier assigned to the inner control. Set `idPrefix` to add a prefix.                                                         |
| `placeholder`   | `string`           | No       | `'Select File'` | Hint text or translation key displayed while the control is empty.                                                                |
| `errorMessage`  | `string`           | No       | `''`            | Validation error message for empty/required fields.                                                                               |
| `required`      | `boolean`          | No       | `false`         | Marks the control as required. Configure any parent-form validators separately.                                                   |
| `accept`        | `string`           | No       | `''`            | File types allowed (e.g. '.csv, .xlsx', 'image/\*', '.pdf').                                                                      |
| `showClearIcon` | `boolean`          | No       | `true`          | Shows the clear button when a file is selected.                                                                                   |
| `fieldName`     | `string \| number` | No       | `undefined`     | Consumer-defined field identifier included in event metadata.                                                                     |
| `showDropZone`  | `boolean`          | No       | `false`         | Uses the existing drag/drop presentation with multiple file selection; false uses the single-file browse presentation.            |
| `multiple`      | `boolean \| null`  | No       | `null`          | Allow multiple files independently of the visual drop zone.                                                                       |
| `disabled`      | `boolean`          | No       | `false`         | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix`      | `string`           | No       | `''`            | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`         | `any`              | No       | `null`          | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output            | Payload  | When it fires                                                                                                                                      |
| ----------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fileSelected`    | `any`    | Emits after selected files pass the configured extension/MIME checks. Emits `{ files: FileList; fileName: string; fieldName: string \| number; }`. |
| `cleared`         | `void`   | Emits after the selected file is cleared.                                                                                                          |
| `validationError` | `string` | Emits the validation message when a selected file fails the configured format check.                                                               |
| `valueChange`     | `any`    | Emits the raw value once per committed user edit. Supports `[(value)]`.                                                                            |

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property                 | Type                         | Description                                                                                |
| ------------------------ | ---------------------------- | ------------------------------------------------------------------------------------------ |
| `fileName`               | `string`                     | —                                                                                          |
| `selectedFiles`          | `FileList \| null`           | —                                                                                          |
| `isInvalidFile`          | `boolean`                    | —                                                                                          |
| `fileFormatErrorMessage` | `string`                     | —                                                                                          |
| `acceptedFiles`          | `string`                     | —                                                                                          |
| `onChangeCallback`       | `(value: T \| null) => void` | Standard change and touch callbacks.                                                       |
| `onTouchedCallback`      | `() => void`                 | —                                                                                          |
| `effectiveId`            | `string`                     | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                  | Description                                                                              |
| ------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `writeValue`        | `(value: any): void`                       | —                                                                                        |
| `validateFile`      | `(file: File): boolean`                    | —                                                                                        |
| `onFileChange`      | `(event: Event): void`                     | —                                                                                        |
| `clearFile`         | `(event: MouseEvent): void`                | —                                                                                        |
| `configureId`       | `(): void`                                 | —                                                                                        |
| `commitValue`       | `(value?: any \| null): void`              | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`    | `(event: FocusEvent): void`                | Touch the outer control only when focus leaves the whole composite control.              |
| `registerOnChange`  | `(fn: (value: any \| null) => void): void` | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched` | `(fn: () => void): void`                   | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`  | `(isDisabled: boolean): void`              | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/file-upload/file-upload.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
