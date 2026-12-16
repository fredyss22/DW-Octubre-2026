# Historial del proyecto

Registro cronológico del desarrollo de la web **AKTION**.

## 1. Inicio y análisis
- **Petición:** crear una web de venta de artículos deportivos basada en las referencias de la carpeta `referencias/`.
- **Revisión de estructura:** se comprobó la estructura base del proyecto (`index.html`, `css/main.css`, `js/main.js`, `images/`, `referencias/`).
- **Análisis de referencias:** se leyeron los 5 HTML de referencia:
  - `inicio.html` (home)
  - `catalogo.html` (listado y filtros)
  - `detalle.html` (ficha de producto)
  - `cesta.html` (carrito y resumen)
  - `oferta.html` (ofertas y countdown)
- **Análisis de diseño:** se revisaron las imágenes de diseño asociadas a cada página para extraer la jerarquía visual, bloques y estilo.
- **Hallazgo:** los HTML base eran plantillas genéricas ("Ejercicios de clase") y las referencias usaban Tailwind + anotaciones de wireframe.

## 2. Planificación
- Definición de páginas necesarias para navegación real: Inicio, Catálogo, Detalle, Cesta y Ofertas.
- Definición de identidad visual: nombre **AKTION**, logo SVG, paleta monocroma, tipografía Space Grotesk/Inter/JetBrains Mono.
- Decisión técnica: usar `css/main.css` propio para controlar el responsive y no depender de Tailwind.
- Decisión funcional: un solo `js/main.js` con lógica por página y carrito persistente con `localStorage`.
- Definición de entregables de documentación: README, HISTORIAL, AGENTES, AJUSTES y DOCUMENTACION.

## 3. Preparación de recursos
- Creación del logo SVG en `images/logo.svg`.
- Descarga de imágenes de producto y categorías (Unsplash, uso demostrativo) en la carpeta `images/`.
- Organización de nombres de archivos de imagen para su reutilización en varias páginas.

## 4. Maquetación base
- Reescritura de `index.html` con estructura semántica.
- Creación de `catalogo.html`, `detalle.html`, `cesta.html` y `oferta.html`.
- Implementación de header común con navegación y contador de cesta.
- Implementación de footer común con enlaces y newsletter.
- Creación del sistema de estilos en `css/main.css`:
  - variables de color y tipografía
  - layout y contenedores
  - componentes (botones, cards, badges, formularios)
  - secciones específicas (hero, catálogo, detalle, cesta, ofertas)
  - responsive con media queries

## 5. Interacciones JavaScript
- Menú móvil (abrir/cerrar).
- Búsqueda global desde el header hacia catálogo.
- Carrito:
  - añadir producto
  - guardar en `localStorage`
  - contador en header
  - renderizado en cesta
  - cambio de cantidad y eliminación
  - cálculo de subtotal, envío, IVA, descuento y total
- Cupón promocional (`PROMO20`, `AKTION10`).
- Checkout simulado.
- Catálogo:
  - filtros por categoría, talla, color y precio
  - ordenación
  - búsqueda por texto/query param
- Detalle:
  - cambio de imagen en galería
  - selección de color y talla
  - selector de cantidad
  - acordeones
  - carga de producto por parámetro `?product=`
- Ofertas:
  - cuenta atrás
  - filtro por porcentaje de descuento
- Newsletter: validación básica y mensaje de confirmación.
- Favoritos: toggle visual.

## 6. Ajustes finales
- Unificación de enlaces y navegación activa.
- Revisión responsive (móvil/tablet/escritorio).
- Revisión de accesibilidad básica (aria-labels, aria-live, focus visible).
- Eliminación de textos de wireframe de las referencias.
- Redacción de documentación del proyecto.

## 7. Resultado
Web estática funcional con 5 páginas navegables, estilos coherentes, responsive básico e interacciones JS, lista para abrir desde `index.html`.

