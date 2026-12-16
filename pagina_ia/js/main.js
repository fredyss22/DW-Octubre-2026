/**
 * AKTION - main.js
 * Interacciones: menú móvil, carrito (localStorage), filtros de catálogo,
 * galería/detalle, cesta, cupón, countdown de ofertas y newsletter.
 */

(() => {
  'use strict';

  // --------------------------------------------------
  // UTILIDADES
  // --------------------------------------------------
  const STORAGE_KEY = 'aktion_cart';
  const PROMO_KEY = 'aktion_promo';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const formatPrice = (num) => {
    return Number(num).toLocaleString('es-ES', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + ' €';
  };

  const parsePrice = (val) => {
    const n = parseFloat(val);
    return Number.isFinite(n) ? n : 0;
  };

  const getCart = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const cart = raw ? JSON.parse(raw) : [];
      return Array.isArray(cart) ? cart : [];
    } catch {
      return [];
    }
  };

  const saveCart = (cart) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  };

  const cartCount = (cart = getCart()) => cart.reduce((sum, item) => sum + (item.qty || 0), 0);

  const cartSubtotal = (cart = getCart()) => cart.reduce((sum, item) => sum + (parsePrice(item.price) * (item.qty || 0)), 0);

  const updateCartBadge = () => {
    const count = cartCount();
    $$('#cart-count').forEach((el) => {
      el.textContent = String(count);
      el.style.display = count > 0 ? '' : 'none';
    });
  };

  // Toast
  let toastTimer = null;
  const showToast = (message) => {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  };

  // --------------------------------------------------
  // MENÚ MÓVIL
  // --------------------------------------------------
  const initMenu = () => {
    const toggle = $('#menu-toggle');
    const nav = $('#main-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      const icon = toggle.querySelector('.material-symbols-outlined');
      if (icon) icon.textContent = isOpen ? 'close' : 'menu';
    });

    // Cerrar al hacer click en un enlace (móvil)
    $$('.nav-link', nav).forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 980) {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          const icon = toggle.querySelector('.material-symbols-outlined');
          if (icon) icon.textContent = 'menu';
        }
      });
    });

    // Cerrar al redimensionar a desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        const icon = toggle.querySelector('.material-symbols-outlined');
        if (icon) icon.textContent = 'menu';
      }
    });
  };

  // --------------------------------------------------
  // BÚSQUEDA GLOBAL (header)
  // --------------------------------------------------
  const initGlobalSearch = () => {
    const input = $('#global-search');
    if (!input) return;
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const q = input.value.trim();
        const url = q ? `catalogo.html?q=${encodeURIComponent(q)}` : 'catalogo.html';
        window.location.href = url;
      }
    });
  };

  // --------------------------------------------------
  // CARRITO: AÑADIR
  // --------------------------------------------------
  const addToCart = (product) => {
    const cart = getCart();
    const size = product.size || 'Única';
    const color = product.color || 'Único';
    const key = `${product.id}__${size}__${color}`;
    const existing = cart.find((item) => item.key === key);

    if (existing) {
      existing.qty += product.qty || 1;
    } else {
      cart.push({
        key,
        id: String(product.id),
        name: product.name,
        price: parsePrice(product.price),
        image: product.image,
        category: product.category || 'Producto',
        size,
        color,
        qty: product.qty || 1
      });
    }

    saveCart(cart);
    updateCartBadge();
    showToast(`"${product.name}" se ha añadido a la cesta.`);
  };

  const initAddToCartButtons = () => {
    $$('.add-to-cart').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToCart({
          id: btn.dataset.id,
          name: btn.dataset.name,
          price: btn.dataset.price,
          image: btn.dataset.image,
          category: btn.dataset.category,
          size: btn.dataset.size || 'Única',
          color: btn.dataset.color || 'Único',
          qty: 1
        });

        btn.classList.add('added');
        const original = btn.textContent;
        btn.textContent = 'Añadido ✓';
        setTimeout(() => {
          btn.classList.remove('added');
          btn.textContent = original;
        }, 1200);
      });
    });
  };

  // --------------------------------------------------
  // FAVORITOS (interacción visual)
  // --------------------------------------------------
  const initWishButtons = () => {
    $$('.wish-btn, .wish-btn-static').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const pressed = btn.getAttribute('aria-pressed') === 'true';
        btn.setAttribute('aria-pressed', String(!pressed));
        btn.classList.toggle('active', !pressed);
        const icon = btn.querySelector('.material-symbols-outlined');
        if (icon) {
          icon.style.fontVariationSettings = !pressed ? "'FILL' 1" : "'FILL' 0";
        }
        showToast(!pressed ? 'Producto guardado en favoritos.' : 'Producto eliminado de favoritos.');
      });
    });
  };

  // --------------------------------------------------
  // CATÁLOGO: FILTROS, ORDEN Y BÚSQUEDA
  // --------------------------------------------------
  const initCatalog = () => {
    const grid = $('#products-grid');
    if (!grid) return;

    const cards = $$('.product-card', grid);
    const resultsCount = $('#results-count');
    const catalogCount = $('#catalog-count');
    const noResults = $('#no-results');
    const sortSelect = $('#sort-select');
    const priceMin = $('#price-min');
    const priceMax = $('#price-max');
    const applyBtn = $('#apply-filters');
    const resetBtn = $('#reset-filters');
    const clearBtn = $('#clear-filters');

    let selectedSize = '';
    let selectedColor = '';
    let searchQuery = '';

    // Leer query params
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get('q');
    const catParam = params.get('category');

    if (qParam) {
      searchQuery = qParam.toLowerCase().trim();
      const globalSearch = $('#global-search');
      if (globalSearch) globalSearch.value = qParam;
    }

    if (catParam) {
      const radio = $(`input[name="category"][value="${catParam}"]`);
      if (radio) radio.checked = true;
    }

    const getSelectedCategory = () => {
      const checked = $('input[name="category"]:checked');
      return checked ? checked.value : 'all';
    };

    const applyFilters = () => {
      const category = getSelectedCategory();
      const min = priceMin ? parseFloat(priceMin.value) || 0 : 0;
      const max = priceMax ? parseFloat(priceMax.value) || Infinity : Infinity;

      let visibleCards = [];

      cards.forEach((card) => {
        const cardCategory = (card.dataset.category || '').toLowerCase();
        const cardPrice = parsePrice(card.dataset.price);
        const cardName = (card.dataset.name || '').toLowerCase();
        const cardSizes = (card.dataset.sizes || '').toLowerCase().split(',');
        const cardColors = (card.dataset.colors || '').toLowerCase().split(',');

        const matchCategory = category === 'all' || cardCategory === category;
        const matchPrice = cardPrice >= min && cardPrice <= max;
        const matchSearch = !searchQuery || cardName.includes(searchQuery) || cardCategory.includes(searchQuery);
        const matchSize = !selectedSize || cardSizes.includes(selectedSize.toLowerCase());
        const matchColor = !selectedColor || cardColors.includes(selectedColor.toLowerCase());

        const visible = matchCategory && matchPrice && matchSearch && matchSize && matchColor;
        card.style.display = visible ? '' : 'none';
        if (visible) visibleCards.push(card);
      });

      // Ordenar
      const sortValue = sortSelect ? sortSelect.value : 'featured';
      visibleCards.sort((a, b) => {
        const priceA = parsePrice(a.dataset.price);
        const priceB = parsePrice(b.dataset.price);
        const nameA = (a.dataset.name || '').toLowerCase();
        const nameB = (b.dataset.name || '').toLowerCase();
        if (sortValue === 'price-asc') return priceA - priceB;
        if (sortValue === 'price-desc') return priceB - priceA;
        if (sortValue === 'name') return nameA.localeCompare(nameB, 'es');
        return 0; // destacados = orden original
      });

      visibleCards.forEach((card) => grid.appendChild(card));

      const count = visibleCards.length;
      if (resultsCount) resultsCount.textContent = String(count);
      if (catalogCount) catalogCount.textContent = String(count);
      if (noResults) noResults.classList.toggle('show', count === 0);
    };

    // Eventos filtros
    if (applyBtn) applyBtn.addEventListener('click', applyFilters);
    if (sortSelect) sortSelect.addEventListener('change', applyFilters);

    $$('input[name="category"]').forEach((r) => r.addEventListener('change', applyFilters));

    // Tallas
    $$('#size-filters .size-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const val = chip.dataset.size || '';
        if (selectedSize === val) {
          selectedSize = '';
          chip.classList.remove('active');
        } else {
          $$('#size-filters .size-chip').forEach((c) => c.classList.remove('active'));
          chip.classList.add('active');
          selectedSize = val;
        }
        applyFilters();
      });
    });

    // Colores
    $$('#color-filters .color-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        const val = dot.dataset.color || '';
        if (selectedColor === val) {
          selectedColor = '';
          dot.classList.remove('active');
        } else {
          $$('#color-filters .color-dot').forEach((d) => d.classList.remove('active'));
          dot.classList.add('active');
          selectedColor = val;
        }
        applyFilters();
      });
    });

    const resetAll = () => {
      selectedSize = '';
      selectedColor = '';
      searchQuery = '';
      $$('#size-filters .size-chip').forEach((c) => c.classList.remove('active'));
      $$('#color-filters .color-dot').forEach((d) => d.classList.remove('active'));
      const allRadio = $('input[name="category"][value="all"]');
      if (allRadio) allRadio.checked = true;
      if (priceMin) priceMin.value = '0';
      if (priceMax) priceMax.value = '200';
      if (sortSelect) sortSelect.value = 'featured';
      const globalSearch = $('#global-search');
      if (globalSearch) globalSearch.value = '';
      // limpiar query param visualmente
      const cleanUrl = window.location.pathname.split('/').pop() || 'catalogo.html';
      window.history.replaceState({}, '', cleanUrl);
      applyFilters();
    };

    if (resetBtn) resetBtn.addEventListener('click', resetAll);
    if (clearBtn) clearBtn.addEventListener('click', resetAll);

    // Aplicar estado inicial (por si viene de URL)
    applyFilters();
  };

  // --------------------------------------------------
  // DETALLE DE PRODUCTO
  // --------------------------------------------------
  const PRODUCTS = {
    '1': { id: '1', name: 'Air Zoom Velocity', price: 149.99, oldPrice: 179.99, category: 'Zapatillas Running', image: 'images/product-1.jpg', badge: '-17%', desc: 'Diseñada para atletas que buscan velocidad y respuesta. La Air Zoom Velocity combina una unidad Zoom reactiva con un upper transpirable y ligero que se adapta al pie. Su suela de tracción multidireccional te da estabilidad en cada zancada.', images: ['images/product-1.jpg','images/product-2.jpg','images/product-3.jpg','images/product-5.jpg'] },
    '2': { id: '2', name: 'SuperRep Pro', price: 129.99, oldPrice: 159.99, category: 'Zapatillas Training', image: 'images/product-2.jpg', badge: '-19%', desc: 'Estabilidad lateral y amortiguación suave para clases de HIIT, circuito y fuerza. El upper resistente y la suela flexible te acompañan en cada repetición.', images: ['images/product-2.jpg','images/product-1.jpg','images/product-4.jpg','images/product-5.jpg'] },
    '3': { id: '3', name: 'Air Max Pulse', price: 159.99, oldPrice: 189.99, category: 'Zapatillas Lifestyle', image: 'images/product-3.jpg', badge: 'Nuevo', desc: 'La icónica unidad Air se reinventa con un perfil urbano. Comodidad acolchada, materiales premium y un diseño que destaca en la calle.', images: ['images/product-3.jpg','images/product-1.jpg','images/product-6.jpg','images/product-5.jpg'] },
    '4': { id: '4', name: 'Air Force Street', price: 119.99, oldPrice: 139.99, category: 'Zapatillas Lifestyle', image: 'images/product-5.jpg', badge: 'Clásico', desc: 'Un icono que no pasa de moda. Piel suave, suela resistente y la comodidad que hace del Air Force un básico imprescindible.', images: ['images/product-5.jpg','images/product-1.jpg','images/product-2.jpg','images/product-3.jpg'] },
    '5': { id: '5', name: 'Jordan Retro Court', price: 179.99, oldPrice: 199.99, category: 'Zapatillas Basketball', image: 'images/product-6.jpg', badge: 'Edición especial', desc: 'Herencia Jordan con materiales premium. Soporte en el tobillo, amortiguación visible y un diseño que domina dentro y fuera de la cancha.', images: ['images/product-6.jpg','images/product-1.jpg','images/product-3.jpg','images/product-5.jpg'] },
    '6': { id: '6', name: 'Tech Hoodie Essential', price: 79.99, oldPrice: 99.99, category: 'Ropa Deportiva', image: 'images/product-7.jpg', badge: '-20%', desc: 'Sudadera técnica con interior suave y capucha ajustable. Perfecta para calentar, entrenar o moverte por la ciudad con estilo deportivo.', images: ['images/product-7.jpg','images/product-8.jpg','images/product-10.jpg','images/product-7.jpg'] },
    '7': { id: '7', name: 'Camiseta Dri-Fit Pro', price: 34.99, oldPrice: 44.99, category: 'Ropa Deportiva', image: 'images/product-8.jpg', badge: 'Básico', desc: 'Tejido Dri-Fit que absorbe el sudor y se seca rápido. Corte cómodo que te deja moverte con libertad en cualquier entrenamiento.', images: ['images/product-8.jpg','images/product-7.jpg','images/product-10.jpg','images/product-8.jpg'] },
    '8': { id: '8', name: 'Pantalón Jogger Tech', price: 64.99, oldPrice: 84.99, category: 'Ropa Deportiva', image: 'images/product-10.jpg', badge: 'Confort', desc: 'Jogger de corte ergonómico con puños elásticos y cintura ajustable. Tejido ligero con elasticidad para máxima movilidad.', images: ['images/product-10.jpg','images/product-7.jpg','images/product-8.jpg','images/product-10.jpg'] },
    '9': { id: '9', name: 'Pack Performance', price: 45.00, oldPrice: 60.00, category: 'Accesorios', image: 'images/product-9.jpg', badge: 'Pack', desc: 'Complementos esenciales para tu rutina deportiva. Selección práctica con la calidad Aktion que acompaña tu entrenamiento diario.', images: ['images/product-9.jpg','images/product-5.jpg','images/product-1.jpg','images/product-9.jpg'] }
  };

  const initDetail = () => {
    const detail = $('#product-detail');
    if (!detail) return;

    const params = new URLSearchParams(window.location.search);
    const productId = params.get('product');
    const product = PRODUCTS[productId];

    // Si viene un producto por URL, actualizar la página
    if (product) {
      detail.dataset.id = product.id;
      detail.dataset.name = product.name;
      detail.dataset.price = String(product.price);
      detail.dataset.image = product.image;
      detail.dataset.category = product.category;

      const nameEl = $('#detail-name');
      const catEl = $('#detail-category');
      const priceEl = $('#detail-price');
      const oldPriceEl = $('#detail-old-price');
      const badgeEl = $('#detail-badge');
      const descEl = $('#detail-description');
      const breadcrumb = $('#breadcrumb-product');
      const mainImg = $('#main-product-image');

      if (nameEl) nameEl.textContent = product.name;
      if (catEl) catEl.textContent = product.category;
      if (priceEl) priceEl.textContent = formatPrice(product.price);
      if (oldPriceEl) oldPriceEl.textContent = formatPrice(product.oldPrice);
      if (badgeEl) badgeEl.textContent = product.badge;
      if (descEl) descEl.textContent = product.desc;
      if (breadcrumb) breadcrumb.textContent = product.name;
      if (mainImg) { mainImg.src = product.image; mainImg.alt = product.name + ' vista principal'; }
      document.title = `AKTION | ${product.name}`;

      // Actualizar miniaturas
      const thumbs = $$('.thumb-btn');
      thumbs.forEach((thumb, i) => {
        const img = product.images[i] || product.image;
        thumb.dataset.image = img;
        const thumbImg = thumb.querySelector('img');
        if (thumbImg) { thumbImg.src = img; thumbImg.alt = `${product.name} vista ${i + 1}`; }
        thumb.classList.toggle('active', i === 0);
        thumb.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      });
    }

    // Galería
    const mainImage = $('#main-product-image');
    $$('.thumb-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const img = btn.dataset.image;
        if (mainImage && img) {
          mainImage.style.opacity = '0.5';
          mainImage.src = img;
          mainImage.onload = () => { mainImage.style.opacity = '1'; };
        }
        $$('.thumb-btn').forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      });
    });

    // Color
    const colorLabel = $('#selected-color-label');
    $$('#color-options .color-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('#color-options .color-option').forEach((b) => { b.classList.remove('selected'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('selected');
        btn.setAttribute('aria-pressed', 'true');
        if (colorLabel) colorLabel.textContent = btn.dataset.color || '';
      });
    });

    // Talla
    const sizeLabel = $('#selected-size-label');
    $$('#size-options .size-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        $$('#size-options .size-option').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        if (sizeLabel) sizeLabel.textContent = 'Talla ' + (btn.dataset.size || '');
      });
    });

    // Cantidad
    let qty = 1;
    const qtyValue = $('#qty-value');
    const decrease = $('#qty-decrease');
    const increase = $('#qty-increase');
    const updateQty = () => { if (qtyValue) qtyValue.textContent = String(qty); };
    if (decrease) decrease.addEventListener('click', () => { if (qty > 1) { qty--; updateQty(); } });
    if (increase) increase.addEventListener('click', () => { if (qty < 10) { qty++; updateQty(); } });

    // Añadir al carrito desde detalle
    const addBtn = $('#add-to-cart-detail');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const selectedSize = $('.size-option.selected');
        const selectedColor = $('.color-option.selected');
        addToCart({
          id: detail.dataset.id,
          name: detail.dataset.name,
          price: detail.dataset.price,
          image: detail.dataset.image,
          category: detail.dataset.category,
          size: selectedSize ? selectedSize.dataset.size : 'Única',
          color: selectedColor ? selectedColor.dataset.color : 'Único',
          qty: qty
        });
        addBtn.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true" style="font-size:20px">check</span> Añadido a la cesta';
        setTimeout(() => {
          addBtn.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true" style="font-size:20px">shopping_bag</span> Añadir a la cesta';
        }, 1400);
      });
    }

    // Acordeones
    $$('.accordion-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        const content = document.getElementById(trigger.getAttribute('aria-controls'));
        trigger.setAttribute('aria-expanded', String(!expanded));
        if (content) {
          content.style.maxHeight = !expanded ? content.scrollHeight + 'px' : '0px';
        }
      });
    });
  };

  // --------------------------------------------------
  // CESTA
  // --------------------------------------------------
  const initCartPage = () => {
    const container = $('#cart-items');
    if (!container) return;

    const subtotalEl = $('#summary-subtotal');
    const shippingEl = $('#summary-shipping');
    const taxEl = $('#summary-tax');
    const discountEl = $('#summary-discount');
    const totalEl = $('#summary-total');
    const countEl = $('#cart-items-count');
    const shippingMsg = $('#shipping-message');
    const shippingProgress = $('#shipping-progress');
    const promoInput = $('#promo-input');
    const promoMsg = $('#promo-msg');
    const applyPromoBtn = $('#apply-promo');
    const checkoutBtn = $('#checkout-btn');

    const FREE_SHIPPING_FROM = 50;
    const SHIPPING_COST = 4.99;

    const getPromo = () => {
      try { return JSON.parse(localStorage.getItem(PROMO_KEY) || 'null'); } catch { return null; }
    };
    const setPromo = (promo) => {
      if (promo) localStorage.setItem(PROMO_KEY, JSON.stringify(promo));
      else localStorage.removeItem(PROMO_KEY);
    };

    const render = () => {
      const cart = getCart();
      const subtotal = cartSubtotal(cart);
      const itemCount = cartCount(cart);
      const promo = getPromo();

      // Items
      if (cart.length === 0) {
        container.innerHTML = `
          <div class="cart-empty">
            <span class="material-symbols-outlined empty-icon" aria-hidden="true">shopping_bag</span>
            <p>Tu cesta está vacía.</p>
            <a class="btn btn-primary" href="catalogo.html">Ir al catálogo</a>
          </div>`;
      } else {
        container.innerHTML = cart.map((item) => `
          <article class="cart-item" data-key="${item.key}">
            <a href="detalle.html?product=${item.id}">
              <img class="cart-item-img" src="${item.image}" alt="${item.name}">
            </a>
            <div class="cart-item-info">
              <h3 class="cart-item-name"><a href="detalle.html?product=${item.id}">${item.name}</a></h3>
              <p class="cart-item-meta">${item.category}</p>
              <p class="cart-item-meta">Talla: ${item.size} · Color: ${item.color}</p>
              <p class="cart-item-price">Precio unitario: ${formatPrice(item.price)}</p>
              <div class="cart-item-controls">
                <div class="cart-qty" aria-label="Cantidad de ${item.name}">
                  <button type="button" class="cart-qty-decrease" data-key="${item.key}" aria-label="Disminuir cantidad">−</button>
                  <span aria-live="polite">${item.qty}</span>
                  <button type="button" class="cart-qty-increase" data-key="${item.key}" aria-label="Aumentar cantidad">+</button>
                </div>
                <button type="button" class="remove-btn" data-key="${item.key}">Eliminar</button>
              </div>
            </div>
            <div class="cart-item-total">${formatPrice(item.price * item.qty)}</div>
          </article>
        `).join('');
      }

      // Totales
      const shipping = subtotal === 0 ? 0 : (subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST);
      let discount = 0;
      if (promo && subtotal > 0) {
        if (promo.type === 'percent') discount = subtotal * (promo.value / 100);
        if (promo.type === 'fixed') discount = promo.value;
        discount = Math.min(discount, subtotal);
      }
      const taxedBase = subtotal - discount;
      const tax = taxedBase > 0 ? taxedBase - (taxedBase / 1.21) : 0; // IVA incluido (21%)
      const total = Math.max(0, taxedBase + shipping);

      if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
      if (shippingEl) shippingEl.textContent = shipping === 0 && subtotal > 0 ? 'Gratis' : formatPrice(shipping);
      if (taxEl) taxEl.textContent = formatPrice(tax);
      if (discountEl) discountEl.textContent = discount > 0 ? `-${formatPrice(discount)}` : `-${formatPrice(0)}`;
      if (totalEl) totalEl.textContent = formatPrice(total);
      if (countEl) countEl.textContent = String(itemCount);
      updateCartBadge();

      // Barra envío gratis
      if (shippingProgress && shippingMsg) {
        if (subtotal <= 0) {
          shippingProgress.style.width = '0%';
          shippingMsg.innerHTML = 'Añade productos para conseguir <strong>envío gratis</strong> en pedidos desde 50 €.';
        } else if (subtotal >= FREE_SHIPPING_FROM) {
          shippingProgress.style.width = '100%';
          shippingMsg.innerHTML = '¡Genial! Tu pedido tiene <strong>envío gratis</strong>.';
        } else {
          const remaining = FREE_SHIPPING_FROM - subtotal;
          const pct = Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100);
          shippingProgress.style.width = pct + '%';
          shippingMsg.innerHTML = `Te faltan <strong>${formatPrice(remaining)}</strong> para conseguir <strong>envío gratis</strong>.`;
        }
      }

      // Promo mensaje
      if (promoMsg) {
        if (promo && subtotal > 0) {
          promoMsg.textContent = `Código "${promo.code}" aplicado correctamente.`;
          promoMsg.className = 'promo-msg success';
        } else if (!promo) {
          // mantener mensaje si lo hay por error; no borrar aquí
        }
      }
    };

    // Eventos delegados (cantidad / eliminar)
    container.addEventListener('click', (e) => {
      const inc = e.target.closest('.cart-qty-increase');
      const dec = e.target.closest('.cart-qty-decrease');
      const rem = e.target.closest('.remove-btn');
      const cart = getCart();

      if (inc) {
        const item = cart.find((i) => i.key === inc.dataset.key);
        if (item && item.qty < 99) { item.qty += 1; saveCart(cart); render(); }
      }
      if (dec) {
        const item = cart.find((i) => i.key === dec.dataset.key);
        if (item) {
          item.qty -= 1;
          if (item.qty <= 0) {
            const idx = cart.findIndex((i) => i.key === dec.dataset.key);
            if (idx > -1) cart.splice(idx, 1);
          }
          saveCart(cart); render();
        }
      }
      if (rem) {
        const idx = cart.findIndex((i) => i.key === rem.dataset.key);
        if (idx > -1) {
          const removed = cart[idx];
          cart.splice(idx, 1);
          saveCart(cart);
          render();
          showToast(`"${removed.name}" se ha eliminado de la cesta.`);
        }
      }
    });

    // Promo
    if (applyPromoBtn) {
      applyPromoBtn.addEventListener('click', () => {
        const code = (promoInput ? promoInput.value : '').trim().toUpperCase();
        if (!code) {
          if (promoMsg) { promoMsg.textContent = 'Introduce un código promocional.'; promoMsg.className = 'promo-msg error'; }
          return;
        }
        if (code === 'PROMO20') {
          setPromo({ code: 'PROMO20', type: 'percent', value: 20 });
          if (promoMsg) { promoMsg.textContent = 'Código "PROMO20" aplicado: 20% de descuento.'; promoMsg.className = 'promo-msg success'; }
          render();
          showToast('Descuento PROMO20 aplicado.');
        } else if (code === 'AKTION10') {
          setPromo({ code: 'AKTION10', type: 'fixed', value: 10 });
          if (promoMsg) { promoMsg.textContent = 'Código "AKTION10" aplicado: 10 € de descuento.'; promoMsg.className = 'promo-msg success'; }
          render();
          showToast('Descuento AKTION10 aplicado.');
        } else {
          setPromo(null);
          if (promoMsg) { promoMsg.textContent = 'El código introducido no es válido.'; promoMsg.className = 'promo-msg error'; }
          render();
        }
      });
    }

    // Checkout (simulado)
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        const cart = getCart();
        if (cart.length === 0) {
          showToast('Tu cesta está vacía. Añade productos antes de continuar.');
          return;
        }
        // Simulación de pedido completado
        saveCart([]);
        setPromo(null);
        if (promoMsg) { promoMsg.textContent = ''; promoMsg.className = 'promo-msg'; }
        if (promoInput) promoInput.value = '';
        render();
        showToast('¡Pedido realizado con éxito! (simulación de compra)');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    render();
  };

  // --------------------------------------------------
  // OFERTAS: COUNTDOWN Y FILTRO POR DESCUENTO
  // --------------------------------------------------
  const initOffers = () => {
    initCountdown();
    initOfferFilters();
  };

  const initCountdown = () => {
    const daysEl = $('#countdown-days');
    const hoursEl = $('#countdown-hours');
    const minsEl = $('#countdown-mins');
    const secsEl = $('#countdown-secs');
    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    const STORAGE_END = 'aktion_offer_end';
    let end = localStorage.getItem(STORAGE_END);
    if (!end || Number(end) < Date.now()) {
      // 3 días desde ahora
      end = String(Date.now() + (3 * 24 * 60 * 60 * 1000) + (14 * 60 * 60 * 1000) + (35 * 60 * 1000));
      localStorage.setItem(STORAGE_END, end);
    }
    const endTime = Number(end);

    const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

    const tick = () => {
      const now = Date.now();
      let diff = Math.max(0, endTime - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      diff %= (1000 * 60 * 60 * 24);
      const hours = Math.floor(diff / (1000 * 60 * 60));
      diff %= (1000 * 60 * 60);
      const mins = Math.floor(diff / (1000 * 60));
      const secs = Math.floor(diff / 1000);

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minsEl.textContent = pad(mins);
      secsEl.textContent = pad(secs);

      if (endTime - now <= 0) {
        // Reiniciar para que la demo siga funcionando
        const newEnd = String(Date.now() + (2 * 24 * 60 * 60 * 1000));
        localStorage.setItem(STORAGE_END, newEnd);
      }
    };

    tick();
    setInterval(tick, 1000);
  };

  const initOfferFilters = () => {
    const pills = $$('#offer-filters .filter-pill');
    const cards = $$('.offer-card');
    const noResults = $('#offers-no-results');
    if (pills.length === 0 || cards.length === 0) return;

    const apply = (minDiscount) => {
      let visible = 0;
      cards.forEach((card) => {
        const d = parseFloat(card.dataset.discount) || 0;
        const show = minDiscount === 'all' || d >= Number(minDiscount);
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (noResults) noResults.classList.toggle('show', visible === 0);
    };

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        apply(pill.dataset.discount || 'all');
      });
    });
  };

  // --------------------------------------------------
  // NEWSLETTER
  // --------------------------------------------------
  const initNewsletter = () => {
    $$('.newsletter-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const msg = form.parentElement.querySelector('.newsletter-msg') || form.nextElementSibling;
        const value = input ? input.value.trim() : '';
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

        if (!valid) {
          if (msg) { msg.textContent = 'Introduce un correo electrónico válido.'; msg.style.color = '#f2b3b3'; }
          if (input) input.focus();
          return;
        }

        if (msg) { msg.textContent = '¡Gracias! Te has suscrito correctamente.'; msg.style.color = '#9fd3b2'; }
        if (input) input.value = '';
        showToast('Suscripción realizada con éxito.');
      });
    });
  };

  // --------------------------------------------------
  // INIT
  // --------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    initMenu();
    initGlobalSearch();
    initWishButtons();
    initAddToCartButtons();
    initCatalog();
    initDetail();
    initCartPage();
    initOffers();
    initNewsletter();
  });

})();
