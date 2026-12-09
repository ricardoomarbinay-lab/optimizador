# IMPERIO RP FPS OPTIMIZER — Landing Vercel

Sitio estático de una sola página para presentar y descargar **IMPERIO RP FPS OPTIMIZER v1.2.0**.

## Deploy en Vercel

### Opción 1 — CLI

```powershell
cd ImperioRP-FPS-Web
npx vercel --prod
```

Vercel detecta el sitio estático. No hay build step.

### Opción 2 — Dashboard

1. Arrastrá la carpeta `ImperioRP-FPS-Web` al dashboard de Vercel.
2. Framework preset: **Other**.
3. Build command: vacío.
4. Output directory: `.` o dejar vacío.
5. Deploy.

## Qué incluye

- `index.html`, `styles.css`, `app.js`.
- Hero con mockup animado de la app.
- Secciones: rendimiento, liberar espacio, guía, pasos, transparencia, descarga y FAQ.
- Descargas reales en `downloads/`:
  - `ImperioRP_FPS_Optimizer.exe`
  - `ImperioRP-FPS-Optimizer_v1.2.0.zip`
- `vercel.json` con `cleanUrls` y descargas como adjunto.
- `favicon.svg` de corona.
- Animaciones con `prefers-reduced-motion` respetado.
- Responsive para mobile, tablet y desktop.

## Actualizar la versión

1. Reemplazá el EXE y el ZIP en `downloads/` por la nueva build.
2. Actualizá el número de versión y el SHA-256 en `index.html`.
3. Si cambia el nombre del ZIP, ajustá los links del header, hero y sección de descarga.
4. Redesplegá con `npx vercel --prod`.

## Notas

- El sitio no usa backend ni base de datos.
- Las descargas se sirven como archivos estáticos.
- Google Fonts (Inter y Space Grotesk) se cargan desde CDN con fallback a system fonts.
- El SHA visible en la landing corresponde al EXE v1.2.0: `2E594DC1E42AADE9036478FA8920FDFC48F5B7E27D9A2E8649D001040B4AE883`.

## Desarrollo local

```powershell
cd ImperioRP-FPS-Web
python -m http.server 8080
```

Abrí `http://localhost:8080`.
