# Homie's Food Corner

Web de Homie's Food Corner, cafetería de especialidad y brunch en Elche (C. Vicente Antón Selva, 18).

Hecha por Makeweb. HTML, CSS y JavaScript sin dependencias de build; animaciones con GSAP (incluido en `js/vendor`).

## Editar contenido

En `js/main.js`, al principio del archivo:

- `CONFIG`: número de WhatsApp y horario.
- `ORDER_MENU`: productos y precios de «Pedir para recoger».
- `PRODUCTS`: prendas y precios de la tienda.
- `REVIEWS`: reseñas de Google.

La carta visible está en `index.html`, sección `#carta`.

## Publicar

Es una web estática: sirve la carpeta tal cual (GitHub Pages, Netlify, Vercel…). Cambia el dominio de ejemplo `homiesfoodcorner.es` en `index.html`, `robots.txt` y `sitemap.xml`.
