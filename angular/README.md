# @jojovms/angular-lens-zoom

Angular wrapper for `@jojovms/lens-zoom-core`.

## Installation

```bash
npm install @jojovms/angular-lens-zoom
```

## Usage

Import the `LensZoomDirective` (it's standalone) or add to your module.

```typescript
import { LensZoomDirective } from '@jojovms/angular-lens-zoom';

@Component({
  standalone: true,
  imports: [LensZoomDirective],
  template: `
    <img 
      src="product.jpg" 
      lensZoom 
      [zoom]="2.5" 
      [lensSize]="120"
      borderColor="#007bff"
    >
  `
})
export class ProductComponent {}
```

## Inputs

| Input | Type | Default | Description |
|---|---|---|---|
| `[zoom]` | `number` | `2` | Magnification level. |
| `[lensSize]` | `number` | `100` | Diameter of the lens. |
| `[lensColor]` | `string` | `rgba...` | Background tint. |
| `[borderColor]` | `string` | `'#000'` | Border color. |
