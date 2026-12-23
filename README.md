# Modla, diseño de mobiliario

Página web con catálogo 3D y cotizador de muebles a medida. No necesita instalación, servidor ni base de datos.

## Publicar en GitHub Pages

1. Entra a https://github.com e inicia sesión, o crea una cuenta.
2. Pulsa **+** y luego **New repository**.
3. Escribe un nombre, por ejemplo `modla`, elige **Public** y pulsa **Create repository**.
4. En la página del repositorio pulsa **uploading an existing file**.
5. Descomprime el ZIP, abre la carpeta `modla-web` y arrastra **su contenido** (no la carpeta): `index.html`, `tarifas.js`, `README.md` y la carpeta `img`.
6. Espera a que carguen todos los archivos y pulsa **Commit changes**.
7. Ve a **Settings** y luego a **Pages**.
8. En **Source** elige **Deploy from a branch**. En **Branch** elige `main` y `/ (root)`. Pulsa **Save**.
9. Espera unos minutos y recarga. La dirección será `https://TU-USUARIO.github.io/modla/`.

## Cambiar los precios

Los valores incluidos son de ejemplo. Abre `tarifas.js` en GitHub, pulsa el lápiz, cambia los números y pulsa **Commit changes**. La página se actualiza en unos minutos.

## Cambiar otras cosas

| Qué | Dónde |
| --- | --- |
| Fotos | Reemplaza el archivo en `img/` con el mismo nombre |
| Número de WhatsApp del cotizador | `const WA=` en `index.html`, con 593 y sin el 0 inicial |
| Correo del cotizador | `MAIL=` en `index.html` |
| Datos de contacto | Sección `id="contacto"` en `index.html` |

El botón flotante y la sección de contacto tienen sus propios enlaces `wa.me`. Si cambias el número, cámbialo también ahí.

## Usar un dominio propio

Compra el dominio y escríbelo en **Settings > Pages > Custom domain**. GitHub muestra los registros DNS que debes crear donde lo compraste.

## Requisitos

La página carga la tipografía desde Google Fonts y el motor 3D (Three.js r128) desde cdnjs, por eso necesita internet.
