# 🚀 Reglas de Performance y SEO

## 🎯 Core Web Vitals

Objetivo: **>90 en Lighthouse**

- **LCP** (Largest Contentful Paint) < 2.5s
- **FID** (First Input Delay) < 100ms
- **CLS** (Cumulative Layout Shift) < 0.1

---

## ⚡ Performance Frontend

### 1. Code Splitting

```typescript
// Lazy loading de rutas
import { lazy, Suspense } from 'react';

const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const TrabajosPage = lazy(() => import('./pages/Trabajos/TrabajosPage'));

<Suspense fallback={<LoadingScreen />}>
  <Routes>
    <Route path="/dashboard" element={<DashboardPage />} />
    <Route path="/trabajos" element={<TrabajosPage />} />
  </Routes>
</Suspense>
```

### 2. Memoización

```typescript
import { memo, useMemo, useCallback } from 'react';

// Componente memoizado
const ExpensiveComponent = memo(({ data }) => {
  return <div>{/* renderizado pesado */}</div>;
});

// Cálculos pesados
const expensiveValue = useMemo(() => {
  return heavyCalculation(data);
}, [data]);

// Callbacks estables
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);
```

### 3. Virtualización

```typescript
// Para listas grandes (>100 items)
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={items.length}
  itemSize={50}
  width="100%"
>
  {({ index, style }) => (
    <div style={style}>{items[index]}</div>
  )}
</FixedSizeList>
```

---

## 🖼️ Optimización de Imágenes

### Formatos Modernos

```html
<picture>
  <source srcset="image.avif" type="image/avif">
  <source srcset="image.webp" type="image/webp">
  <img src="image.jpg" alt="Descripción" loading="lazy">
</picture>
```

### Lazy Loading

```typescript
<img 
  src="image.jpg" 
  alt="Descripción"
  loading="lazy"
  width="800"
  height="600"
/>
```

---

## 📦 Bundle Optimization

### Vite Configuration

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          mui: ['@mui/material', '@mui/icons-material'],
          query: ['@tanstack/react-query'],
        }
      }
    },
    chunkSizeWarningLimit: 1000,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Eliminar console.logs en prod
      }
    }
  }
});
```

---

## 🔍 SEO

### Meta Tags Esenciales

```html
<!-- index.html -->
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Dashboard PWA para gestión de trabajos" />
  <meta name="keywords" content="dashboard, trabajos, gestión, PWA" />
  
  <!-- Open Graph -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content="PWA Dashboard" />
  <meta property="og:description" content="Gestión de trabajos y clientes" />
  <meta property="og:image" content="/og-image.jpg" />
  
  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="PWA Dashboard" />
  
  <title>PWA Dashboard - Gestión de Trabajos</title>
</head>
```

### Estructura HTML5 Semántica

```html
<body>
  <header>
    <nav><!-- Navegación --></nav>
  </header>
  
  <main>
    <section>
      <h1>Título Principal</h1>
      <article><!-- Contenido --></article>
    </section>
  </main>
  
  <footer><!-- Footer --></footer>
</body>
```

### Jerarquía de Headings

```html
<!-- ✅ Correcto -->
<h1>Título de Página</h1>
  <h2>Sección 1</h2>
    <h3>Subsección 1.1</h3>
  <h2>Sección 2</h2>

<!-- ❌ Incorrecto -->
<h1>Título</h1>
  <h3>Saltó h2</h3> <!-- Mal -->
```

---

## 📱 PWA Performance

### Service Worker Caching

```javascript
// sw.js
const CACHE_NAME = 'pwa-dashboard-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/static/css/main.css',
  '/static/js/main.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

// Estrategia: Network first, fallback to cache
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request)
      .catch(() => caches.match(event.request))
  );
});
```

---

## 📊 Monitoring

### Performance API

```typescript
// Medir performance
const start = performance.now();
await heavyOperation();
const duration = performance.now() - start;
console.log(`Operación tomó ${duration}ms`);

// Web Vitals
import { getCLS, getFID, getLCP } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getLCP(console.log);
```

---

## ✅ Checklist de Performance

### Frontend
- [ ] ✅ Code splitting implementado
- [ ] ✅ Lazy loading de rutas
- [ ] ✅ Imágenes optimizadas (WebP/AVIF)
- [ ] ✅ Bundle size < 500kb
- [ ] ✅ Memoización en componentes pesados
- [ ] ✅ Virtualización en listas grandes
- [ ] ✅ Service Worker configurado

### Backend
- [ ] ✅ Índices en queries frecuentes
- [ ] ✅ Paginación en endpoints
- [ ] ✅ Compresión gzip
- [ ] ✅ Cache de queries (Redis opcional)
- [ ] ✅ Rate limiting

### SEO
- [ ] ✅ Meta tags completos
- [ ] ✅ Headings jerárquicos
- [ ] ✅ Alt text en imágenes
- [ ] ✅ URLs descriptivas
- [ ] ✅ Sitemap.xml
- [ ] ✅ robots.txt

---

## 📚 Recursos

- [Web.dev Performance](https://web.dev/performance/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

---

**Última actualización:** 2025-10-03

