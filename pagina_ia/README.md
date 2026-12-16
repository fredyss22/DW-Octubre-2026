# AKTION — Tienda Web

Proyecto web estático de una tienda de artículos deportivos de marca deportiva Aktion. Incluye páginas completas con navegación, diseño responsive y funcionalidades interactivas con JavaScript.

## 📌 Descripción

**AKTION** es una tienda online de demostración que presenta un catálogo de zapatillas, ropa y accesorios deportivos. El proyecto se ha construido con **HTML, CSS y JavaScript puro**, sin frameworks, manteniendo una estructura clara y fácil de mantener.

## 🎯 Objetivos cumplidos

- ✅ Páginas completas con navegación entre ellas.
- ✅ Header y footer coherentes en todas las páginas.
- ✅ Estilos visuales consistentes (paleta monocroma, tipografía deportiva/técnica).
- ✅ Adaptación responsive básica (móvil, tablet y escritorio).
- ✅ Interacciones con JavaScript (carrito, filtros, galería, cuenta atrás, etc.).
- ✅ README explicando el proceso de trabajo con IA.

## 🗂️ Estructura del proyecto

```text
pagina_ia/
├── index.html          # Página de inicio (hero, novedades, colecciones, beneficios)
├── catalogo.html       # Catálogo con filtros, ordenación y búsqueda
├── detalle.html        # Detalle de producto (galería, tallas, cesta)
├── cesta.html          # Cesta de compra con resumen y cupón
├── oferta.html         # Ofertas con cuenta atrás y filtro por descuento
├── css/
│   └── main.css        # Estilos globales y responsive
├── js/
│   └── main.js         # Interacciones JavaScript
├── images/             # Logo e imágenes de productos/categorías
├── referencias/        # Código e imágenes de referencia del diseño
├── README.md           # Este archivo
├── HISTORIAL.md        # Historial del proyecto y prompts
├── AGENTES.md          # Definición de agentes de trabajo
├── AJUSTES.md          # Ajustes y mejoras aplicados
└── DOCUMENTACION.md    # Documentación técnica del proyecto
```

## 🧭 Páginas

| Página | Archivo | Descripción |
|---|---|---|
| Inicio | `index.html` | Hero principal, novedades, colecciones destacadas y beneficios. |
| Catálogo | `catalogo.html` | Listado de productos con filtros por categoría, talla, color y precio. |
| Producto | `detalle.html` | Ficha de producto con galería, selector de talla/color, cantidad y acordeones. |
| Cesta | `cesta.html` | Carrito con edición de cantidades, cupón, envío y resumen de pedido. |
| Ofertas | `oferta.html` | Productos rebajados con cuenta atrás y filtro por porcentaje de descuento. |

## ⚙️ Funcionalidades JavaScript

- **Menú responsive:** apertura/cierre del menú en móvil.
- **Carrito con `localStorage`:** los productos añadidos se conservan entre páginas.
- **Contador de cesta:** se actualiza en el header al añadir/eliminar productos.
- **Filtros de catálogo:** por categoría, talla, color, precio y texto (búsqueda).
- **Ordenación:** destacados, precio asc/desc y nombre.
- **Galería de producto:** cambio de imagen principal al pulsar miniaturas.
- **Selectores de producto:** color, talla y cantidad.
- **Acordeones:** información desplegable en la ficha de producto.
- **Cesta dinámica:** aumentar/disminuir cantidad, eliminar, recalcular totales.
- **Barra de envío gratis:** progreso según el importe (gratis desde 50 €).
- **Cupón de descuento:** códigos `PROMO20` (20%) y `AKTION10` (10 €).
- **Checkout simulado:** vacía la cesta y muestra confirmación.
- **Cuenta atrás:** temporizador en la página de ofertas.
- **Filtro de ofertas:** por porcentaje mínimo de descuento.
- **Newsletter:** validación básica de email y mensaje de confirmación.
- **Favoritos:** interacción visual (toggle) en tarjetas de producto.

## ▶️ Cómo ejecutar

1. Descarga o clona la carpeta del proyecto.
2. Abre `index.html` en tu navegador.
3. Navega por las páginas desde el menú superior.

> No requiere instalación ni servidor. Para una experiencia más fiel se recomienda abrirlo con una extensión tipo *Live Server* (opcional).

## 🤖 Proceso de trabajo con IA

Este proyecto se desarrolló siguiendo un flujo de trabajo asistido por IA:

1. **Análisis de referencias:** se revisaron los HTML de la carpeta `referencias/` (inicio, catálogo, detalle, cesta y oferta) y sus imágenes de diseño para identificar la estructura, secciones y componentes comunes.
2. **Definición del plan:** se planteó una estructura de 5 páginas HTML, un CSS global, un JS común y una carpeta de imágenes. Se decidió usar CSS propio (sin Tailwind) para mantener control del responsive y la coherencia visual.
3. **Diseño visual:** se definió la identidad de marca **AKTION** (nombre + logo SVG), paleta monocroma (negro/blanco/grises), tipografías (Space Grotesk, Inter, JetBrains Mono) y componentes reutilizables (cards, botones, badges, grids).
4. **Implementación por capas:**
   - Base: variables CSS, reset, header/footer, layout responsive.
   - Páginas: maquetación de cada vista con contenido real.
   - Interacción: JavaScript para carrito, filtros, galería, acordeones y countdown.
5. **Ajustes y limpieza:** se eliminaron anotaciones de wireframe de las referencias, se unificó la navegación, se mejoró la accesibilidad (labels, aria, focus visible) y se comprobó la coherencia responsive.
6. **Documentación:** se generaron README, historial, agentes, ajustes y documentación técnica.

### Decisiones tomadas con apoyo de IA
- Reutilizar un único `main.js` con comprobaciones por página.
- Persistir el carrito con `localStorage` para simular una experiencia real.
- Usar `data-*` en las tarjetas para filtrar/ordenar sin backend.
- Crear un logo SVG propio para evitar dependencia de activos externos.

### Limitaciones
- No hay backend: el checkout y el newsletter son simulaciones.
- Las imágenes son de recurso fotográfico libre (Unsplash) para fines de demostración.
- El catálogo funciona en cliente (sin base de datos).

## 👤 Autor

Proyecto realizado como ejercicio de clase con apoyo de IA (asistente de desarrollo frontend).

## 📄 Licencia

Uso educativo/demostrativo.

## PEC 06

## Qué ha sido más rápido con IA?

Todo es más rápido desde el diseño, ejecución, búsqueda de productos, todo

## Qué ha sido lo más dificil de controlar? 

Inicialmente no ha sido dificil ya que la IA tomó como refencia los diseños html y la imagen visual; pienso que por esta razón no hubo tanta diferencia entre el diseño y la creación final de la página

## Qué partes del código has tenido que corregir?

ninguna.

## Qué resultado visual es más fiel al diseño de la PEC 3?

Si lo comparamos con la página manual fue un poco menos exacta en el diseño. 

## Qué has aprendido al comparar ambos procesos.?

Que se puede crear cualquier cosa.


## Herramientas de IA utilizadas
 
 La herramienta utilizada fue Opencode, el modelo Big Pickle en plan - build y Visual Studio Code

## Promts 

El prompt que utilicé : 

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

## Cambios realizados 

el único cambio fue en la parte de presentación de las imagens ya que tenía un efecto a blanco y negro, se cambió para que las imagenes quedaran a color.

## Comparación con el Manual 

la página creada con IA está más completa, es visualmente se ve más estructurada. 


