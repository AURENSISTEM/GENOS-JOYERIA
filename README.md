# GENOS — catálogo web

Vitrina digital adaptable para presentar la identidad y las piezas de GENOS. Conserva el logo principal y la estética neutral de piedra, grafito, oliva y latón. Es un catálogo: no incluye carrito, checkout ni pagos.

## Administrar el catálogo

La página carga las fichas desde `data/products.json`. Desde Pages CMS puedes agregar, reordenar y ocultar productos, elegir su categoría, editar materiales y medidas, subir fotografías e ingresar un precio confirmado en COP. Las nuevas fichas quedan ocultas por defecto; activa «Visible en la página» cuando estén listas para publicar. Los precios son opcionales y solo aparecen cuando se han ingresado.

El panel genera un identificador interno para cada nueva ficha. Los conceptos iniciales están marcados como diseños conceptuales. Desactiva esa opción cuando la ficha represente una pieza real; sube su fotografía si quieres reemplazar la imagen de referencia.

## Administrar el Hero y las promociones

En Pages CMS abre «Hero y promociones». Desde «Imágenes del Hero» puedes reemplazar y reordenar las imágenes, editar sus textos y agregar una versión opcional para celular. Si no subes una imagen móvil, la fotografía de escritorio se recorta para ajustarse a la pantalla. En «Textos, contacto y guía de cuidado» puedes actualizar las secciones principales, los datos de contacto y las recomendaciones.

En «Ventana de promoción» puedes preparar un anuncio para una promoción, una colección o un evento, agregar una imagen y botón, y definir fechas y frecuencia. La ventana está desactivada inicialmente; actívala cuando el anuncio esté listo. Solo se muestra una ventana vigente y puede cerrarse fácilmente.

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

El logo principal es `assets/genos-logo-original.png`. Las fichas de producto están en `data/products.json`; los textos, imágenes del Hero y promoción están en `data/site.json`.
