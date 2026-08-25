# El Peruanazo — Tienda de ropa y zapatillas

App web (PWA) lista para convertirse en aplicación Android y subirse a Play Store.

## 1. Instalar y probar localmente

```bash
npm install
npm run dev
```

Abre `http://localhost:5173` para ver la tienda funcionando.

## 2. Publicar la app web (para tener una URL pública)

Sube este proyecto a GitHub y conéctalo a **Vercel** (vercel.com) o **Netlify** (netlify.com) — ambos son gratis:

```bash
npm run build
```

Esto genera la carpeta `dist/`. Al conectar el repo, Vercel/Netlify detectan Vite automáticamente y publican tu app con una URL como `https://el-peruanazo.vercel.app`.

## 3. Convertir la app web en Android (.AAB) con PWABuilder

1. Entra a **https://www.pwabuilder.com**
2. Pega la URL pública de tu app (paso 2)
3. Click en "Start" → PWABuilder analiza tu manifest.webmanifest y service worker (ya incluidos en este proyecto)
4. Ve a la pestaña **Android** → "Generate Package"
5. Descarga el paquete `.aab` (Android App Bundle)
6. PWABuilder te da la opción de generar y descargar tu **keystore** (clave de firma) automáticamente — guárdala en un lugar seguro, la necesitarás para futuras actualizaciones

## 4. Subir a Google Play Console

1. Crea tu cuenta en **https://play.google.com/console** (pago único de $25 USD)
2. Crea una app nueva → "El Peruanazo"
3. Sube el `.aab` generado en el paso 3
4. Completa la ficha de la tienda:
   - Ícono (usa `public/icons/icon-512.png` como base, o diseña uno definitivo)
   - Capturas de pantalla (toma capturas de tu app corriendo en el navegador móvil o en un emulador)
   - Descripción corta y larga
   - Categoría: Compras
   - Política de privacidad (obligatoria — puedes generar una gratis en sitios como termly.io)
5. Envía a revisión (Google suele tardar de 1 a 7 días)

## Notas

- Los íconos en `public/icons/` son temporales — reemplázalos con tu logo real antes de publicar.
- Las fotos de productos usan picsum.photos (imágenes genéricas) — reemplázalas con fotos reales de tu inventario en `src/App.jsx` (arreglo `PRODUCTS`).
- El checkout actual es una simulación (no procesa pagos reales). Para pagos reales necesitas integrar una pasarela como **Culqi**, **Niubiz**, o **Mercado Pago** (todas soportan Perú).
- Si más adelante quieres una app 100% nativa (mejor rendimiento, acceso a más funciones del teléfono), la ruta es reescribir esto en **React Native** — puedo ayudarte con ese código cuando lo necesites.
