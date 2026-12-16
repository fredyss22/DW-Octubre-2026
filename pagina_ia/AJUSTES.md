# Ajustes del proyecto

Ajustes y mejoras aplicados respecto a las referencias y a la plantilla base.

## Ajustes de estructura
- Se sustituyó el `index.html` genérico ("Ejercicios de clase") por una home real de tienda.
- Se crearon páginas completas para navegación: `catalogo.html`, `detalle.html`, `cesta.html`, `oferta.html`.
- Se mantuvieron las carpetas requeridas: `css/`, `js/`, `images/`.
- Se añadieron archivos Markdown de entrega (README, historial, agentes, ajustes, documentación).

## Ajustes de diseño
- Se eliminó el estilo de wireframe con anotaciones tipo `[ ... ]` y textos técnicos de blueprint.
- Se definió una identidad coherente: **AKTION**.
- Se creó un logo SVG propio (`images/logo.svg`).
- Se aplicó paleta monocroma (negro, blanco, grises) con estilo deportivo/técnico.
- Se unificaron tipografías: Space Grotesk (titulares), Inter (texto), JetBrains Mono (etiquetas/UI).
- Se normalizaron botones, tarjetas, badges, campos y espaciados.

## Ajustes de navegación
- Header común en todas las páginas con enlaces a Inicio, Catálogo, Ofertas, Producto y Cesta.
- Estado activo en el enlace de la página actual.
- Footer común con enlaces de tienda, ayuda y newsletter.
- Breadcrumbs en páginas internas.

## Ajustes responsive
- Header con menú hamburguesa en móvil.
- Grid de productos adaptable (4/3/2/1 columnas según ancho).
- Hero y banners con tipografía fluida (`clamp`).
- Filtros de catálogo en columna lateral en desktop y apilados en móvil.
- Layout de detalle en 2 columnas (desktop) y 1 columna (móvil).
- Cesta con resumen sticky en desktop y apilado en móvil.
- Footer adaptable a 4/2/1 columnas.

## Ajustes de JavaScript
- Carrito persistente con `localStorage`.
- Contador de cesta en header.
- Añadir al carrito desde tarjetas y desde detalle (con talla/color/cantidad).
- Filtros de catálogo por categoría, talla, color, precio y búsqueda.
- Ordenación de productos.
- Galería de imágenes en detalle.
- Acordeones en detalle.
- Cesta editable: cambiar cantidades, eliminar, recalcular totales.
- Barra de progreso de envío gratis.
- Cupón de descuento (`PROMO20`, `AKTION10`).
- Checkout simulado.
- Cuenta atrás en ofertas.
- Filtro por porcentaje de descuento en ofertas.
- Validación básica de newsletter.
- Toggle visual de favoritos.

## Ajustes de accesibilidad y calidad
- Uso de etiquetas semánticas (`header`, `main`, `section`, `nav`, `footer`, `article`).
- Atributos `alt` en imágenes.
- `aria-label`, `aria-expanded`, `aria-live` y `aria-current` donde aplica.
- Estilos `:focus-visible` para navegación por teclado.
- Textos y botones con contraste adecuado sobre fondo oscuro.

## Ajustes pendientes / posibles mejoras
- Conectar a un backend real para pedidos y usuarios.
- Añadir página de checkout completa.
- Guardar favoritos en `localStorage`.
- Añadir paginación real en catálogo.
- Incorporar más variantes de producto por ID.
- Optimizar imágenes en formatos modernos (WebP/AVIF) con fallback.

