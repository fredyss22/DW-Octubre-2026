# Documentación técnica

## 1. Visión general
Proyecto web estático (HTML/CSS/JS) para una tienda deportiva: **AKTION**.

El sitio está compuesto por 5 páginas enlazadas, una hoja de estilos global y un único script JavaScript con inicialización por componentes.

## 2. Estructura

- `index.html`: home.
- `catalogo.html`: listado de productos.
- `detalle.html`: ficha de producto.
- `cesta.html`: carrito.
- `oferta.html`: promociones.
- `css/main.css`: estilos.
- `js/main.js`: lógica de interacción.
- `images/`: recursos gráficos.

## 3. HTML

### Header (común)
- Logo (`images/logo.svg`) enlazado a inicio.
- Botón hamburguesa (`#menu-toggle`) para móvil.
- Navegación principal (`#main-nav`).
- Buscador global (`#global-search`).
- Icono de cesta con contador (`#cart-count`).

### Footer (común)
- Marca y descripción.
- Enlaces de tienda y ayuda.
- Formulario newsletter (`#newsletter-form`).
- Mensaje de estado (`#newsletter-msg`).

### Páginas

#### `index.html`
- Hero con imagen y CTAs.
- Grid de novedades (product cards).
- Grid de colecciones destacadas.
- Bloque de beneficios.

#### `catalogo.html`
- Sidebar de filtros (`category`, tallas, colores, precio).
- Toolbar con contador y orden (`#sort-select`).
- Grid de productos (`#products-grid`) con `data-*`:
  - `data-id`, `data-name`, `data-price`, `data-category`, `data-sizes`, `data-colors`.
- Mensaje sin resultados (`#no-results`).

#### `detalle.html`
- Galería principal (`#main-product-image`) y miniaturas (`.thumb-btn`).
- Datos de producto (`#product-detail` con `data-*`).
- Opciones de color (`#color-options`) y talla (`#size-options`).
- Cantidad (`#qty-decrease`, `#qty-value`, `#qty-increase`).
- Botón añadir (`#add-to-cart-detail`).
- Acordeones (`.accordion-trigger` / `.accordion-content`).

#### `cesta.html`
- Contenedor de items (`#cart-items`) renderizado por JS.
- Barra envío gratis (`#shipping-message`, `#shipping-progress`).
- Resumen (`#summary-subtotal`, `#summary-shipping`, `#summary-tax`, `#summary-discount`, `#summary-total`).
- Cupón (`#promo-input`, `#apply-promo`, `#promo-msg`).
- Checkout simulado (`#checkout-btn`).

#### `oferta.html`
- Cuenta atrás (`#countdown-days/hours/mins/secs`).
- Filtros por descuento (`#offer-filters`, `.filter-pill`).
- Tarjetas con `data-discount`.
- Mensaje sin resultados (`#offers-no-results`).

## 4. CSS (`css/main.css`)

### Organización
1. Variables `:root` y reset.
2. Utilidades (container, section, botones, badges).
3. Header y navegación.
4. Hero y categorías.
5. Tarjetas de producto y grids.
6. Beneficios.
7. Catálogo y filtros.
8. Detalle (galería, opciones, acordeones).
9. Cesta y resumen.
10. Ofertas y countdown.
11. Footer.
12. Toast y responsive.

### Tokens principales
- Colores: `--black`, `--white`, `--gray-*`, `--danger`, `--success`.
- Contenedor: `--container: 1320px`.
- Tipografías:
  - Titulares: Space Grotesk
  - Texto: Inter
  - UI/etiquetas: JetBrains Mono

### Responsive
Breakpoints principales:
- `1200px`: ajustes de grids.
- `980px`: menú móvil, layouts a 1 columna.
- `680px`: tipografía/espaciado móvil, cards y formularios en columna.
- `420px`: ajustes finos de cesta y countdown.

## 5. JavaScript (`js/main.js`)

### Estado y utilidades
- `STORAGE_KEY = 'aktion_cart'`
- `PROMO_KEY = 'aktion_promo'`
- `getCart() / saveCart()`
- `formatPrice()` / `parsePrice()`
- `updateCartBadge()`
- `showToast()`

### Módulos
- `initMenu()`: menú hamburguesa.
- `initGlobalSearch()`: Enter en buscador -> `catalogo.html?q=...`
- `initAddToCartButtons()`: botones `.add-to-cart`.
- `initWishButtons()`: favoritos visuales.
- `initCatalog()`: filtros, orden y búsqueda.
- `initDetail()`: producto por URL, galería, opciones, cantidad, acordeones, add to cart.
- `initCartPage()`: render cesta, totales, promo y checkout.
- `initOffers()`: countdown y filtro por descuento.
- `initNewsletter()`: validación email.

### Modelo de carrito
```js
{
  key: "id__talla__color",
  id: "1",
  name: "Air Zoom Velocity",
  price: 149.99,
  image: "images/product-1.jpg",
  category: "Zapatillas Running",
  size: "42",
  color: "Rojo / Negro",
  qty: 1
}
```

### Códigos promo
- `PROMO20`: 20% de descuento.
- `AKTION10`: 10 € de descuento.

## 6. Datos de producto
Los productos del catálogo están en el HTML (`data-*`) para filtrado.
El detalle usa un mapa JS `PRODUCTS` para cargar información por `?product=`.

## 7. Ejecución
Abrir `index.html` en navegador. No requiere build ni dependencias.

## 8. Mantenimiento
- Para añadir un producto al catálogo: duplicar una `<article class="product-card">` y ajustar `data-*`, imagen, precio y enlace.
- Para que el detalle lo reconozca por URL: añadir su entrada en el objeto `PRODUCTS` de `js/main.js`.
- Para cambiar estilos globales: editar variables en `:root` dentro de `css/main.css`.

