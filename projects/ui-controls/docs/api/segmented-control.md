# SegmentedControlComponent

A compact row of choices.

Selector `ui-segmented-control`.

## Usage

```ts
import { SegmentedControlComponent } from 'angular-ui-controls';
```

Add `SegmentedControlComponent` to the host component's imports. Add `FormsModule` for this example. Import `SegmentOption` from `angular-ui-controls` for the example options.

```html
<ui-segmented-control [options]="segmentOptions" [(ngModel)]="segment" />
```

Example fields in the host component.

```ts
segment = 'daily';
segmentOptions: SegmentOption[] = [
    { label: 'Daily', value: 'daily' },
    { label: 'Weekly', value: 'weekly' },
    { label: 'Monthly', value: 'monthly' },
  ];
```

Use Angular Forms or `[(value)]` for binding. The tables include inherited bindings. The Required column refers to whether the template must supply the input.

## Inputs

| Input      | Type           | Required | Default | Description                                                                                                                       |
| ---------- | -------------- | -------- | ------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `options`  | `TabOption[]`  | No       | `[]`    | Options rendered by the control; use the label/value key inputs for object options.                                               |
| `size`     | `'md' \| 'lg'` | No       | `'md'`  | Segmented-control size: md or lg.                                                                                                 |
| `disabled` | `boolean`      | No       | `false` | Disables the control. Angular Forms can also update this state through setDisabledState. Uses Angular boolean attribute coercion. |
| `idPrefix` | `string`       | No       | `''`    | Optional namespace prepended to inner control IDs to distinguish repeated instances.                                              |
| `value`    | `any`          | No       | `null`  | Canonical value binding. Programmatic writes never emit user change events.                                                       |

## Outputs

| Output            | Payload    | When it fires                                                           |
| ----------------- | ---------- | ----------------------------------------------------------------------- |
| `selectionChange` | `any`      | Emits when the selection handler processes a selection.                 |
| `widthCalculated` | `number[]` | Emits measured segment widths in pixels, in option order.               |
| `valueChange`     | `any`      | Emits the raw value once per committed user edit. Supports `[(value)]`. |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface TabOption {
  label: string;
  value: any;
  disabled?: boolean;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property            | Type                         | Description                                                                                |
| ------------------- | ---------------------------- | ------------------------------------------------------------------------------------------ |
| `buttons`           | `QueryList<ElementRef>`      | —                                                                                          |
| `buttonWidths`      | `number[]`                   | —                                                                                          |
| `activeIndex`       | `number`                     | —                                                                                          |
| `activeOffset`      | `number`                     | —                                                                                          |
| `activeWidth`       | `number`                     | —                                                                                          |
| `onChangeCallback`  | `(value: T \| null) => void` | Standard change and touch callbacks.                                                       |
| `onTouchedCallback` | `() => void`                 | —                                                                                          |
| `effectiveId`       | `string`                     | Plain string property bound in template [id]="effectiveId" (zero function or CD overhead). |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method              | Signature                                  | Description                                                                              |
| ------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `calculateWidths`   | `(): void`                                 | —                                                                                        |
| `select`            | `(value: any): void`                       | —                                                                                        |
| `configureId`       | `(): void`                                 | —                                                                                        |
| `commitValue`       | `(value?: any \| null): void`              | Commit a view edit after the inner control has updated its local model.                  |
| `handleFocusOut`    | `(event: FocusEvent): void`                | Touch the outer control only when focus leaves the whole composite control.              |
| `writeValue`        | `(value: any \| null): void`               | Writes a new value from the form model to the view.                                      |
| `registerOnChange`  | `(fn: (value: any \| null) => void): void` | Registers a callback function that is called when the control's value changes in the UI. |
| `registerOnTouched` | `(fn: () => void): void`                   | Registers a callback function that is called when the control is touched.                |
| `setDisabledState`  | `(isDisabled: boolean): void`              | Updates the disabled state from the form model.                                          |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/segmented-control/segmented-control.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
