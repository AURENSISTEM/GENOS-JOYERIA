# GENOS — catálogo web

Vitrina digital adaptable para presentar la identidad y las piezas de GENOS. Conserva el logo principal y la estética neutral de piedra, grafito, oliva y latón. Es un catálogo: no incluye carrito, checkout ni pagos.

## Administrar el catálogo

La página carga las fichas desde `data/products.json`. El proyecto incluye `.pages.yml`, la configuración que Pages CMS usa para editar ese archivo. Desde el panel podrás agregar, modificar, reordenar y ocultar productos, elegir entre Anillos, Pulseras, Infantil o Parejas, editar materiales y medidas, y subir fotografías. Las fotos se guardan en `assets/products/` y sus rutas se muestran en el catálogo.

El panel genera un identificador interno para cada nueva ficha. Los conceptos iniciales están marcados como diseños conceptuales. Desactiva esa opción cuando la ficha represente una pieza real; sube su fotografía si quieres reemplazar la ilustración. «Visible en la página» permite ocultar una ficha sin borrarla.

## Conectar Pages CMS

1. Crea un repositorio privado en GitHub y sube esta carpeta completa, incluida `.pages.yml`, a la rama principal.
2. Publica el mismo repositorio en el servicio de alojamiento de tu preferencia. El sitio debe servir `data/products.json` y `assets/products/` en las mismas rutas.
3. Abre [Pages CMS](https://app.pagescms.org/), inicia sesión con GitHub y conecta el repositorio GENOS.
4. Invita a tu novia como colaboradora desde Pages CMS o dale acceso de escritura al repositorio de GitHub. En Pages CMS podrá editar el contenido sin trabajar directamente con archivos.
5. Abre `/admin/` en la página GENOS para regresar al panel Pages CMS.

Cada guardado en Pages CMS crea un cambio en GitHub. Si el alojamiento está conectado al repositorio, publica esos cambios automáticamente. Para la primera conexión hacen falta el repositorio y la cuenta de GitHub; no se guarda ninguna contraseña o clave en este sitio.

## Vista previa local

El catálogo lee `data/products.json` con `fetch`. Abre la web desde el alojamiento o desde un servidor web local; abrir `index.html` directamente como archivo puede bloquear la lectura por las restricciones del navegador.

## Interacciones existentes

- Carrusel de seis imágenes de inspiración con controles manuales y pausa.
- Filtros por Anillos, Pulseras, Infantil y Parejas, búsqueda y favoritos guardados en el navegador.
- Fichas ampliadas, menú móvil y guía de cuidado.
- Contacto fijo con selector de dos líneas de WhatsApp, correo e Instagram.
- Diseño adaptable, controles táctiles y etiquetas accesibles.
- Tarjeta para compartir en WhatsApp y redes, con logo, foto, título y descripción.

## Antes de publicarlo

- Sustituye las fotos e ilustraciones de referencia por fotografías reales de las piezas.
- Confirma materiales, medidas, descripciones y disponibilidad antes de presentar una pieza como real.
- Verifica los canales comerciales de contacto.
- La tarjeta social usa la URL pública de GitHub Pages configurada en `index.html`; tras subir los cambios, WhatsApp puede tardar en actualizar una vista previa que ya tenga en caché.

Los canales están al inicio de `script.js`. El logo es `assets/genos-logo-original.png`; los cuatro productos iniciales están en `data/products.json`.
