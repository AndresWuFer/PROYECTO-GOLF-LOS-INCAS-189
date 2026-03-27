# Golf Los Incas Landing (React + Vite)

Landing page premium orientada a conversion para el proyecto **Conjunto Residencial Multifamiliar Golf Los Incas**.

## Requisitos

- Node.js 18+ (incluye npm)

## Ejecutar en local

```bash
npm install
npm run dev
```

## Build de produccion

```bash
npm run build
npm run preview
```

## Donde editar contenido

- Configuracion central: `src/config/projectData.js`
- Campos prioritarios de contacto:
  - `contactName`
  - `contactPhone`
  - `contactEmail`
  - `whatsappNumber`
  - `whatsappMessage`
  - `projectAddress`

## Imagenes y media

- Carpeta usada por la landing: `public/media`
- Puedes reemplazar las imagenes manteniendo el mismo nombre de archivo, o actualizando rutas en `projectData.js`.

## SEO basico

- `title` y `meta description` en `index.html`
- Refuerzo dinamico en `src/App.jsx` usando los valores de `projectData.seo`
