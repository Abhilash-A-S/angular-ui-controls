# ActionMenuComponent

A menu of actions.

Selector `ui-action-menu`.

## Usage

```ts
import { ActionMenuComponent } from 'angular-ui-controls';
```

Add `ActionMenuComponent` to the host component's imports. Add `MatMenuModule` for the trigger.

```html
<button type="button" [matMenuTriggerFor]="demoMenu.menuRef">Open actions</button>
<ui-action-menu
  #demoMenu
  menuTitle="Quick actions"
  [menuItems]="menuItems"
  (menuItemSelected)="lastAction = $event.label || ''"
/>
```

Example fields in the host component.

```ts
lastAction = '';
menuItems = [
  { label: 'Edit', action: 'edit' },
  { label: 'Duplicate', action: 'duplicate' },
  { label: 'Archive', action: 'archive', disabled: true },
];
```

## Inputs

| Input        | Type         | Required | Default     | Description                                                                          |
| ------------ | ------------ | -------- | ----------- | ------------------------------------------------------------------------------------ |
| `menuTitle`  | `string`     | No       | `undefined` | Optional heading displayed in the action menu.                                       |
| `menuItems`  | `MenuItem[]` | No       | `[]`        | Menu entries rendered by the action menu; disabled entries are not emitted on click. |
| `rowData`    | `unknown`    | No       | `undefined` | Consumer context attached to the emitted menu item as rowData.                       |
| `panelClass` | `string`     | No       | `''`        | Additional CSS class or classes applied to the existing overlay panel.               |

## Outputs

| Output             | Payload    | When it fires                                      |
| ------------------ | ---------- | -------------------------------------------------- |
| `menuItemSelected` | `MenuItem` | Emits the enabled menu item with rowData attached. |
| `closed`           | `void`     | Emits when the action menu closes.                 |

## Local option and event types

These declarations describe the payload and option shapes. Import availability depends on the package entry point.

```ts
export interface MenuItem {
  label?: string;
  value?: unknown;
  disabled?: boolean;
  svgIcon?: string;
  classname?: string;
  action?: unknown;
  rowData?: unknown;
  [key: string]: unknown;
}
```

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property  | Type      | Description |
| --------- | --------- | ----------- |
| `menuRef` | `MatMenu` | —           |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

| Method            | Signature                | Description |
| ----------------- | ------------------------ | ----------- |
| `onMenuItemClick` | `(item: MenuItem): void` | —           |
| `onMenuClosed`    | `(): void`               | —           |

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/action-menu/action-menu.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
