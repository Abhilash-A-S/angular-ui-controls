# PdfViewerComponent

An embedded PDF preview.

Selector `ui-pdf-viewer`.

## Usage

```ts
import { PdfViewerComponent } from 'angular-ui-controls';
```

Add `PdfViewerComponent` to the host component's imports. Replace the example path with a trusted PDF URL.

```html
<ui-pdf-viewer [pdfUrl]="pdfUrl" title="Sample PDF preview" />
```

Example fields in the host component.

```ts
pdfUrl = 'assets/sample.pdf';
```

## Inputs

| Input    | Type     | Required | Default          | Description                                                                                                            |
| -------- | -------- | -------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `title`  | `string` | No       | `'PDF document'` | Accessible title for the embedded document.                                                                            |
| `pdfUrl` | `string` | No       | No document      | Resource URL embedded in the viewer. The current implementation trusts this URL; callers must supply a trusted source. |

## Outputs

None.

## Public instance properties

These TypeScript properties include state exposed by the class. Use the Inputs and Outputs tables for Angular template bindings.

| Property  | Type              | Description                                                         |
| --------- | ----------------- | ------------------------------------------------------------------- |
| `urlSafe` | `SafeResourceUrl` | Safe resource URL processed by DomSanitizer for iframe consumption. |

## Public instance methods

The list includes Angular Forms plumbing and component event handlers as well as methods called directly by consumers.

None.

[Component source](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/ui-controls/src/lib/component/pdf-viewer/pdf-viewer.component.ts) · [Playground example](https://github.com/Abhilash-A-S/angular-ui-controls/blob/develop/projects/demo/src/app.component.html)
