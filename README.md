# Lens Zoom (Detailō) 🔍

**Detailō** adds a magnifier lens effect to images in your web app. When users hover over an image, a zoomed‑in lens appears, allowing them to discover hidden details without leaving the page. Perfect for product previews, galleries, and any UI where clarity matters.

*Discover hidden details.*

## 📦 Packages

This repository houses the following packages:

| Package | Description |
| :--- | :--- |
| **[`@jojovms/lens-zoom-core`](./core)** | The core logic for the magnifier lens effect. |
| **[`@jojovms/react-lens-zoom`](./react)** | A React wrapper for easy integration. |
| **[`@jojovms/angular-lens-zoom`](./angular)** | An Angular wrapper for seamless usage. |

## 🚀 Installation

Choose the package that fits your technology stack:

### Core (Vanilla JS)
```bash
npm install @jojovms/lens-zoom-core
```

### React
```bash
npm install @jojovms/react-lens-zoom
```

### Angular
```bash
npm install @jojovms/angular-lens-zoom
```

## 🛠️ Usage

### Core (Vanilla JS)
```javascript
import { LensZoom } from '@jojovms/lens-zoom-core';

// Apply zoom to an image
const image = document.getElementById('my-image');
const zoom = new LensZoom(image, {
    zoomLevel: 2,
    lensSize: 150
});
```

### React
```jsx
import { LensZoom } from '@jojovms/react-lens-zoom';

function App() {
  return (
    <div>
      <LensZoom
        src="image.jpg"
        zoomLevel={2}
        alt="Product Preview"
      />
    </div>
  );
}
```

### Angular
Import the module in your `app.module.ts`:

```typescript
import { LensZoomModule } from '@jojovms/angular-lens-zoom';

@NgModule({
  imports: [
    LensZoomModule
  ],
  // ...
})
export class AppModule { }
```

Use the directive in your template:
```html
<img [lensZoom]="{ zoomLevel: 2 }" src="image.jpg" alt="Preview">
```

## 👨‍💻 Author

**Shijo Shaji**
- 🌐 Website: [shijoshaji.in](https://shijoshaji.in)
- 🐙 GitHub: [shijoshaji](https://github.com/shijoshaji)

## 📄 License

MIT
