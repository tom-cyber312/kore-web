/* ========================================
   KØRE — App JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ========================================
  // INTRO SCREEN
  // ========================================
  const intro = document.getElementById('intro');
  const introBtn = document.getElementById('introBtn');
  const introVideo = document.getElementById('introVideo');

  // Prevent scroll during intro
  document.body.style.overflow = 'hidden';

  // Start the playing class to trigger animations
  requestAnimationFrame(() => {
    intro.classList.add('playing');
  });

  introBtn.addEventListener('click', () => {
    intro.classList.add('hidden');
    document.body.style.overflow = 'auto';
    document.body.style.overflowX = 'hidden';
    if (introVideo) {
      introVideo.pause();
    }
    window.scrollTo(0, 0);
    setTimeout(() => {
      intro.remove();
    }, 900);
  });

  // ========================================
  // DROPS OVERLAY
  // ========================================
  const dropsSection = document.getElementById('drops');
  const dropsClose = document.getElementById('dropsClose');
  const dropsCartBtn = document.getElementById('dropsCartBtn');
  const dropsCartCount = document.getElementById('dropsCartCount');

  dropsClose.addEventListener('click', () => {
    dropsSection.classList.remove('visible');
    document.body.style.overflow = '';
    closeProductModal();
  });

  dropsCartBtn.addEventListener('click', () => {
    openCart();
  });

  function syncDropsCartCount() {
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    dropsCartCount.textContent = total;
    if (total > 0) {
      dropsCartCount.classList.add('visible');
    } else {
      dropsCartCount.classList.remove('visible');
    }
  }

  // ========================================
  // HEADER SCROLL EFFECT
  // ========================================
  const header = document.getElementById('header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  });

  // ========================================
  // MOBILE NAV
  // ========================================
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavOverlay = document.getElementById('mobileNavOverlay');
  const mobileNavClose = document.getElementById('mobileNavClose');
  const mobileNavLinks = mobileNav.querySelectorAll('a');

  function openMobileNav() {
    hamburgerBtn.classList.add('active');
    mobileNav.querySelector('.mobile-nav__panel').classList.add('active');
    mobileNavOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    hamburgerBtn.classList.remove('active');
    mobileNav.querySelector('.mobile-nav__panel').classList.remove('active');
    mobileNavOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburgerBtn.addEventListener('click', openMobileNav);
  mobileNavOverlay.addEventListener('click', closeMobileNav);
  mobileNavClose.addEventListener('click', closeMobileNav);
  mobileNavLinks.forEach(link => link.addEventListener('click', closeMobileNav));

  // ========================================
  // SCROLL REVEAL ANIMATIONS
  // ========================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(delay));
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ========================================
  // ACTIVE NAV LINK ON SCROLL
  // ========================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.header__nav-link');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '-80px 0px -50% 0px'
  });

  sections.forEach(section => navObserver.observe(section));

  // ========================================
  // PRODUCT FILTERS
  // ========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  const subfiltersContainer = document.getElementById('subfilters');
  let currentFilter = 'remeras';
  let currentSubfilter = null;

  const subcategories = {
    remeras: ['drop-06', 'jordan', 'nike', 'corteiz', 'supreme', 'adidas', 'lacoste', 'calvin-klein', 'bape', 'trapstar', 'hellstar', 'nocta', 'chrome-heart', 'syna', 'comme-des-garcons', 'acne-studios', 'maison-margiela', 'dog-running', 'essentials'],
    pantalones: ['drop-04', 'chrome-heart', 'hellstar', 'trapstar', 'nocta', 'corteiz', 'essentials', 'maison-margiela', 'acne-studios', 'comme-des-garcons', 'dog-running', 'nike', 'bape'],
    camperas: ['drop-04', 'chrome-heart', 'hellstar', 'trapstar', 'nocta', 'corteiz', 'jordan', 'nike', 'adidas', 'maison-margiela', 'comme-des-garcons', 'acne-studios', 'essentials', 'bape'],
    basicos: ['remeras', 'pantalones', 'camperas', 'shorts', 'musculosas'],
    shorts: ['drop-06', 'doble-cintura', 'nike', 'nike-x-stussy', 'adidas', 'dog-running', 'acne-studios', 'essentials', 'maison-margiela', 'comme-des-garcons', 'syna', 'corteiz', 'bape'],
    bermudas: ['bermudas'],
    gorras: ['supreme', 'chrome-heart'],
    medias: ['nike', 'adidas', 'original']
  };

  const subcategoryLabels = {
    'drop-04': 'Drop 04',
    'drop-06': 'Drop 06',
    'jordan': 'Jordan',
    'nike': 'Nike',
    'corteiz': 'Corteiz',
    'supreme': 'Supreme',
    'adidas': 'Adidas',
    'lacoste': 'Lacoste',
    'calvin-klein': 'Calvin Klein',
    'bape': 'Bape',
    'chrome-heart': 'Chrome Heart',
    'hellstar': 'Hellstar',
    'trapstar': 'Trapstar',
    'nocta': 'Nocta',
    'remeras': 'Remeras',
    'pantalones': 'Pantalones',
    'camperas': 'Camperas',
    'shorts': 'Shorts',
    'musculosas': 'Musculosas',
      'doble-cintura': 'Doble cintura',
      'nike-x-stussy': 'Nike x Stussy',
    'maison-margiela': 'Maison Margiela',
    'comme-des-garcons': 'Comme des Garcons',
    'acne-studios': 'Acne Studios',
    'essentials': 'Essentials',
    'dog-running': 'Dog Running',
    'syna': 'Syna Word',
    'gorras': 'Gorras',
    'bermudas': 'Bermudas',
    'original': 'Calidad original'
  };

  function buildSubfilters(category) {
    subfiltersContainer.innerHTML = '';
    if (!subcategories[category]) return;

    const allBtn = document.createElement('button');
    allBtn.className = 'subfilter-btn active';
    allBtn.dataset.subfilter = 'all';
    allBtn.textContent = 'Todo';
    subfiltersContainer.appendChild(allBtn);

    subcategories[category].forEach(sub => {
      const btn = document.createElement('button');
      btn.className = 'subfilter-btn';
      btn.dataset.subfilter = sub;
      btn.textContent = subcategoryLabels[sub] || sub;
      subfiltersContainer.appendChild(btn);
    });

    subfiltersContainer.querySelectorAll('.subfilter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        subfiltersContainer.querySelectorAll('.subfilter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentSubfilter = btn.dataset.subfilter === 'all' ? null : btn.dataset.subfilter;
        applyFilters();
      });
    });
  }

  function applyFilters() {
    productCards.forEach(card => {
      const matchCategory = currentFilter === 'all' || card.dataset.brand === currentFilter;
      const matchSubcategory = !currentSubfilter || card.dataset.subcategory === currentSubfilter;

      if (matchCategory && matchSubcategory) {
        card.classList.remove('hidden');
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        });
      } else {
        card.classList.add('hidden');
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      currentSubfilter = null;
      buildSubfilters(currentFilter);
      applyFilters();
    });
  });

  buildSubfilters('remeras');
  applyFilters();

  // ========================================
  // COUNTER ANIMATION (Social Proof)
  // ========================================
  const metricNumbers = document.querySelectorAll('.metric__number');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const duration = 2000;
        const start = performance.now();

        function updateCounter(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);
          el.textContent = current.toLocaleString('es-AR');

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            el.textContent = target.toLocaleString('es-AR');
          }
        }

        requestAnimationFrame(updateCounter);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  metricNumbers.forEach(el => counterObserver.observe(el));

  // ========================================
  // CART FUNCTIONALITY
  // ========================================
  let cart = [];
  const cartBtn = document.getElementById('cartBtn');
  const cartSidebar = document.getElementById('cartSidebar');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartClose = document.getElementById('cartClose');
  const cartItemsContainer = document.getElementById('cartItems');
  const cartFooter = document.getElementById('cartFooter');
  const cartTotal = document.getElementById('cartTotal');
  const cartCount = document.getElementById('cartCount');
  const clearCartBtn = document.getElementById('clearCart');
  const continueBtn = document.getElementById('continueBtn');
  const checkoutForm = document.getElementById('checkoutForm');
  const paymentOptions = document.getElementById('paymentOptions');
  const transferInfo = document.getElementById('transferInfo');
  const payCashBtn = document.getElementById('payCash');
  const payTransferBtn = document.getElementById('payTransfer');
  const sendWhatsAppBtn = document.getElementById('sendWhatsApp');
  const shippingForm = document.getElementById('shippingForm');
  const shippingMethod = document.getElementById('shippingMethod');
  const shippingCompany = document.getElementById('shippingCompany');
  const empresaField = document.getElementById('empresaField');
  const dniField = document.getElementById('dniField');
  const clientDni = document.getElementById('clientDni');
  const direccionField = document.getElementById('direccionField');
  const provinceField = document.getElementById('provinceField');
  const zipField = document.getElementById('zipField');
  const phoneField = document.getElementById('phoneField');
  const emailField = document.getElementById('emailField');
  let shippingData = {};

  // Back buttons
  const checkoutBack = document.getElementById('checkoutBack');
  const paymentBack = document.getElementById('paymentBack');
  const transferBack = document.getElementById('transferBack');

  // Finish order
  const finishOrder = document.getElementById('finishOrder');
  const finishSummary = document.getElementById('finishSummary');
  const finishOrderBtn = document.getElementById('finishOrderBtn');
  const finishBack = document.getElementById('finishBack');
  const transferSummaryEl = document.getElementById('transferSummary');
  let currentPaymentMethod = '';

  const SHIPPING_DOMICILIO = 11500;
  const SHIPPING_SUCURSAL_CORREO = 8500;

  function getShippingCost() {
    if (shippingData.metodoValue === 'domicilio') return SHIPPING_DOMICILIO;
    if (shippingData.metodoValue === 'sucursal' && shippingData.empresa && shippingData.empresa.toLowerCase().includes('correo argentino')) return SHIPPING_SUCURSAL_CORREO;
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    if (totalQty <= 3) return 7500;
    if (totalQty <= 6) return 11000;
    return 14000;
  }

  function getShippingLabel() {
    if (shippingData.metodoValue === 'domicilio') return '$11.500 (aprox)';
    if (shippingData.metodoValue === 'sucursal' && shippingData.empresa && shippingData.empresa.toLowerCase().includes('correo argentino')) return '$8.500 (aprox)';
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    if (totalQty <= 3) return '$7.500 (aprox)';
    if (totalQty <= 6) return '$11.000 (aprox)';
    return '$14.000 (aprox)';
  }

  // Coupon
  const couponToggle = document.getElementById('couponToggle');
  const couponForm = document.getElementById('couponForm');
  const couponInput = document.getElementById('couponInput');
  const couponApply = document.getElementById('couponApply');
  const couponMessage = document.getElementById('couponMessage');
  let appliedCoupon = null;
  const validCoupons = {
    'KORE10': { type: 'percent', value: 10 },
    'KORE20': { type: 'percent', value: 20 },
    'DESCUENTO': { type: 'percent', value: 10 }
  };

  function openCart(resetSteps = true) {
    cartSidebar.classList.add('active');
    document.body.style.overflow = 'hidden';
    dropsSection.style.overflow = 'hidden';
    if (resetSteps) {
      checkoutForm.style.display = 'none';
      paymentOptions.style.display = 'none';
      transferInfo.style.display = 'none';
      finishOrder.style.display = 'none';
      cartItemsContainer.style.display = '';
      if (cart.length > 0) cartFooter.style.display = 'flex';
    }
  }

  function closeCart() {
    cartSidebar.classList.remove('active');
    document.body.style.overflow = '';
    dropsSection.style.overflow = '';
  }

  function updateCartUI() {
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p class="cart-sidebar__empty">Tu carrito está vacío</p>';
      cartFooter.style.display = 'none';
      cartCount.classList.remove('visible');
      appliedCoupon = null;
      if (couponToggle) couponToggle.style.display = '';
      if (couponForm) couponForm.style.display = 'none';
      if (couponMessage) couponMessage.style.display = 'none';
    } else {
      cartFooter.style.display = 'flex';
      cartCount.classList.add('visible');
      cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
      syncDropsCartCount();

      let html = '';
      cart.forEach((item, index) => {
        const brandShort = item.name.substring(0, 3).toUpperCase();
        const detailParts = [];
        if (item.talle) detailParts.push(item.talle);
        if (item.color) detailParts.push(item.color);
        if (item.marca) detailParts.push(item.marca);
        if (item.espalda) detailParts.push('Espalda: ' + item.espalda);
        if (item.pecho) detailParts.push('Pecho: ' + item.pecho);
        if (item.manga) detailParts.push('Mangas: ' + item.manga);
        if (item.parteBaja) detailParts.push('Parte baja: ' + item.parteBaja);
        if (item.corte) detailParts.push('Corte: ' + item.corte);
        const detailText = detailParts.join(' / ');
        html += `
          <div class="cart-item">
            <div class="cart-item__image"><span>${brandShort}</span></div>
            <div class="cart-item__info">
              <div class="cart-item__name">${item.name}</div>
              <div class="cart-item__detail">${detailText}</div>
              <div class="cart-item__price">$${(item.price * item.qty).toLocaleString('es-AR')}</div>
            </div>
            <div class="cart-item__qty">
              <button class="cart-item__qty-btn cart-qty-minus" data-index="${index}" aria-label="Restar">−</button>
              <span class="cart-item__qty-value">${item.qty}</span>
              <button class="cart-item__qty-btn cart-qty-plus" data-index="${index}" aria-label="Sumar">+</button>
            </div>
            <button class="cart-item__remove" data-index="${index}" aria-label="Eliminar">&times;</button>
          </div>
        `;
      });
      cartItemsContainer.innerHTML = html;

      cartItemsContainer.querySelectorAll('.cart-item__remove').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.index);
          cart.splice(idx, 1);
          updateCartUI();
        });
      });

      cartItemsContainer.querySelectorAll('.cart-qty-minus').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.index);
          if (cart[idx].qty > 1) {
            cart[idx].qty--;
          } else {
            cart.splice(idx, 1);
          }
          updateCartUI();
        });
      });

      cartItemsContainer.querySelectorAll('.cart-qty-plus').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.index);
          cart[idx].qty++;
          updateCartUI();
        });
      });

      updateCartTotals();

      checkoutForm.style.display = 'none';
      paymentOptions.style.display = 'none';
      transferInfo.style.display = 'none';
      finishOrder.style.display = 'none';
      cartItemsContainer.style.display = '';
      cartFooter.style.display = 'flex';
    }
  }

  function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let discount = 0;
    if (appliedCoupon) {
      if (appliedCoupon.type === 'percent') {
        discount = Math.round(subtotal * appliedCoupon.value / 100);
      } else {
        discount = Math.min(appliedCoupon.value, subtotal);
      }
    }
    const total = subtotal - discount;
    cartTotal.textContent = '$' + total.toLocaleString('es-AR');
    if (transferSummaryEl) transferSummaryEl.innerHTML = buildOrderSummary();
  }

  function getCategoryLabel(item) {
    const map = {
      'remeras': 'Remera',
      'pantalones': 'Pantalón',
      'camperas': 'Campera',
      'shorts': 'Short',
      'bermudas': 'Bermuda',
      'basicos': 'Básico',
      'gorras': 'Gorra',
      'medias': 'Medias'
    };
    const name = typeof item === 'string' ? item : (item && item.name);
    const category = (item && item.category) || '';
    if (category) return map[category] || category;
    // Fallback por nombre: hay productos con el mismo nombre en varias categorías.
    for (const key in productData) {
      if (productData[key].name === name) {
        return map[productData[key].category] || productData[key].category;
      }
    }
    return '';
  }

  function buildWhatsAppMessage(shippingData, paymentMethod) {
    let msg = 'Hola! Quiero hacer un pedido desde KØRE:\n\n';
    cart.forEach(item => {
      const cat = getCategoryLabel(item);
      const parts = [];
      if (item.talle) parts.push('Talle: ' + item.talle);
      if (item.color) parts.push('Color: ' + item.color);
      if (item.marca) parts.push('Marca: ' + item.marca);
      if (item.espalda) parts.push('Espalda: ' + item.espalda);
      if (item.pecho) parts.push('Pecho: ' + item.pecho);
      if (item.manga) parts.push('Mangas: ' + item.manga);
      if (item.parteBaja) parts.push('Parte baja: ' + item.parteBaja);
      if (item.corte) parts.push('Corte: ' + item.corte);
      const detailText = parts.length ? ' (' + parts.join(', ') + ')' : '';
      msg += '- [' + (cat || 'Prenda') + '] ' + item.name + detailText + ' x' + item.qty + ' — $' + (item.price * item.qty).toLocaleString('es-AR') + '\n';
    });
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let discount = 0;
    if (appliedCoupon) {
      if (appliedCoupon.type === 'percent') {
        discount = Math.round(subtotal * appliedCoupon.value / 100);
      } else {
        discount = Math.min(appliedCoupon.value, subtotal);
      }
    }
    const isRetiro = shippingData.metodoValue === 'retiro';
    const isViacargo = shippingData.empresa && shippingData.empresa.toLowerCase().includes('cargo');
    const shippingCost = isRetiro ? 0 : (isViacargo ? 0 : getShippingCost());
    const total = subtotal - discount + shippingCost;
    msg += '\nSubtotal: $' + subtotal.toLocaleString('es-AR');
    if (discount > 0) {
      msg += '\nDescuento (' + appliedCoupon.code + '): -$' + discount.toLocaleString('es-AR');
    }
    if (!isRetiro) {
      const shippingLabel = isViacargo ? 'Se paga al recibir' : getShippingLabel();
      msg += '\nEnvío: ' + shippingLabel;
      msg += '\n(El envío varía dependiendo de qué tipo de prendas lleves)';
    }
    msg += '\nTotal: $' + total.toLocaleString('es-AR');
    msg += '\n\n--- Datos de envío ---';
    msg += '\nMétodo: ' + shippingData.metodo;
    msg += '\nNombre: ' + shippingData.nombre;
    msg += '\nLocalidad: ' + shippingData.localidad;
    if (shippingData.metodo !== 'Retiro en persona') {
      msg += '\nEmpresa: ' + shippingData.empresa;
      if (shippingData.dni) msg += '\nDNI: ' + shippingData.dni;
      msg += '\nDirección: ' + shippingData.direccion;
      msg += '\nProvincia: ' + shippingData.provincia;
      msg += '\nCódigo Postal: ' + shippingData.cp;
      msg += '\nTeléfono: ' + shippingData.telefono;
      msg += '\nGmail: ' + shippingData.email;
    }
    msg += '\n\n--- Pago ---';
    msg += '\nMétodo: ' + paymentMethod;
    if (paymentMethod === 'Transferencia') {
      msg += '\nAlias: kore.arg';
      msg += '\nA nombre de: Tomas Martin Rodriguez';
      msg += '\nEmpresa: Mercado Pago';
      msg += '\nPaso comprobante por WhatsApp';
    }
    return msg;
  }

  continueBtn.addEventListener('click', () => {
    cartFooter.style.display = 'none';
    cartItemsContainer.style.display = 'none';
    checkoutForm.style.display = 'block';
  });

  function updateDniField() {
    const isRetiro = shippingMethod.value === 'retiro';
    const isViaCargo = shippingCompany.value === 'viacargo';
    const showDni = !isRetiro && isViaCargo;
    if (dniField && clientDni) {
      dniField.style.display = showDni ? 'block' : 'none';
      if (showDni) {
        clientDni.setAttribute('required', 'true');
      } else {
        clientDni.removeAttribute('required');
        clientDni.value = '';
      }
    }
  }

  shippingMethod.addEventListener('change', () => {
    const isRetiro = shippingMethod.value === 'retiro';
    const extraFields = [
      { wrap: empresaField, input: shippingCompany },
      { wrap: direccionField, input: document.getElementById('clientAddress') },
      { wrap: provinceField, input: document.getElementById('clientProvince') },
      { wrap: zipField, input: document.getElementById('clientZip') },
      { wrap: phoneField, input: document.getElementById('clientPhone') },
      { wrap: emailField, input: document.getElementById('clientEmail') }
    ];
    extraFields.forEach(({ wrap, input }) => {
      if (!wrap || !input) return;
      wrap.style.display = isRetiro ? 'none' : 'block';
      if (isRetiro) {
        input.removeAttribute('required');
      } else if (input.id !== 'clientAddress') {
        input.setAttribute('required', 'true');
      }
    });
    if (isRetiro && shippingCompany) shippingCompany.value = '';
    updateDniField();
  });

  shippingCompany.addEventListener('change', updateDniField);

  shippingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    shippingData = {
      metodo: shippingMethod.options[shippingMethod.selectedIndex].text,
      metodoValue: shippingMethod.value,
      empresa: shippingCompany.value ? shippingCompany.options[shippingCompany.selectedIndex].text : '',
      nombre: document.getElementById('clientName').value,
      dni: clientDni ? clientDni.value.trim() : '',
      direccion: document.getElementById('clientAddress').value,
      localidad: document.getElementById('clientCity').value,
      provincia: document.getElementById('clientProvince').value,
      cp: document.getElementById('clientZip').value,
      telefono: document.getElementById('clientPhone').value,
      email: document.getElementById('clientEmail').value
    };
    checkoutForm.style.display = 'none';
    paymentOptions.style.display = 'block';
    updateCartTotals();
    updatePaymentOptions();
  });

  payCashBtn.addEventListener('click', () => {
    if (payCashBtn.classList.contains('disabled')) return;
    showFinishOrder('Efectivo');
  });

  function updatePaymentOptions() {
    const empresa = shippingData.empresa ? shippingData.empresa.toLowerCase() : '';
    const isRetiro = shippingData.metodoValue === 'retiro';
    const isCorreoOCargo = empresa.includes('correo') || empresa.includes('cargo');
    const cashHint = document.getElementById('cashHint');
    if (isRetiro || !isCorreoOCargo) {
      payCashBtn.classList.remove('disabled');
      payCashBtn.removeAttribute('disabled');
      if (cashHint) cashHint.style.display = 'none';
    } else {
      payCashBtn.classList.add('disabled');
      payCashBtn.setAttribute('disabled', 'true');
      if (cashHint) cashHint.style.display = 'flex';
    }
  }

  payTransferBtn.addEventListener('click', () => {
    paymentOptions.style.display = 'none';
    transferSummaryEl.innerHTML = buildOrderSummary();
    transferInfo.style.display = 'block';
  });

  if (sendWhatsAppBtn) {
    sendWhatsAppBtn.addEventListener('click', () => {
      if (cart.length === 0) return;
      const msg = buildWhatsAppMessage(shippingData, 'Transferencia');
      const encoded = encodeURIComponent(msg);
      openWhatsApp('https://wa.me/5493496653146?text=' + encoded);
    });
  }

  function addToCart(name, price, talle, color, qty = 1, openAfter = true, espalda = '', pecho = '', manga = '', parteBaja = '', corte = '', category = '', marca = '') {
    const key = `${category}-${name}-${talle}-${color}-${marca}-${espalda}-${pecho}-${manga}-${parteBaja}-${corte}`;
    const existing = cart.find(item => `${(item.category||'')}-${item.name}-${item.talle}-${item.color}-${(item.marca||'')}-${(item.espalda||'')}-${(item.pecho||'')}-${(item.manga||'')}-${(item.parteBaja||'')}-${(item.corte||'')}` === key);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ name, price, talle, color, qty: qty, espalda, pecho, manga, parteBaja, corte, category, marca });
    }
    updateCartUI();
    if (openAfter) {
      openCart();
    } else {
      showAddedToast();
    }
  }

  function showToast(message, icon) {
    let toast = document.getElementById('cartToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'cartToast';
      toast.className = 'cart-toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = (icon || '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>') + ' ' + message;
    toast.classList.add('visible');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
      toast.classList.remove('visible');
    }, 2000);
  }

  function showAddedToast() {
    showToast('Agregado al carrito');
  }

  function openWhatsApp(url) {
    try {
      var w = window.open(url, '_blank');
      if (!w || w.closed || typeof w.closed === 'undefined') {
        window.location.href = url;
      }
    } catch (e) {
      window.location.href = url;
    }
  }

  cartBtn.addEventListener('click', () => {
    openCart();
  });
  cartOverlay.addEventListener('click', closeCart);
  cartClose.addEventListener('click', closeCart);

  clearCartBtn.addEventListener('click', () => {
    cart = [];
    checkoutForm.style.display = 'none';
    paymentOptions.style.display = 'none';
    transferInfo.style.display = 'none';
    finishOrder.style.display = 'none';
    cartItemsContainer.style.display = '';
    updateCartUI();
  });

  // Back button handlers
  checkoutBack.addEventListener('click', () => {
    checkoutForm.style.display = 'none';
    cartItemsContainer.style.display = '';
    cartFooter.style.display = 'flex';
  });

  paymentBack.addEventListener('click', () => {
    paymentOptions.style.display = 'none';
    checkoutForm.style.display = 'block';
  });

  transferBack.addEventListener('click', () => {
    transferInfo.style.display = 'none';
    paymentOptions.style.display = 'block';
  });

  finishBack.addEventListener('click', () => {
    finishOrder.style.display = 'none';
    if (currentPaymentMethod === 'Transferencia') {
      transferInfo.style.display = 'block';
    } else {
      paymentOptions.style.display = 'block';
    }
  });

  // Finish order
  function buildOrderSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let discount = 0;
    if (appliedCoupon) {
      if (appliedCoupon.type === 'percent') {
        discount = Math.round(subtotal * appliedCoupon.value / 100);
      } else {
        discount = Math.min(appliedCoupon.value, subtotal);
      }
    }
    const afterDiscount = subtotal - discount;
    const isRetiro = shippingData.metodoValue === 'retiro';
    const isViacargo = shippingData.empresa && shippingData.empresa.toLowerCase().includes('cargo');
    const shippingCost = isRetiro ? 0 : (isViacargo ? 0 : getShippingCost());
    const total = afterDiscount + shippingCost;

    let html = '<div class="finish__items">';
    cart.forEach(item => {
      html += '<div class="finish__item"><span>' + item.name + ' (' + item.talle + '/' + item.color + ') x' + item.qty + '</span><span>$' + (item.price * item.qty).toLocaleString('es-AR') + '</span></div>';
    });
    html += '</div>';
    html += '<div class="finish__line finish__subtotal"><span>Subtotal</span><span>$' + subtotal.toLocaleString('es-AR') + '</span></div>';
    if (discount > 0) {
      html += '<div class="finish__line finish__discount"><span>Descuento (' + appliedCoupon.code + ')</span><span>-$' + discount.toLocaleString('es-AR') + '</span></div>';
    }
    if (isRetiro) {
      html += '<div class="finish__line finish__shipping"><span>Envío</span><span style="color:#4caf50;">Gratis</span></div>';
    } else {
      const shippingLabel = isViacargo ? 'Se paga al recibir' : getShippingLabel();
      html += '<div class="finish__line finish__shipping"><span>Envío</span><span>' + shippingLabel + '</span></div>';
      if (!isViacargo) {
        html += '<div class="finish__line finish__shipping-note"><span class="shipping-note">El envío varía dependiendo de qué tipo de prendas lleves</span></div>';
      }
    }
    html += '<div class="finish__line finish__total"><span>Total</span><span>$' + total.toLocaleString('es-AR') + '</span></div>';
    return html;
  }

  function showFinishOrder(paymentMethod) {
    paymentOptions.style.display = 'none';
    transferInfo.style.display = 'none';
    currentPaymentMethod = paymentMethod;

    finishSummary.innerHTML = buildOrderSummary() +
      '<div class="finish__line finish__payment"><span>Método de pago</span><span>' + paymentMethod + '</span></div>';
    finishOrder.style.display = 'block';
  }

  finishOrderBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    const msg = buildWhatsAppMessage(shippingData, currentPaymentMethod);
    const encoded = encodeURIComponent(msg);
    openWhatsApp('https://wa.me/5493496653146?text=' + encoded);
  });

  // Coupon logic
  couponToggle.addEventListener('click', () => {
    const isOpen = couponForm.style.display !== 'none';
    couponForm.style.display = isOpen ? 'none' : 'flex';
  });

  couponApply.addEventListener('click', () => {
    const code = couponInput.value.trim().toUpperCase();
    if (!code) return;
    if (validCoupons[code]) {
      appliedCoupon = { type: validCoupons[code].type, value: validCoupons[code].value, code: code };
      couponMessage.textContent = 'Cupón "' + code + '" aplicado correctamente';
      couponMessage.style.display = 'block';
      couponMessage.style.color = '#4caf50';
      couponForm.style.display = 'none';
      couponToggle.style.display = 'none';
      couponInput.value = '';
      updateCartTotals();
    } else {
      couponMessage.textContent = 'Cupón no válido';
      couponMessage.style.display = 'block';
      couponMessage.style.color = '#f44336';
    }
  });

  couponInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      couponApply.click();
    }
  });

  // ========================================
  // PRODUCT MODAL
  // ========================================
  const productModal = document.getElementById('productModal');
  const productModalOverlay = document.getElementById('productModalOverlay');
  const productModalClose = document.getElementById('productModalClose');
  const modalBrandWatermark = document.getElementById('modalBrandWatermark');
  const modalBrand = document.getElementById('modalBrand');
  const modalName = document.getElementById('modalName');
  const modalPrice = document.getElementById('modalPrice');
  const modalOldPrice = document.getElementById('modalOldPrice');
  const modalDiscountBadge = document.getElementById('modalDiscountBadge');
  const modalPricing = document.getElementById('modalPricing');
  const addToCartModalBtn = document.querySelector('.add-to-cart-modal-btn');

  const categoryDiscounts = {
    pantalones: 10,
    camperas: 10
  };

  function getDiscountPercent(category) {
    return categoryDiscounts[category] || 0;
  }

  function getDiscountedPrice(price, category) {
    const percent = getDiscountPercent(category);
    return percent ? Math.round(price * (100 - percent) / 100) : price;
  }

  const productData = {
    'basicos-shorts': { brand: 'Basicos', name: 'Shorts', price: 15000, price3_4: 22500, watermark: 'BSC', category: 'basicos', hasCorte: true, sizes: ['S', 'M', 'L', 'XL', 'XXL'], images: ['img/shorts-basic-1.png','img/shorts-basic-2.png'], colors: [{ name: 'Negro', bg: '#1a1a1a', border: '1px solid #555' }, { name: 'Gris', bg: '#888', border: 'none' }, { name: 'Rojo', bg: '#e53935', border: 'none' }, { name: 'Rosado', bg: '#f8bbd0', border: 'none' }] },
  // Gorras
  'gorra-supreme-roja': { brand: 'Supreme', name: 'Supreme roja 7 3/8 58.7cm', price: 40000, watermark: 'SUP', category: 'gorras', noColors: true, sizes: ['Único'], images: ['img/sup-roja-gorra-1.png','img/sup-roja-gorra-2.png'] },
  'gorra-supreme-azul': { brand: 'Supreme', name: 'Supreme azul 3/8 58.7cm', price: 40000, watermark: 'SUP', category: 'gorras', noColors: true, sizes: ['Único'], outOfStock: ['Único'], images: ['img/sup-azul-gorra-1.png','img/sup-azul-gorra-2.png'] },
  'gorra-chrome-hearts': { brand: 'Chrome Heart', name: 'Chrome Hearts 7 3/8 58.7cm', price: 40000, watermark: 'CH', category: 'gorras', noColors: true, sizes: ['Único'], outOfStock: ['Único'], images: ['img/ch-gorra-1.png','img/ch-gorra-2.png'] },
  'gorra-ny-cerezos': { brand: 'New York', name: 'Ney York cerezos 7 1/8 56.8cm', price: 40000, watermark: 'NY', category: 'gorras', noColors: true, sizes: ['Único'], outOfStock: ['Único'], images: ['img/ny-cerezos-gorra-1.png','img/ny-cerezos-gorra-2.png'] },
  'gorra-supreme-skel-negra': { brand: 'Supreme', name: 'Supreme Skeleton negra 7 1/2 59.6cm', price: 40000, watermark: 'SUP', category: 'gorras', noColors: true, sizes: ['Único'], images: ['img/sup-skel-neg-gorra-1.png','img/sup-skel-neg-gorra-2.png'] },
  'gorra-supreme-skel-camo': { brand: 'Supreme', name: 'Supreme Skeleton camuflada 7 1/2 59.6cm', price: 40000, watermark: 'SUP', category: 'gorras', noColors: true, sizes: ['Único'], images: ['img/sup-skel-camo-gorra-1.png','img/sup-skel-camo-gorra-2.png'] },
  // Medias
  'medias-nike-g5': { brand: 'Nike', name: 'Medias Nike g5', price: 18000, watermark: 'NK', category: 'medias', noColors: true, noSize: true, sizes: ['Único'], images: ['img/med-nik-g5-1.png'] },
  'medias-adidas-g5': { brand: 'Adidas', name: 'Medias Adidas g5', price: 18000, watermark: 'ADI', category: 'medias', noColors: true, noSize: true, sizes: ['Único'], outOfStock: ['Único'], images: ['img/med-adi-g5-1.png'] },
  'medias-original': { brand: 'Medias', name: 'Medias calidad original', price: 18000, watermark: 'MED', category: 'medias', noSize: true, sizes: ['Único'], hasMarca: true, marcas: ['Nike', 'Adidas'], marcasOutOfStock: ['Nike'], outOfStock: ['Único'], colors: [{ name: 'Negro', bg: '#1a1a1a', border: '1px solid #555' }, { name: 'Blanco', bg: '#ffffff', border: '1px solid #333' }], images: ['img/med-orig-1.png'] },
    'd06-china-shorts': { brand: 'Drop 06', name: 'Shorts china', price: 20500, watermark: 'D06', category: 'shorts', images: ['img/d06-china-shorts-1.jpg','img/d06-china-shorts-2.jpg','img/d06-china-shorts-3.jpg'] },
    'd06-antagonist-shorts': { brand: 'Drop 06', name: 'Shorts antagonist', price: 20500, watermark: 'D06', category: 'shorts', images: ['img/d06-antag-shorts-1.jpg','img/d06-antag-shorts-2.jpg','img/d06-antag-shorts-3.jpg','img/d06-antag-shorts-4.jpg'] },
    'd06-chrome-hearts-shorts': { brand: 'Drop 06', name: 'Shorts Chrome Hearts', price: 20500, watermark: 'D06', category: 'shorts', images: ['img/d06-ch-shorts-1.jpg','img/d06-ch-shorts-2.jpg','img/d06-ch-shorts-3.jpg','img/d06-ch-shorts-4.jpg'] },
    'd06-ak47-shorts': { brand: 'Drop 06', name: 'Shorts AK47', price: 20500, watermark: 'D06', category: 'shorts', images: ['img/d06-ak47-shorts-1.jpg','img/d06-ak47-shorts-2.jpg','img/d06-ak47-shorts-3.jpg','img/d06-ak47-shorts-4.jpg'] },
    'd06-swag-shorts': { brand: 'Drop 06', name: 'Shorts swag', price: 20500, watermark: 'D06', category: 'shorts', images: ['img/d06-swag-shorts-1.jpg','img/d06-swag-shorts-2.jpg','img/d06-swag-shorts-3.jpg','img/d06-swag-shorts-4.jpg'] },
    'd06-no-future-shorts': { brand: 'Drop 06', name: 'Shorts no future', price: 20500, watermark: 'D06', category: 'shorts', images: ['img/d06-nofut-shorts-1.jpg','img/d06-nofut-shorts-2.jpg','img/d06-nofut-shorts-3.jpg'] },
    'short-doble-negro': { brand: 'Shorts', name: 'Short doble cintura negro', price: 28000, watermark: 'SHT', category: 'shorts', noCorte: true, noColors: true, fixedColor: 'Negro', outOfStock: ['1'], images: ['img/short-dob-neg-1.png','img/short-dob-neg-2.png'] },
    'short-doble-gris': { brand: 'Shorts', name: 'Short doble cintura gris', price: 28000, watermark: 'SHT', category: 'shorts', noCorte: true, noColors: true, fixedColor: 'Gris', outOfStock: ['1'], images: ['img/short-dob-gris-1.png','img/short-dob-gris-2.png'] },
    'short-doble-blanco': { brand: 'Shorts', name: 'Short doble cintura blanca', price: 28000, watermark: 'SHT', category: 'shorts', noCorte: true, noColors: true, fixedColor: 'Blanco', outOfStock: ['1'], images: ['img/short-dob-blan-1.png'] },
    'mm-paris-shorts': { brand: 'Maison Margiela', name: 'Maison Margiela Paris', price: 20000, watermark: 'MM', category: 'shorts', images: ['img/mm-paris-1.png','img/mm-paris-2.png','img/mm-paris-3.png'] },
    'cdg-grande-shorts': { brand: 'Comme des Garcons', name: 'Comme des Garcon grande', price: 20000, watermark: 'CDG', category: 'shorts', images: ['img/cdg-grande-1.png','img/cdg-grande-2.png','img/cdg-grande-3.png'] },
    'play-cdg-shorts': { brand: 'Comme des Garcons', name: 'Play Comme des Garcons', price: 20500, watermark: 'CDG', category: 'shorts', images: ['img/play-cdg-1.png','img/play-cdg-2.png','img/play-cdg-3.png','img/play-cdg-4.png'] },
    'cdg-shorts': { brand: 'Comme des Garcons', name: 'Comme des Garcons', price: 20500, watermark: 'CDG', category: 'shorts', images: ['img/cdg-1.png','img/cdg-2.png'] },
    'cdg-negro-shorts': { brand: 'Comme des Garcons', name: 'Comme des Garcons negro', price: 20000, watermark: 'CDG', category: 'shorts', images: ['img/cdg-negro-1.png','img/cdg-negro-2.png','img/cdg-negro-3.png'] },
    'nike-blanco-shorts': { brand: 'Nike', name: 'Nike blanco', price: 20000, watermark: 'NK', category: 'shorts', images: ['img/nk-blan-shorts-1.png','img/nk-blan-shorts-2.png','img/nk-blan-shorts-3.png','img/nk-blan-shorts-4.png'] },
    'dog-blanco-shorts': { brand: 'Dog Running', name: 'Dog Running blanco', price: 20000, watermark: 'DR', category: 'shorts', images: ['img/dog-blan-shorts-1.png','img/dog-blan-shorts-2.png','img/dog-blan-shorts-3.png','img/dog-blan-shorts-4.png'] },
    'acne-stockholm-shorts': { brand: 'Acne Studios', name: 'Acne Studios Stockholm', price: 20000, watermark: 'ACN', category: 'shorts', images: ['img/acn-sthlm-shorts-1.png','img/acn-sthlm-shorts-2.png','img/acn-sthlm-shorts-3.png'] },
    'essentials-negro-shorts': { brand: 'Essentials', name: 'Essential negro', price: 20000, watermark: 'ESS', category: 'shorts', images: ['img/ess-negr-shorts-1.png','img/ess-negr-shorts-2.png','img/ess-negr-shorts-3.png'] },
    'syna-blanco-shorts': { brand: 'Syna Word', name: 'Syna blanco', price: 20000, watermark: 'SYN', category: 'shorts', images: ['img/syn-blan-shorts-1.png','img/syn-blan-shorts-2.png','img/syn-blan-shorts-3.png','img/syn-blan-shorts-4.png'] },
    'syna-negro-shorts': { brand: 'Syna Word', name: 'Syna negro', price: 20000, watermark: 'SYN', category: 'shorts', images: ['img/syn-negr-shorts-1.png','img/syn-negr-shorts-2.png','img/syn-negr-shorts-3.png'] },
    'dog-amarillo-shorts': { brand: 'Dog Running', name: 'Dog Running amarillo', price: 20000, watermark: 'DR', category: 'shorts', images: ['img/dog-amar-shorts-1.png','img/dog-amar-shorts-2.png','img/dog-amar-shorts-3.png'] },
    'nike-negro-shorts': { brand: 'Nike', name: 'Nike negro', price: 20000, watermark: 'NK', category: 'shorts', images: ['img/nk-negr-shorts-1.png','img/nk-negr-shorts-2.png','img/nk-negr-shorts-3.png'] },
    'essentials-blanco-shorts': { brand: 'Essentials', name: 'Essential blanco', price: 20000, watermark: 'ESS', category: 'shorts', images: ['img/ess-blan-shorts-1.png','img/ess-blan-shorts-2.png','img/ess-blan-shorts-3.png','img/ess-blan-shorts-4.png'] },
    'corteiz-trasparente-shorts': { brand: 'Corteiz', name: 'Corteiz trasparente', price: 20500, watermark: 'CTZ', category: 'shorts', images: ['img/ctz-tras-shorts-1.png','img/ctz-tras-shorts-2.png','img/ctz-tras-shorts-3.png','img/ctz-tras-shorts-4.png'] },
    'cdg-rojo-shorts': { brand: 'Comme des Garcons', name: 'Comme des Garcons rojo', price: 20000, watermark: 'CDG', category: 'shorts', images: ['img/cdg-rojo-shorts-1.png','img/cdg-rojo-shorts-2.png','img/cdg-rojo-shorts-3.png'] },
    'bape-sta-shorts': { brand: 'Bape', name: 'Bape sta', price: 20000, watermark: 'BPE', category: 'shorts', images: ['img/bape-sta-shorts-1.png','img/bape-sta-shorts-2.png','img/bape-sta-shorts-3.png'] },
    'adidas-blanco-shorts': { brand: 'Adidas', name: 'Adidas blanco', price: 20000, watermark: 'ADI', category: 'shorts', images: ['img/adi-blan-shorts-1.png','img/adi-blan-shorts-2.png','img/adi-blan-shorts-3.png','img/adi-blan-shorts-4.png'] },
    'adidas-negro-shorts': { brand: 'Adidas', name: 'Adidas negro', price: 20000, watermark: 'ADI', category: 'shorts', images: ['img/adi-negr-shorts-1.png','img/adi-negr-shorts-2.png','img/adi-negr-shorts-3.png'] },
    'dog-negro-shorts': { brand: 'Dog Running', name: 'Dog Running negro', price: 20500, watermark: 'DR', category: 'shorts', images: ['img/dog-negr-shorts-1.png','img/dog-negr-shorts-2.png','img/dog-negr-shorts-3.png'] },
    'corteiz-chico-shorts': { brand: 'Corteiz', name: 'Corteiz chico negro', price: 20000, watermark: 'CTZ', category: 'shorts', images: ['img/ctz-chic-shorts-1.png','img/ctz-chic-shorts-2.png','img/ctz-chic-shorts-3.png'] },
    'corteiz-crtz-shorts': { brand: 'Corteiz', name: 'Corteiz CRTZ', price: 20000, watermark: 'CTZ', category: 'shorts', images: ['img/ctz-crtz-shorts-1.png','img/ctz-crtz-shorts-2.png','img/ctz-crtz-shorts-3.png','img/ctz-crtz-shorts-4.png'] },
    'corteiz-grande-blanco-shorts': { brand: 'Corteiz', name: 'Corteiz grande blanco', price: 20500, watermark: 'CTZ', category: 'shorts', images: ['img/ctz-gde-bla-shorts-1.png','img/ctz-gde-bla-shorts-2.png','img/ctz-gde-bla-shorts-3.png','img/ctz-gde-bla-shorts-4.png'] },
    'corteiz-grande-negro-shorts': { brand: 'Corteiz', name: 'Corteiz grande negro', price: 20500, watermark: 'CTZ', category: 'shorts', images: ['img/ctz-gde-negr-shorts-1.png','img/ctz-gde-negr-shorts-2.png','img/ctz-gde-negr-shorts-3.png'] },
    'corteiz-grande-azul-shorts': { brand: 'Corteiz', name: 'Corteiz grande azul', price: 20500, watermark: 'CTZ', category: 'shorts', images: ['img/ctz-gde-azul-shorts-1.png','img/ctz-gde-azul-shorts-2.png','img/ctz-gde-azul-shorts-3.png','img/ctz-gde-azul-shorts-4.png'] },
    'corteiz-chico-azul-shorts': { brand: 'Corteiz', name: 'Corteiz chico azul', price: 20000, watermark: 'CTZ', category: 'shorts', images: ['img/ctz-chic-azul-shorts-1.png','img/ctz-chic-azul-shorts-2.png','img/ctz-chic-azul-shorts-3.png','img/ctz-chic-azul-shorts-4.png'] },
    'nike-stussy-shorts': { brand: 'Nike x Stussy', name: 'Nike x Stussy', price: 20000, watermark: 'NK', category: 'shorts', images: ['img/nk-stss-shorts-2.png','img/nk-stss-shorts-3.png'] },
    'jordan-shorts': { brand: 'Jordan', name: 'Jordan', price: 20000, watermark: 'JRD', category: 'shorts', images: ['img/jrd-shorts-1.png','img/jrd-shorts-2.png','img/jrd-shorts-3.png'] },
    'jordan-glitch-shorts': { brand: 'Jordan', name: 'Jordan Glitch', price: 20000, watermark: 'JRD', category: 'shorts', images: ['img/jrd-glitch-shorts-1.png','img/jrd-glitch-shorts-2.png'] },
    'corteiz-oval-shorts': { brand: 'Corteiz', name: 'Corteiz oval', price: 20500, watermark: 'CTZ', category: 'shorts', images: ['img/ctz-oval-shorts-1.png','img/ctz-oval-shorts-2.png','img/ctz-oval-shorts-3.png','img/ctz-oval-shorts-4.png'] },
    'nike-blanco-pant': { brand: 'Nike', name: 'Nike blanco', price: 30000, watermark: 'NK', category: 'pantalones', images: ['img/nk-blan-pant-1.png','img/nk-blan-pant-2.png','img/nk-blan-pant-3.png'] },
    'nike-negro-pant': { brand: 'Nike', name: 'Nike negro', price: 30000, watermark: 'NK', category: 'pantalones', images: ['img/nk-neg-pant-1.png','img/nk-neg-pant-2.png','img/nk-neg-pant-3.png'] },
    'syna-blanco': { brand: 'Syna Word', name: 'Syna blanco', price: 17700, watermark: 'SYN', category: 'remeras', images: ['img/syn-blan-1.png','img/syn-blan-2.png','img/syn-blan-3.png'] },
    'syna-negro': { brand: 'Syna Word', name: 'Syna negro', price: 17700, watermark: 'SYN', category: 'remeras', images: ['img/syn-neg-1.png','img/syn-neg-2.png','img/syn-neg-3.png'] },
    'comme-rojo-rem': { brand: 'Comme des Garcons', name: 'Comme des Garcons rojo', price: 17500, watermark: 'CDG', category: 'remeras', images: ['img/cdg-rem-rojo-1.png','img/cdg-rem-rojo-2.png','img/cdg-rem-rojo-3.png','img/cdg-rem-rojo-4.png','img/cdg-rem-rojo-5.png','img/cdg-rem-rojo-6.png'], hasParteBaja: true, parteBajas: [{ name: 'Sin', add: 0 }, { name: 'Con', add: 2500 }] },
    'comme-negro-rem': { brand: 'Comme des Garcons', name: 'Comme des Garcons negro', price: 17500, watermark: 'CDG', category: 'remeras', images: ['img/cdg-rem-neg-1.png','img/cdg-rem-neg-2.png','img/cdg-rem-neg-3.png'] },
    'play-comme-rem': { brand: 'Comme des Garcons', name: 'Play Comme des Garcons', price: 18000, watermark: 'CDG', category: 'remeras', images: ['img/cdg-play-1.png','img/cdg-play-2.png','img/cdg-play-3.png'] },
    'bapesta-rem': { brand: 'Bape', name: 'Bapesta', price: 17300, watermark: 'BPE', category: 'remeras', images: ['img/bap-rem-1.png','img/bap-rem-2.png','img/bap-rem-3.png'] },
    'corteiz-trasparente-rem': { brand: 'Corteiz', name: 'Corteiz trasparente', price: 18000, watermark: 'CTZ', category: 'remeras', images: ['img/ctz-tras-rem-1.png','img/ctz-tras-rem-2.png','img/ctz-tras-rem-3.png'] },
    'acne-stockholm-grande-rem': { brand: 'Acne Studios', name: 'Acne Studios Stockholm grande', price: 18000, watermark: 'ACN', category: 'remeras', images: ['img/acn-rem-grd-1.png','img/acn-rem-grd-2.png','img/acn-rem-grd-3.png'] },
    'acne-stockholm-rem': { brand: 'Acne Studios', name: 'Acne Studios Stockholm', price: 17200, watermark: 'ACN', category: 'remeras', images: ['img/acn-rem-1.png','img/acn-rem-2.png','img/acn-rem-3.png'] },
    'maison-margiela-rem': { brand: 'Maison Margiela', name: 'Maison Margiela', price: 17200, watermark: 'MM', category: 'remeras', images: ['img/mm-rem-1.png','img/mm-rem-2.png','img/mm-rem-3.png'] },
    'maison-margiela-grande-rem': { brand: 'Maison Margiela', name: 'Maison Margiela grande', price: 18000, watermark: 'MM', category: 'remeras', images: ['img/mm-rem-grd-1.png','img/mm-rem-grd-2.png'] },
    'dog-amarillo-rem': { brand: 'Dog Running', name: 'Dog Running amarillo', price: 17500, watermark: 'DR', category: 'remeras', images: ['img/dog-amarillo-rem-1.png','img/dog-amarillo-rem-2.png','img/dog-amarillo-rem-3.png','img/dog-amarillo-rem-4.png'] },
    'dog-negro-rem': { brand: 'Dog Running', name: 'Dog Running negro', price: 17500, watermark: 'DR', category: 'remeras', images: ['img/dog-negro-rem-1.png','img/dog-negro-rem-2.png','img/dog-negro-rem-3.png'] },
    'dog-blanco-rem': { brand: 'Dog Running', name: 'Dog Running blanco', price: 17500, watermark: 'DR', category: 'remeras', images: ['img/dog-blanco-rem-1.png','img/dog-blanco-rem-2.png','img/dog-blanco-rem-3.png'] },
    'essentials-negro-rem': { brand: 'Essentials', name: 'Essentials negro', price: 17700, watermark: 'ESS', category: 'remeras', images: ['img/ess-negro-rem-1.png','img/ess-negro-rem-2.png','img/ess-negro-rem-3.png'] },
    'essentials-blanco-rem': { brand: 'Essentials', name: 'Essentials blanco', price: 17700, watermark: 'ESS', category: 'remeras', images: ['img/ess-blanco-rem-1.png','img/ess-blanco-rem-2.png','img/ess-blanco-rem-3.png'] },
    'baggy-rojo': { brand: 'Drop 04', name: 'Baggy doble cintura rojo', price: 34000, watermark: 'DRP', category: 'pantalones', images: ['img/baggy-rojo.webp'] },
    'baggy-azul': { brand: 'Drop 04', name: 'Baggy doble cintura azul', price: 34000, watermark: 'DRP', category: 'pantalones', images: ['img/baggy-azul.webp'] },
    'baggy-negro': { brand: 'Drop 04', name: 'Baggy doble cintura negro', price: 30000, watermark: 'DRP', category: 'pantalones', images: ['img/baggy-negro.webp'], outOfStock: ['2', '3'] },
    'baggy-camu': { brand: 'Drop 04', name: 'Baggy camuflado verde', price: 28000, watermark: 'DRP', category: 'pantalones', images: ['img/baggy-camu.webp'] },
    'mixed-emotion': { brand: 'Drop 04', name: 'Campera Mixed Emotion Angel', price: 42000, watermark: 'DRP', category: 'camperas', images: ['img/mixed-emotion-1.webp','img/mixed-emotion-2.webp'] },
    'coldculture': { brand: 'Drop 04', name: 'Campera camuflada coldculture verde', price: 39000, watermark: 'DRP', category: 'camperas', images: ['img/coldculture.webp'] },
    'camu-verde': { brand: 'Drop 04', name: 'Campera camuflada verde', price: 35000, watermark: 'DRP', category: 'camperas', images: ['img/camu-verde.webp'] },
    'strass-niki': { brand: 'Drop 04', name: 'Campera strass nikistreetwear', price: 40500, watermark: 'DRP', category: 'camperas', images: ['img/strass-niki-1.webp','img/strass-niki-2.webp'], outOfStock: ['4'], colors: [{ name: 'Negro', bg: '#1a1a1a', border: '1px solid #555' }, { name: 'Gris', bg: '#888', border: 'none' }] },
    'camu-gris': { brand: 'Drop 04', name: 'Campera camuflada gris', price: 38000, watermark: 'DRP', category: 'camperas', images: ['img/camu-gris.webp'] },
  'never-motions-die': { brand: 'Drop 04', name: 'Never Motions Die', price: 41000, watermark: 'DRP', category: 'camperas', noColors: true, sizes: ['2', '3', '4'], images: ['img/never-motions-die-1.png'] },
    'corteiz-chico': { brand: 'Corteiz', name: 'Corteiz Chico', price: 16900, watermark: 'CTZ', category: 'remeras', images: ['img/ctz-chi-1.webp','img/ctz-chi-2.webp','img/ctz-chi-3.webp'] },
    'corteiz-manos': { brand: 'Corteiz', name: 'Corteiz Manos', price: 17600, watermark: 'CTZ', category: 'remeras', images: ['img/ctz-man-1.webp','img/ctz-man-2.webp','img/ctz-man-3.webp','img/ctz-man-4.webp'] },
    'corteiz-lata': { brand: 'Corteiz', name: 'Corteiz Lata', price: 17600, watermark: 'CTZ', category: 'remeras', images: ['img/ctz-lat-1.webp','img/ctz-lat-2.webp','img/ctz-lat-3.webp','img/ctz-lat-4.webp'], outOfStock: ['S', 'M', 'L', 'XL'] },
    'corteiz-puppet': { brand: 'Corteiz', name: 'Corteiz Puppet', price: 17600, watermark: 'CTZ', category: 'remeras', images: ['img/ctz-pup-1.webp','img/ctz-pup-2.webp','img/ctz-pup-3.webp','img/ctz-pup-4.webp'] },
    'corteiz-world': { brand: 'Corteiz', name: 'Corteiz Rules The World', price: 17600, watermark: 'CTZ', category: 'remeras', images: ['img/ctz-rul-1.webp','img/ctz-rul-2.webp','img/ctz-rul-3.webp','img/ctz-rul-4.webp'], outOfStock: ['S', 'M', 'L', 'XL'] },
    'corteiz-oval': { brand: 'Corteiz', name: 'Corteiz', price: 17600, watermark: 'CTZ', category: 'remeras', images: ['img/ctz-1.webp','img/ctz-2.webp','img/ctz-3.webp','img/ctz-5.webp','img/ctz-6.webp','img/ctz-7.webp','img/ctz-8.webp'], hasDisenoColor: true, disenoColors: [{ name: 'Blanco', bg: '#ffffff', border: '#ccc' }, { name: 'Rosado', bg: '#f48fb1', border: 'none' }] },
    'corteiz-plb-chico': { brand: 'Corteiz', name: 'Corteiz plb chico', price: 16900, watermark: 'CTZ', category: 'remeras', images: ['img/ctz-plb-chi-1.webp','img/ctz-plb-chi-2.webp','img/ctz-plb-chi-3.webp','img/ctz-plb-chi-4.webp'], hasDisenoColor: true, disenoColors: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }, { name: 'Azul', bg: '#2196f3', border: 'none' }] },
    'corteiz-plb': { brand: 'Corteiz', name: 'Corteiz plb', price: 17600, watermark: 'CTZ', category: 'remeras', images: ['img/ctz-plb-1.webp','img/ctz-plb-2.webp','img/ctz-plb-3.webp','img/ctz-plb-4.webp','img/ctz-plb-5.webp','img/ctz-plb-6.webp','img/ctz-plb-7.webp','img/ctz-plb-8.webp'], hasDisenoColor: true, disenoColors: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }, { name: 'Azul', bg: '#2196f3', border: 'none' }] },
    'corteiz-crtz': { brand: 'Corteiz', name: 'Corteiz CRTZ', price: 17600, watermark: 'CTZ', category: 'remeras', images: ['img/ctz-crtz-1.webp','img/ctz-crtz-2.webp','img/ctz-crtz-3.webp','img/ctz-crtz-4.webp'] },
    'trapstar-chico-rem': { brand: 'Trapstar', name: 'Trapstar chico', price: 17000, watermark: 'TSP', category: 'remeras', images: ['img/tst-rem-chi-1.webp','img/tst-rem-chi-2.webp','img/tst-rem-chi-3.webp'] },
    'trapstar-rem': { brand: 'Trapstar', name: 'Trapstar', price: 17700, watermark: 'TSP', category: 'remeras', images: ['img/tst-rem-1.webp','img/tst-rem-2.webp','img/tst-rem-3.webp','img/tst-rem-4.webp','img/tst-rem-5.webp','img/tst-rem-6.webp','img/tst-rem-7.webp','img/tst-rem-8.webp','img/tst-rem-9.webp','img/tst-rem-10.webp','img/tst-rem-11.webp'], hasDisenoColor: true, disenoColors: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }, { name: 'Rojo', bg: '#d32f2f', border: 'none' }] },
    'hellstar-logo-rem': { brand: 'Hellstar', name: 'Hellstar logo', price: 17700, watermark: 'HLS', category: 'remeras', images: ['img/hst-rem-logo-1.webp','img/hst-rem-logo-2.webp','img/hst-rem-logo-3.webp'] },
    'hellstar-logo-chico-rem': { brand: 'Hellstar', name: 'Hellstar logo chico', price: 17200, watermark: 'HLS', category: 'remeras', images: ['img/hst-rem-logo-chi-1.webp','img/hst-rem-logo-chi-2.webp','img/hst-rem-logo-chi-3.webp','img/hst-rem-logo-chi-4.webp','img/hst-rem-logo-chi-5.webp','img/hst-rem-logo-chi-6.webp'], hasDisenoColor: true, disenoColors: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }] },
    'hellstar-rem': { brand: 'Hellstar', name: 'Hellstar', price: 17500, watermark: 'HLS', category: 'remeras', images: ['img/hst-rem-1.webp','img/hst-rem-2.webp','img/hst-rem-3.webp','img/hst-rem-4.webp','img/hst-rem-5.webp','img/hst-rem-6.webp','img/hst-rem-7.webp'], hasDisenoColor: true, disenoColors: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }] },
    'nocta-rem': { brand: 'Nocta', name: 'Nocta', price: 17000, watermark: 'NCT', category: 'remeras', images: ['img/nct-rem-1.webp','img/nct-rem-2.webp','img/nct-rem-3.webp'] },
    'nocta-nike-rem': { brand: 'Nocta', name: 'Nocta x Nike', price: 17200, watermark: 'NCT', category: 'remeras', images: ['img/nct-nike-rem-1.webp','img/nct-nike-rem-2.webp','img/nct-nike-rem-3.webp'] },
    'chrome-logo-rem': { brand: 'Chrome Heart', name: 'Chrome logo', price: 17350, watermark: 'CH', category: 'remeras', images: ['img/chr-rem-logo-1.webp','img/chr-rem-logo-2.webp','img/chr-rem-logo-3.webp','img/chr-rem-logo-4.webp','img/chr-rem-logo-5.webp','img/chr-rem-logo-6.webp'] },
    'chrome-cruz-rem': { brand: 'Chrome Heart', name: 'Chrome cruz', price: 17600, watermark: 'CH', category: 'remeras', images: ['img/chr-rem-cruz-1.webp','img/chr-rem-cruz-2.webp','img/chr-rem-cruz-3.webp','img/chr-rem-cruz-4.webp'] },
    'jordan-saturno': { brand: 'Jordan', name: 'Jordan Saturno', price: 17800, watermark: 'JRD', category: 'remeras', images: ['img/jrd-saturno-1.webp','img/jrd-saturno-2.webp','img/jrd-saturno-3.webp','img/jrd-saturno-4.webp'] },
    'jordan-flight': { brand: 'Jordan', name: 'Jordan Flight', price: 17800, watermark: 'JRD', category: 'remeras', images: ['img/jrd-flight-1.webp','img/jrd-flight-2.webp','img/jrd-flight-3.webp','img/jrd-flight-4.webp'] },
    'jordan-air': { brand: 'Jordan', name: 'Air Jordan', price: 17700, watermark: 'JRD', category: 'remeras', images: ['img/jrd-air-1.webp','img/jrd-air-2.webp','img/jrd-air-3.webp','img/jrd-air-4.webp'], outOfStock: ['S', 'M', 'L'] },
    'jordan-jumpman': { brand: 'Jordan', name: 'Jordan Jumpman', price: 17700, watermark: 'JRD', category: 'remeras', images: ['img/jrd-jumpman-1.webp','img/jrd-jumpman-2.webp','img/jrd-jumpman-3.webp','img/jrd-jumpman-4.webp'] },
    'jordan-glitch': { brand: 'Jordan', name: 'Jordan Glitch', price: 17100, watermark: 'JRD', category: 'remeras', images: ['img/jrd-glitch-1.webp','img/jrd-glitch-2.webp','img/jrd-glitch-3.webp','img/jrd-glitch-4.webp'] },
    'jordan': { brand: 'Jordan', name: 'Jordan', price: 17000, watermark: 'JRD', category: 'remeras', images: ['img/jrd-1.webp','img/jrd-2.webp','img/jrd-3.webp','img/jrd-4.webp'] },
    'jordan-ray': { brand: 'Jordan', name: 'Jordan Ray', price: 17600, watermark: 'JRD', category: 'remeras', images: ['img/jrd-ray-1.webp','img/jrd-ray-2.webp','img/jrd-ray-3.webp','img/jrd-ray-4.webp'] },
    'jordan-m': { brand: 'Jordan', name: 'Jordan M', price: 17000, watermark: 'JRD', category: 'remeras', images: ['img/jrd-m-1.webp','img/jrd-m-2.webp','img/jrd-m-3.webp','img/jrd-m-4.webp'] },
    'jordan-shoes': { brand: 'Jordan', name: 'Jordan Shoes', price: 17600, watermark: 'JRD', category: 'remeras', images: ['img/jrd-shoes-1.webp','img/jrd-shoes-2.webp','img/jrd-shoes-3.webp','img/jrd-shoes-4.webp'] },
    'jordan-paint': { brand: 'Jordan', name: 'Jordan Paint', price: 17300, watermark: 'JRD', category: 'remeras', images: ['img/jrd-paint-1.webp','img/jrd-paint-2.webp','img/jrd-paint-3.webp','img/jrd-paint-4.webp'] },
    'jordan-wings': { brand: 'Jordan', name: 'Jordan Wings', price: 17600, watermark: 'JRD', category: 'remeras', images: ['img/jrd-wings-1.webp','img/jrd-wings-2.webp','img/jrd-wings-3.webp','img/jrd-wings-4.webp'] },
    'jordan-jamming': { brand: 'Jordan', name: 'Jordan Jamming', price: 17600, watermark: 'JRD', category: 'remeras', images: ['img/jrd-jamming-1.webp','img/jrd-jamming-2.webp','img/jrd-jamming-3.webp','img/jrd-jamming-4.webp'] },
    'jordan-mars': { brand: 'Jordan', name: 'Jordan Mars', price: 17400, watermark: 'JRD', category: 'remeras', images: ['img/jrd-mars-1.webp','img/jrd-mars-2.webp','img/jrd-mars-3.webp','img/jrd-mars-4.webp'] },
    'jordan-cena': { brand: 'Jordan', name: 'Jordan Ultima Cena', price: 17400, watermark: 'JRD', category: 'remeras', images: ['img/jrd-cena-1.webp','img/jrd-cena-2.webp','img/jrd-cena-3.webp','img/jrd-cena-4.webp'] },
    'ck-vrtc': { brand: 'Calvin Klein', name: 'Calvin Klein', price: 17500, watermark: 'CK', category: 'remeras', images: ['img/ck1.webp','img/ck1-2.webp','img/ck1-3.webp','img/ck1-4.webp'] },
    'ck-classic': { brand: 'Calvin Klein', name: 'Calvin Klein Clasic', price: 17500, watermark: 'CK', category: 'remeras', images: ['img/ck2.webp','img/ck2-2.webp','img/ck2-3.webp','img/ck2-4.webp'] },
    'nike-stussy': { brand: 'Nike x Stüssy', name: 'Nike x Stüssy', price: 17000, watermark: 'NK', category: 'remeras', images: ['img/nk-stussy-1.webp','img/nk-stussy-2.webp','img/nk-stussy-3.webp','img/nk-stussy-4.webp'] },
    'nike-mosaico': { brand: 'Nike', name: 'Nike Mosaico', price: 17000, watermark: 'NK', category: 'remeras', images: ['img/nk-mos-1.webp','img/nk-mos-2.webp','img/nk-mos-3.webp','img/nk-mos-4.webp'] },
    'nike-glitch': { brand: 'Nike', name: 'Nike Glitch', price: 17000, watermark: 'NK', category: 'remeras', images: ['img/nk-glitch-1.webp','img/nk-glitch-2.webp','img/nk-glitch-3.webp','img/nk-glitch-4.webp'] },
    'nike-red': { brand: 'Nike', name: 'Nike Red', price: 17000, watermark: 'NK', category: 'remeras', images: ['img/nk-red-1.webp','img/nk-red-2.webp','img/nk-red-3.webp','img/nk-red-4.webp'] },
    'lacoste': { brand: 'Lacoste', name: 'Lacoste', price: 17100, watermark: 'LAC', category: 'remeras', images: ['img/lac-1.webp','img/lac-2.webp','img/lac-3.webp','img/lac-4.webp'] },
    'lacoste-minimal': { brand: 'Lacoste', name: 'Lacoste Minimal', price: 17100, watermark: 'LAC', category: 'remeras', images: ['img/lac-min-1.webp','img/lac-min-2.webp','img/lac-min-3.webp'] },
    'lacoste-since': { brand: 'Lacoste', name: 'Lacoste Since 1727', price: 17700, watermark: 'LAC', category: 'remeras', images: ['img/lac-since-1.webp','img/lac-since-2.webp','img/lac-since-3.webp'] },
    'supreme-dolar': { brand: 'Supreme', name: 'Supreme Dolar', price: 17700, watermark: 'SUP', category: 'remeras', images: ['img/sup-dol-1.webp','img/sup-dol-2.webp','img/sup-dol-3.webp','img/sup-dol-4.webp'] },
    'supreme-camufrado': { brand: 'Supreme', name: 'Supreme Camufrado', price: 17700, watermark: 'SUP', category: 'remeras', images: ['img/sup-cam-1.webp','img/sup-cam-2.webp','img/sup-cam-3.webp','img/sup-cam-4.webp'] },
    'supreme-corona': { brand: 'Supreme', name: 'Supreme Corona', price: 17700, watermark: 'SUP', category: 'remeras', images: ['img/sup-cor-1.webp','img/sup-cor-2.webp','img/sup-cor-3.webp','img/sup-cor-4.webp'] },
    'adidas-retro': { brand: 'Adidas', name: 'Adidas Retro', price: 16900, watermark: 'ADI', category: 'remeras', images: ['img/adi-ret-1.webp','img/adi-ret-2.webp','img/adi-ret-3.webp','img/adi-ret-4.webp'] },
    'adidas-clasic': { brand: 'Adidas', name: 'Adidas Clasic', price: 16900, watermark: 'ADI', category: 'remeras', images: ['img/adi-cla-1.webp','img/adi-cla-2.webp','img/adi-cla-3.webp','img/adi-cla-4.webp'] },
    'bape-shark': { brand: 'Bape', name: 'Bape Shark', price: 17400, watermark: 'BPE', category: 'remeras', images: ['img/bap-shk-1.webp','img/bap-shk-2.webp','img/bap-shk-3.webp'] },
    'bape-bathing': { brand: 'Bape', name: 'A Bathing Ape', price: 17400, watermark: 'BPE', category: 'remeras', outOfStock: ['S', 'M', 'L', 'XL'], images: ['img/bap-bath-1.webp','img/bap-bath-2.webp','img/bap-bath-3.webp','img/bap-bath-4.webp'] },
    'corteiz-chico-pant': { brand: 'Corteiz', name: 'Corteiz Chico', price: 29500, watermark: 'CTZ', category: 'pantalones', images: ['img/ctz-pant-chi-1.webp','img/ctz-pant-chi-2.webp','img/ctz-pant-chi-3.webp','img/ctz-pant-chi-4.webp','img/ctz-pant-chi-5.webp','img/ctz-pant-chi-6.webp','img/ctz-pant-chi-7.webp','img/ctz-pant-chi-8.webp'], hasDiseno: true, disenos: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Celeste', bg: '#64b5f6', border: 'none' }] },
    'corteiz-pant': { brand: 'Corteiz', name: 'Corteiz', price: 30250, watermark: 'CTZ', category: 'pantalones', images: ['img/ctz-pant-1.webp','img/ctz-pant-2.webp','img/ctz-pant-3.webp','img/ctz-pant-4.webp'] },
    'corteiz-crtz-pant': { brand: 'Corteiz', name: 'Corteiz CRTZ', price: 30000, watermark: 'CTZ', category: 'pantalones', images: ['img/ctz-pant-crtz-1.webp','img/ctz-pant-crtz-2.webp','img/ctz-pant-crtz-3.webp','img/ctz-pant-crtz-4.webp'] },
    'nocta-pant': { brand: 'Nocta', name: 'Nocta', price: 29700, watermark: 'NCT', category: 'pantalones', images: ['img/nct-pant-1.webp','img/nct-pant-2.webp','img/nct-pant-3.webp','img/nct-pant-4.webp'] },
    'nocta-nike-pant': { brand: 'Nocta', name: 'Nocta x Nike', price: 29700, watermark: 'NCT', category: 'pantalones', images: ['img/nct-nike-1.webp','img/nct-nike-2.webp','img/nct-nike-3.webp','img/nct-nike-4.webp'] },
    'hellstar-large-pant': { brand: 'Hellstar', name: 'Hellstar large', price: 30100, watermark: 'HLS', category: 'pantalones', images: ['img/hst-large-1.webp','img/hst-large-2.webp','img/hst-large-3.webp','img/hst-large-4.webp','img/hst-large-5.webp','img/hst-large-6.webp','img/hst-large-7.webp','img/hst-large-8.webp'], hasDiseno: true, disenos: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }] },
    'hellstar-logo-pant': { brand: 'Hellstar', name: 'Hellstar logo', price: 30500, watermark: 'HLS', category: 'pantalones', images: ['img/hst-logo-1.webp','img/hst-logo-2.webp','img/hst-logo-3.webp','img/hst-logo-4.webp','img/hst-logo-5.webp','img/hst-logo-6.webp','img/hst-logo-7.webp','img/hst-logo-8.webp'], hasDiseno: true, disenos: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }] },
    'hellstar-chico-pant': { brand: 'Hellstar', name: 'Hellstar chico', price: 29300, watermark: 'HLS', category: 'pantalones', images: ['img/hst-chico-1.webp','img/hst-chico-2.webp','img/hst-chico-3.webp','img/hst-chico-4.webp','img/hst-chico-5.webp','img/hst-chico-6.webp','img/hst-chico-7.webp','img/hst-chico-8.webp'], hasDiseno: true, disenos: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }] },
    'trapstar-large-pant': { brand: 'Trapstar', name: 'Trapstar large', price: 30300, watermark: 'TSP', category: 'pantalones', images: ['img/tst-large-1.webp','img/tst-large-2.webp','img/tst-large-3.webp','img/tst-large-4.webp','img/tst-large-5.webp','img/tst-large-6.webp','img/tst-large-7.webp','img/tst-large-8.webp','img/tst-large-9.webp','img/tst-large-10.webp','img/tst-large-11.webp','img/tst-large-12.webp'], hasDiseno: true, disenos: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }, { name: 'Rojo', bg: '#d32f2f', border: 'none' }] },
    'trapstar-chico-pant': { brand: 'Trapstar', name: 'Trapstar chico', price: 29700, watermark: 'TSP', category: 'pantalones', images: ['img/tst-chico-1.webp','img/tst-chico-2.webp','img/tst-chico-3.webp','img/tst-chico-4.webp'] },
    'chrome-pant': { brand: 'Chrome Heart', name: 'Chrome Heart', price: 29500, watermark: 'CH', category: 'pantalones', images: ['img/chr-pant-1.webp','img/chr-pant-2.webp','img/chr-pant-3.webp','img/chr-pant-4.webp'] },
    'chrome-blanco-pant': { brand: 'Chrome Heart', name: 'Chrome Heart blanco', price: 29500, watermark: 'CH', category: 'pantalones', images: ['img/chr-blan-pant-1.webp','img/chr-blan-pant-2.webp','img/chr-blan-pant-3.webp','img/chr-blan-pant-4.webp'] },
    'corteiz-chico-jkt': { brand: 'Corteiz', name: 'Corteiz chico', price: 34700, watermark: 'CTZ', category: 'camperas', images: ['img/ctz-jkt-chi-1.webp','img/ctz-jkt-chi-2.webp','img/ctz-jkt-chi-3.webp','img/ctz-jkt-chi-4.webp','img/ctz-jkt-chi-5.webp','img/ctz-jkt-chi-6.webp','img/ctz-jkt-chi-7.webp'], hasDiseno: true, disenos: [{ name: 'Celeste', bg: '#64b5f6', border: 'none' }, { name: 'Negro', bg: '#1a1a1a', border: 'none' }] },
    'corteiz-jkt': { brand: 'Corteiz', name: 'Corteiz', price: 35400, watermark: 'CTZ', category: 'camperas', images: ['img/ctz-jkt-1.webp','img/ctz-jkt-2.webp','img/ctz-jkt-3.webp','img/ctz-jkt-4.webp','img/ctz-jkt-5.webp','img/ctz-jkt-6.webp','img/ctz-jkt-7.webp','img/ctz-jkt-8.webp','img/ctz-jkt-9.webp','img/ctz-jkt-10.webp','img/ctz-jkt-11.webp'], hasDisenoColor: true, disenoColors: [{ name: 'Azul', bg: '#2196f3', border: 'none' }, { name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }] },
    'corteiz-oval-jkt': { brand: 'Corteiz', name: 'Corteiz oval', price: 35400, watermark: 'CTZ', category: 'camperas', images: ['img/ctz-oval-1.webp','img/ctz-oval-2.webp','img/ctz-oval-3.webp','img/ctz-oval-4.webp'] },
    'corteiz-crtz-jkt': { brand: 'Corteiz', name: 'Corteiz CRTZ', price: 35100, watermark: 'CTZ', category: 'camperas', images: ['img/ctz-crtz-jkt-1.webp','img/ctz-crtz-jkt-2.webp','img/ctz-crtz-jkt-3.webp','img/ctz-crtz-jkt-4.webp'] },
    'trapstar-large-jkt': { brand: 'Trapstar', name: 'Trapstar large', price: 35400, watermark: 'TSP', category: 'camperas', images: ['img/tst-jkt-large-1.webp','img/tst-jkt-large-2.webp','img/tst-jkt-large-3.webp','img/tst-jkt-large-4.webp','img/tst-jkt-large-5.webp','img/tst-jkt-large-6.webp','img/tst-jkt-large-9.webp'], hasDiseno: true, disenos: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }, { name: 'Rojo', bg: '#d32f2f', border: 'none' }] },
    'trapstar-chico-jkt': { brand: 'Trapstar', name: 'Trapstar chico', price: 35000, watermark: 'TSP', category: 'camperas', images: ['img/tst-jkt-chico-1.webp','img/tst-jkt-chico-2.webp','img/tst-jkt-chico-3.webp'] },
    'hellstar-large-jkt': { brand: 'Hellstar', name: 'Hellstar large', price: 35200, watermark: 'HLS', category: 'camperas', images: ['img/hst-jkt-large-1.webp','img/hst-jkt-large-2.webp','img/hst-jkt-large-3.webp','img/hst-jkt-large-4.webp','img/hst-jkt-large-5.webp','img/hst-jkt-large-6.webp','img/hst-jkt-large-7.webp','img/hst-jkt-large-8.webp','img/hst-jkt-large-9.webp','img/hst-jkt-large-10.webp','img/hst-jkt-large-11.webp','img/hst-jkt-large-12.webp','img/hst-jkt-large-13.webp','img/hst-jkt-large-14.webp'], hasDiseno: true, disenos: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }], hasEspalda: true, espaldas: [{ name: 'Sin', add: 0 }, { name: 'Negro', add: 2000 }, { name: 'Cremita', add: 2000 }] },
    'hellstar-chico-jkt': { brand: 'Hellstar', name: 'Hellstar chico', price: 34600, watermark: 'HLS', category: 'camperas', images: ['img/hst-jkt-chico-1.webp','img/hst-jkt-chico-2.webp','img/hst-jkt-chico-3.webp','img/hst-jkt-chico-4.webp','img/hst-jkt-chico-5.webp','img/hst-jkt-chico-6.webp','img/hst-jkt-chico-7.webp','img/hst-jkt-chico-8.webp','img/hst-jkt-chico-9.webp','img/hst-jkt-chico-10.webp','img/hst-jkt-chico-11.webp'], hasDiseno: true, disenos: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }], hasEspalda: true, espaldas: [{ name: 'Sin', add: 0 }, { name: 'Negro', add: 2000 }, { name: 'Cremita', add: 2000 }] },
    'hellstar-jkt': { brand: 'Hellstar', name: 'Hellstar', price: 35500, watermark: 'HLS', category: 'camperas', images: ['img/hst-jkt-1.webp','img/hst-jkt-2.webp','img/hst-jkt-3.webp','img/hst-jkt-4.webp','img/hst-jkt-5.webp','img/hst-jkt-6.webp','img/hst-jkt-7.webp','img/hst-jkt-8.webp'], hasEspalda: true, espaldas: [{ name: 'Sin', add: 0 }, { name: 'Negro', add: 2000 }, { name: 'Cremita', add: 2000 }] },
    'nocta-jkt': { brand: 'Nocta', name: 'Nocta', price: 35150, watermark: 'NCT', category: 'camperas', images: ['img/nct-jkt-1.webp','img/nct-jkt-2.webp','img/nct-jkt-3.webp'] },
    'nocta-nike-jkt': { brand: 'Nocta', name: 'Nocta x Nike', price: 34950, watermark: 'NCT', category: 'camperas', images: ['img/nct-nike-jkt-1.webp','img/nct-nike-jkt-2.webp','img/nct-nike-jkt-3.webp'] },
    'chrome-negro-jkt': { brand: 'Chrome Heart', name: 'Chrome Hearts negro', price: 34000, watermark: 'CH', category: 'camperas', images: ['img/chr-neg-jkt-3.webp','img/chr-neg-jkt-1.webp','img/chr-neg-jkt-4.webp','img/chr-neg-jkt-5.webp','img/chr-neg-jkt-6.webp','img/chr-neg-jkt-7.webp'], hasPecho: true, pechos: [{ name: 'Sin', add: 0 }, { name: 'Con', add: 0 }], hasMangas: true, mangas: [{ name: 'Sin', add: 0 }, { name: 'Negro', add: 2500 }, { name: 'Gris', add: 2500 }], hasEspalda: true, espaldas: [{ name: 'Sin', add: 0 }, { name: 'Con', add: 2000 }], hasDisenoColor: true, disenoColors: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }] },
    'chrome-blanco-jkt': { brand: 'Chrome Heart', name: 'Chrome Hearts blanco', price: 34000, watermark: 'CH', category: 'camperas', images: ['img/chr-blan-jkt-1.webp','img/chr-blan-jkt-2.webp','img/chr-blan-jkt-3.webp','img/chr-blan-jkt-4.webp','img/chr-blan-jkt-5.webp','img/chr-blan-jkt-6.webp','img/chr-blan-jkt-7.webp'], hasPecho: true, pechos: [{ name: 'Sin', add: 0 }, { name: 'Con', add: 0 }], hasMangas: true, mangas: [{ name: 'Sin', add: 0 }, { name: 'Negro', add: 2500 }, { name: 'Gris', add: 2500 }], hasEspalda: true, espaldas: [{ name: 'Sin', add: 0 }, { name: 'Con', add: 2000 }], hasDisenoColor: true, disenoColors: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }] },
    'chrome-gris-jkt': { brand: 'Chrome Heart', name: 'Chrome Hearts gris', price: 34000, watermark: 'CH', category: 'camperas', images: ['img/chr-gris-jkt-2.webp','img/chr-gris-jkt-1.webp','img/chr-gris-jkt-3.webp','img/chr-gris-jkt-4.webp','img/chr-gris-jkt-5.webp','img/chr-gris-jkt-6.webp','img/chr-gris-jkt-7.webp'], hasPecho: true, pechos: [{ name: 'Sin', add: 0 }, { name: 'Con', add: 0 }], hasMangas: true, mangas: [{ name: 'Sin', add: 0 }, { name: 'Negro', add: 2500 }, { name: 'Gris', add: 2500 }], hasEspalda: true, espaldas: [{ name: 'Sin', add: 0 }, { name: 'Con', add: 2000 }], hasDisenoColor: true, disenoColors: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }] },
    'chrome-rosado-jkt': { brand: 'Chrome Heart', name: 'Chrome Hearts rosado', price: 34000, watermark: 'CH', category: 'camperas', images: ['img/chr-ros-jkt-1.webp','img/chr-ros-jkt-2.webp','img/chr-ros-jkt-3.webp','img/chr-ros-jkt-4.webp','img/chr-ros-jkt-5.webp','img/chr-ros-jkt-6.webp','img/chr-ros-jkt-7.webp'], hasPecho: true, pechos: [{ name: 'Sin', add: 0 }, { name: 'Con', add: 0 }], hasMangas: true, mangas: [{ name: 'Sin', add: 0 }, { name: 'Negro', add: 2500 }, { name: 'Gris', add: 2500 }], hasEspalda: true, espaldas: [{ name: 'Sin', add: 0 }, { name: 'Con', add: 2000 }], hasDisenoColor: true, disenoColors: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }] },
    'chrome-jkt': { brand: 'Chrome Heart', name: 'Chrome Hearts', price: 34000, watermark: 'CH', category: 'camperas', images: ['img/chr-jkt-1.webp','img/chr-jkt-2.webp','img/chr-jkt-3.webp','img/chr-jkt-4.webp','img/chr-jkt-5.webp','img/chr-jkt-6.webp','img/chr-jkt-7.webp','img/chr-jkt-8.webp'], hasPecho: true, pechos: [{ name: 'Sin', add: 0 }, { name: 'Con', add: 0 }], hasEspalda: true, espaldas: [{ name: 'Sin', add: 0 }, { name: 'Con', add: 2000 }] },
    'basicos-rem': { brand: 'Basicos', name: 'Remeras', price: 15000, watermark: 'BSC', category: 'basicos', images: ['img/bsc-rem-1.webp','img/bsc-rem-2.webp','img/bsc-rem-3.webp','img/bsc-rem-4.webp'], stockByColor: { 'Azul': ['M', 'L', 'XL'] } },
    'd06-rosario-rem': { brand: 'Drop 06', name: 'Remera rosario', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-rosario-rem-1.jpg','img/d06-rosario-rem-2.jpg','img/d06-rosario-rem-3.jpg','img/d06-rosario-rem-4.jpg'], corteRegularIncluded: true },
    'd06-glock-rem': { brand: 'Drop 06', name: 'Remera glock', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-glock-rem-1.jpg','img/d06-glock-rem-2.jpg','img/d06-glock-rem-3.jpg','img/d06-glock-rem-4.jpg'], corteRegularIncluded: true },
    'd06-glock-neon-rem': { brand: 'Drop 06', name: 'Remera glock neon', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-glockneon-rem-1.jpg','img/d06-glockneon-rem-2.jpg','img/d06-glockneon-rem-3.jpg'], corteRegularIncluded: true },
    'd06-shot-rem': { brand: 'Drop 06', name: 'Remera shot', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-shot-rem-1.jpg','img/d06-shot-rem-2.jpg','img/d06-shot-rem-3.jpg','img/d06-shot-rem-4.jpg'], corteRegularIncluded: true },
    'd06-usa-rem': { brand: 'Drop 06', name: 'Remera USA', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-usa-rem-1.jpg','img/d06-usa-rem-2.jpg','img/d06-usa-rem-3.jpg','img/d06-usa-rem-4.jpg'], corteRegularIncluded: true },
    'd06-arabe-rem': { brand: 'Drop 06', name: 'Remera arabe', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-arabe-rem-1.jpg','img/d06-arabe-rem-2.jpg','img/d06-arabe-rem-3.jpg','img/d06-arabe-rem-4.jpg'], corteRegularIncluded: true },
    'd06-bape-china-rem': { brand: 'Drop 06', name: 'Remera Bape china', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-bapechina-rem-1.jpg','img/d06-bapechina-rem-2.jpg','img/d06-bapechina-rem-3.jpg','img/d06-bapechina-rem-4.jpg'], corteRegularIncluded: true },
    'd06-no-future-rem': { brand: 'Drop 06', name: 'Remera no future', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-nofut-rem-1.jpg','img/d06-nofut-rem-2.jpg','img/d06-nofut-rem-3.jpg','img/d06-nofut-rem-4.jpg'], corteRegularIncluded: true },
    'd06-cruz-rem': { brand: 'Drop 06', name: 'Remera cruz', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-cruz-rem-1.jpg','img/d06-cruz-rem-2.jpg','img/d06-cruz-rem-3.jpg','img/d06-cruz-rem-4.jpg'], corteRegularIncluded: true },
    'd06-stt-libertad-rem': { brand: 'Drop 06', name: 'Remera stt libertad', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-stt-rem-1.jpg','img/d06-stt-rem-2.jpg','img/d06-stt-rem-3.jpg'], corteRegularIncluded: true },
    'd06-swag-rem': { brand: 'Drop 06', name: 'Remera swag', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-swag-rem-1.jpg','img/d06-swag-rem-2.jpg','img/d06-swag-rem-3.jpg','img/d06-swag-rem-4.jpg'], corteRegularIncluded: true },
    'd06-lion-rem': { brand: 'Drop 06', name: 'Remera lion', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-lion-rem-1.jpg','img/d06-lion-rem-2.jpg','img/d06-lion-rem-3.jpg','img/d06-lion-rem-4.jpg'], corteRegularIncluded: true },
    'd06-arabe-2-rem': { brand: 'Drop 06', name: 'Remera arabe 2', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-arabe2-rem-1.jpg','img/d06-arabe2-rem-2.jpg','img/d06-arabe2-rem-3.jpg','img/d06-arabe2-rem-4.jpg'], corteRegularIncluded: true },
    'd06-ak47-rem': { brand: 'Drop 06', name: 'Remera AK47', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-ak47-rem-1.jpg','img/d06-ak47-rem-2.jpg','img/d06-ak47-rem-3.jpg','img/d06-ak47-rem-4.jpg'], corteRegularIncluded: true },
    'd06-ak47-ltrl-rem': { brand: 'Drop 06', name: 'Remera AK47 ltrl', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-ak47ltrl-rem-1.jpg','img/d06-ak47ltrl-rem-2.jpg','img/d06-ak47ltrl-rem-3.jpg'], corteRegularIncluded: true },
    'd06-uk-rem': { brand: 'Drop 06', name: 'Remera UK', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-uk-rem-1.jpg'], corteRegularIncluded: true },
    'd06-smoke-rem': { brand: 'Drop 06', name: 'Remera smoke', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-smoke-rem-1.jpg','img/d06-smoke-rem-2.jpg','img/d06-smoke-rem-3.jpg','img/d06-smoke-rem-4.jpg'], corteRegularIncluded: true },
    'd06-horse-rem': { brand: 'Drop 06', name: 'Remera horse', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-horse-rem-1.jpg','img/d06-horse-rem-2.jpg','img/d06-horse-rem-3.jpg','img/d06-horse-rem-4.jpg'], corteRegularIncluded: true },
    'd06-chrome-hearts-ctd-rem': { brand: 'Drop 06', name: 'Remera Chrome Hearts ctd', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-chctd-rem-1.jpg','img/d06-chctd-rem-2.jpg','img/d06-chctd-rem-3.jpg','img/d06-chctd-rem-4.jpg'], corteRegularIncluded: true },
    'd06-antagonist-rem': { brand: 'Drop 06', name: 'Remera antagonist', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-antag-rem-1.jpg','img/d06-antag-rem-2.jpg','img/d06-antag-rem-3.jpg','img/d06-antag-rem-4.jpg'], corteRegularIncluded: true },
    'd06-letras-chinas-rem': { brand: 'Drop 06', name: 'Remera letras chinas', price: 19500, watermark: 'D06', category: 'remeras', images: ['img/d06-letras-rem-1.jpg','img/d06-letras-rem-2.jpg'], corteRegularIncluded: true },
    'basicos-musc': { brand: 'Basicos', name: 'Musculosas', price: 15000, watermark: 'BSC', category: 'basicos', sizes: ['S', 'M', 'L', 'XL'], outOfStock: ['S'], colors: [{ name: 'Negro', bg: '#1a1a1a', border: '1px solid #555' }, { name: 'Blanco', bg: '#f5f5f5', border: '1px solid #333' }], images: ['img/bsc-musc-1.png','img/bsc-musc-2.png'] },
    'basicos-jkt': { brand: 'Basicos', name: 'Camperas', price: 30000, watermark: 'BSC', category: 'basicos', images: ['img/bsc-jkt-1.webp','img/bsc-jkt-2.webp','img/bsc-jkt-3.webp','img/bsc-jkt-4.webp'], colors: [{ name: 'Negro', bg: '#1a1a1a', border: '1px solid #555' }, { name: 'Gris', bg: '#888', border: 'none' }, { name: 'Blanco', bg: '#f5f5f5', border: '1px solid #333' }, { name: 'Rosado', bg: '#f8bbd0', border: 'none' }, { name: 'Rojo', bg: '#e53935', border: 'none' }] },
    'basicos-pant': { brand: 'Basicos', name: 'Pantalones', price: 25000, watermark: 'BSC', category: 'basicos', images: ['img/bsc-pant-1.webp','img/bsc-pant-2.webp','img/bsc-pant-3.webp','img/bsc-pant-4.webp'], colors: [{ name: 'Negro', bg: '#1a1a1a', border: '1px solid #555' }, { name: 'Gris', bg: '#888', border: 'none' }, { name: 'Blanco', bg: '#f5f5f5', border: '1px solid #333' }, { name: 'Rosado', bg: '#f8bbd0', border: 'none' }], stockByColor: { 'Blanco': ['S', 'M', 'L', 'XL', 'XXL'] } },
    'jordan-retro-jkt': { brand: 'Jordan', name: 'Jordan retro', price: 34700, watermark: 'JRD', category: 'camperas', images: ['img/jrd-retro-jkt-1.webp','img/jrd-retro-jkt-2.webp','img/jrd-retro-jkt-3.webp','img/jrd-retro-jkt-4.webp'] },
    'jordan-glitch-jkt': { brand: 'Jordan', name: 'Jordan glich', price: 34900, watermark: 'JRD', category: 'camperas', images: ['img/jrd-glitch-jkt-1.webp','img/jrd-glitch-jkt-2.webp','img/jrd-glitch-jkt-3.webp','img/jrd-glitch-jkt-4.webp'] },
    'jordan-jkt': { brand: 'Jordan', name: 'Jordan', price: 35100, watermark: 'JRD', category: 'camperas', images: ['img/jrd-jkt-1.webp','img/jrd-jkt-2.webp','img/jrd-jkt-3.webp','img/jrd-jkt-4.webp'] },
    'jordan-air-jkt': { brand: 'Jordan', name: 'AIR Jordan', price: 35340, watermark: 'JRD', category: 'camperas', images: ['img/jrd-air-jkt-1.webp','img/jrd-air-jkt-2.webp','img/jrd-air-jkt-3.webp','img/jrd-air-jkt-4.webp'] },
    'nike-stussy-jkt': { brand: 'Nike', name: 'Nike x Stussy', price: 35100, watermark: 'NK', category: 'camperas', images: ['img/nk-stussy-jkt-1.webp','img/nk-stussy-jkt-2.webp','img/nk-stussy-jkt-3.webp','img/nk-stussy-jkt-4.webp'] },
    'nike-glitch-jkt': { brand: 'Nike', name: 'Nike glich', price: 34900, watermark: 'NK', category: 'camperas', images: ['img/nk-glitch-jkt-1.webp','img/nk-glitch-jkt-2.webp','img/nk-glitch-jkt-3.webp','img/nk-glitch-jkt-4.webp'] },
    'adidas-ice-jkt': { brand: 'Adidas', name: 'Adidas ice', price: 34500, watermark: 'ADI', category: 'camperas', images: ['img/adi-ice-jkt-1.webp','img/adi-ice-jkt-2.webp','img/adi-ice-jkt-3.webp','img/adi-ice-jkt-4.webp'] },
    'adidas-jkt': { brand: 'Adidas', name: 'Adidas', price: 35000, watermark: 'ADI', category: 'camperas', images: ['img/adi-jkt-1.webp','img/adi-jkt-2.webp','img/adi-jkt-3.webp','img/adi-jkt-4.webp','img/adi-jkt-5.webp','img/adi-jkt-6.webp','img/adi-jkt-7.webp','img/adi-jkt-8.webp'], hasDiseno: true, disenos: [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }] },
    'maison-margiela-jkt': { brand: 'Maison Margiela', name: 'Maison Margiela', price: 35100, watermark: 'MM', category: 'camperas', images: ['img/mm-margiela-jkt-1.png','img/mm-margiela-jkt-2.png','img/mm-margiela-jkt-3.png'] },
    'comme-chico-jkt': { brand: 'Comme des Garcons', name: 'Comme chico', price: 35000, watermark: 'CDG', category: 'camperas', images: ['img/cdg-chico-jkt-1.png','img/cdg-chico-jkt-2.png','img/cdg-chico-jkt-3.png','img/cdg-chico-jkt-4.png','img/cdg-chico-jkt-5.png','img/cdg-chico-jkt-6.png','img/cdg-chico-jkt-7.png'], hasDiseno: true, disenos: [{ name: 'Rojo', bg: '#e53935', border: 'none' }, { name: 'Negro', bg: '#1a1a1a', border: 'none' }] },
    'acne-studio-jkt': { brand: 'Acne Studios', name: 'Acne Studios Stockholm', price: 35200, watermark: 'ACN', category: 'camperas', images: ['img/acn-studio-jkt-1.png','img/acn-studio-jkt-2.png','img/acn-studio-jkt-3.png'] },
    'essentials-blanco-jkt': { brand: 'Essentials', name: 'Essentials blanco', price: 35500, watermark: 'ESS', category: 'camperas', images: ['img/ess-blan-jkt-1.png','img/ess-blan-jkt-2.png','img/ess-blan-jkt-3.png','img/ess-blan-jkt-4.png'], hasEspalda: true, espaldas: [{ name: 'Sin', add: 0 }, { name: 'Con', add: 2500 }] },
    'essentials-negro-jkt': { brand: 'Essentials', name: 'Essentials negro', price: 35500, watermark: 'ESS', category: 'camperas', images: ['img/ess-neg-jkt-1.png','img/ess-neg-jkt-2.png','img/ess-neg-jkt-3.png','img/ess-neg-jkt-4.png','img/ess-neg-jkt-5.png'], hasEspalda: true, espaldas: [{ name: 'Sin', add: 0 }, { name: 'Con', add: 2500 }] },
    'bapesta-jkt': { brand: 'Bape', name: 'Bapesta', price: 35000, watermark: 'BPE', category: 'camperas', images: ['img/bap-jkt-1.png','img/bap-jkt-2.png','img/bap-jkt-3.png'] },
    'corteiz-trasparente-jkt': { brand: 'Corteiz', name: 'Corteiz trasparente', price: 35800, watermark: 'CTZ', category: 'camperas', images: ['img/ctz-tras-jkt-1.png','img/ctz-tras-jkt-2.png','img/ctz-tras-jkt-3.png'] },
    'essentials-blanco-pant': { brand: 'Essentials', name: 'Essentials blanco', price: 30500, watermark: 'ESS', category: 'pantalones', images: ['img/ess-blan-pant-1.png','img/ess-blan-pant-2.png','img/ess-blan-pant-3.png'] },
    'essentials-negro-pant': { brand: 'Essentials', name: 'Essentials negro', price: 30500, watermark: 'ESS', category: 'pantalones', images: ['img/ess-neg-pant-1.png','img/ess-neg-pant-2.png','img/ess-neg-pant-3.png'] },
    'maison-margiela-pant': { brand: 'Maison Margiela', name: 'Maison Margiela', price: 30000, watermark: 'MM', category: 'pantalones', images: ['img/mm-margiela-pant-1.png','img/mm-margiela-pant-2.png','img/mm-margiela-pant-3.png'] },
    'acne-stockholm-pant': { brand: 'Acne Studios', name: 'Acne Studios Stockholm', price: 30200, watermark: 'ACN', category: 'pantalones', images: ['img/acn-stockholm-pant-1.png','img/acn-stockholm-pant-2.png'] },
    'comme-rojo-pant': { brand: 'Comme des Garcons', name: 'Comme des Garcons rojo', price: 30500, watermark: 'CDG', category: 'pantalones', images: ['img/cdg-rojo-pant-1.png','img/cdg-rojo-pant-2.png','img/cdg-rojo-pant-3.png','img/cdg-rojo-pant-4.png'] },
    'comme-negro-pant': { brand: 'Comme des Garcons', name: 'Comme des Garcons negro', price: 30500, watermark: 'CDG', category: 'pantalones', images: ['img/cdg-negro-pant-1.png','img/cdg-negro-pant-2.png','img/cdg-negro-pant-3.png'] },
    'dog-negro-pant': { brand: 'Dog Running', name: 'Dog Running negro', price: 30000, watermark: 'DR', category: 'pantalones', images: ['img/dog-negro-pant-1.png','img/dog-negro-pant-2.png','img/dog-negro-pant-3.png'] },
    'dog-blanco-pant': { brand: 'Dog Running', name: 'Dog Running blanco', price: 30000, watermark: 'DR', category: 'pantalones', images: ['img/dog-blanco-pant-1.png','img/dog-blanco-pant-2.png','img/dog-blanco-pant-3.png'] },
    'dog-amarillo-pant': { brand: 'Dog Running', name: 'Dog Running amarillo', price: 30000, watermark: 'DR', category: 'pantalones', images: ['img/dog-amarillo-pant-1.png','img/dog-amarillo-pant-2.png','img/dog-amarillo-pant-3.png','img/dog-amarillo-pant-4.png'] },
    'bapesta-pant': { brand: 'Bape', name: 'Bapesta', price: 30000, watermark: 'BPE', category: 'pantalones', images: ['img/bap-pant-1.png','img/bap-pant-2.png','img/bap-pant-3.png'] },
    'corteiz-trasparente-pant': { brand: 'Corteiz', name: 'Corteiz trasparente', price: 30500, watermark: 'CTZ', category: 'pantalones', images: ['img/ctz-tras-pant-1.png','img/ctz-tras-pant-2.png','img/ctz-tras-pant-3.png'] },
  // Bermudas
    'bermuda-negra': { brand: 'Bermudas', name: 'Bermuda negra', price: 35000, watermark: 'BRM', category: 'bermudas', noColors: true, sizes: ['38', '40', '42', '44', '46', '48'], outOfStock: ['38', '40', '42', '48'], images: ['img/berm-neg-1.png','img/berm-neg-2.png'] },
    'bermuda-oxido': { brand: 'Bermudas', name: 'Bermuda oxido', price: 35000, watermark: 'BRM', category: 'bermudas', noColors: true, sizes: ['38', '40', '42', '44', '46', '48'], outOfStock: ['38', '40', '42', '44', '46', '48'], images: ['img/berm-oxi-1.png','img/berm-oxi-2.png'] },
    'bermuda-blanca': { brand: 'Bermudas', name: 'Bermuda blanca', price: 35000, watermark: 'BRM', category: 'bermudas', noColors: true, sizes: ['38', '40', '42', '44', '46', '48'], outOfStock: ['38', '40', '42', '44', '46', '48'], images: ['img/berm-bla-1.png','img/berm-bla-2.png'] },
    'bermuda-spider': { brand: 'Bermudas', name: 'Bermuda spider', price: 30000, watermark: 'BRM', category: 'bermudas', noColors: true, sizes: ['38', '40', '42', '44', '46', '48'], outOfStock: ['38', '40', '42', '44', '48'], images: ['img/berm-spi-1.png','img/berm-spi-2.png'] },
    'bermuda-seven': { brand: 'Bermudas', name: 'Bermuda seven', price: 30000, watermark: 'BRM', category: 'bermudas', noColors: true, sizes: ['38', '40', '42', '44', '46', '48'], outOfStock: ['38', '40', '42', '46', '48'], images: ['img/berm-sev-1.png','img/berm-sev-2.png'] },
    'bermuda-evisu-original': { brand: 'Bermudas', name: 'Bermuda Evisu original', price: 60000, watermark: 'BRM', category: 'bermudas', noColors: true, sizes: ['36', '38', '40', '42', '44', '46', '48'], outOfStock: ['38', '40', '42', '44', '46', '48'], images: ['img/berm-evi-1.png','img/berm-evi-2.png'] },
    'bermuda-gastada': { brand: 'Bermudas', name: 'Bermuda gastada', price: 35000, watermark: 'BRM', category: 'bermudas', noColors: true, sizes: ['38', '40', '42', '44', '46', '48'], outOfStock: ['38', '40', '42', '44', '46', '48'], images: ['img/berm-gas-1.png','img/berm-gas-2.png'] },
    'bermuda-azul': { brand: 'Bermudas', name: 'Bermuda azul', price: 35000, watermark: 'BRM', category: 'bermudas', noColors: true, sizes: ['38', '40', '42', '44', '46', '48'], outOfStock: ['38', '40', '48'], images: ['img/berm-azul-1.png','img/berm-azul-2.png'] },
    'bermuda-azul-lavado': { brand: 'Bermudas', name: 'Bermuda azul lavado', price: 35000, watermark: 'BRM', category: 'bermudas', noColors: true, sizes: ['38', '40', '42', '44', '46', '48'], outOfStock: ['38', '42', '48'], images: ['img/berm-azul-lav-1.png','img/berm-azul-lav-2.png'] },
    'bermuda-skeleton': { brand: 'Bermudas', name: 'Bermuda skeleton', price: 30000, watermark: 'BRM', category: 'bermudas', noColors: true, sizes: ['38', '40', '42', '44', '46', '48'], outOfStock: ['38', '40', '42', '48'], images: ['img/berm-skel-1.png','img/berm-skel-2.png'] },
    'bermuda-chrome': { brand: 'Bermudas', name: 'Bermuda chrome', price: 30000, watermark: 'BRM', category: 'bermudas', noColors: true, sizes: ['38', '40', '42', '44', '46', '48'], outOfStock: ['38', '40', '42', '44', '48'], images: ['img/berm-chr-1.png','img/berm-chr-2.png'] },
    'bermuda-berserk': { brand: 'Bermudas', name: 'Bermuda berserk', price: 30000, watermark: 'BRM', category: 'bermudas', noColors: true, sizes: ['38', '40', '42', '44', '46', '48'], outOfStock: ['38', '40', '42', '44', '48'], images: ['img/berm-bers-1.png','img/berm-bers-2.png'] },
    'bermuda-snake': { brand: 'Bermudas', name: 'Bermuda snake', price: 30000, watermark: 'BRM', category: 'bermudas', noColors: true, sizes: ['38', '40', '42', '44', '46', '48'], outOfStock: ['38', '40', '42', '44', '48'], images: ['img/berm-snk-1.png','img/berm-snk-2.png'] }
  };

  const colorSets = {
    remeras: [
      { name: 'Negro', bg: '#1a1a1a', border: '1px solid #555' },
      { name: 'Blanco', bg: '#f5f5f5', border: '1px solid #333' },
      { name: 'Rojo', bg: '#e53935', border: 'none' },
      { name: 'Azul', bg: '#1e88e5', border: 'none' }
    ],
    pantalones: [
      { name: 'Negro', bg: '#1a1a1a', border: '1px solid #555' },
      { name: 'Gris', bg: '#888', border: 'none' },
      { name: 'Rosa Bebé', bg: '#f8bbd0', border: 'none' }
    ],
    camperas: [
      { name: 'Negro', bg: '#1a1a1a', border: '1px solid #555' },
      { name: 'Blanco', bg: '#f5f5f5', border: '1px solid #333' },
      { name: 'Gris', bg: '#888', border: 'none' },
      { name: 'Rosa Bebé', bg: '#f8bbd0', border: 'none' },
      { name: 'Rojo', bg: '#e53935', border: 'none' }
    ],
    shorts: [
      { name: 'Negro', bg: '#1a1a1a', border: '1px solid #555' },
      { name: 'Gris', bg: '#888', border: 'none' },
      { name: 'Rojo', bg: '#e53935', border: 'none' },
      { name: 'Rosado', bg: '#f8bbd0', border: 'none' }
    ]
  };

  const colorSelectorContainer = document.querySelector('.color-selector');

  const CORTE_ADD_PRESET = 7500;

  // Corte de remera.
  const CORTES_REMERA = [
    { name: 'Regular', add: 1500 },
    { name: 'Boxy', add: 2500 },
    { name: 'Oversize', add: 3000 },
    { name: 'Musculosa', add: 0 }
  ];

  // Talles sin stock segun el color elegido (y el corte, en shorts/remeras).
  const STOCK_RULES = {
    remeras: {
      'Negro': [],
      'Blanco': [],
      'Azul': ['L', 'XL'],
      'Rojo': [],
      'Regular': {
        'Negro': [],
        'Blanco': [],
        'Azul': ['M', 'L', 'XL'],
        'Rojo': []
      },
      'Musculosa': {
        'Negro': ['S'],
        'Blanco': ['S']
      }
    },
    basicos: {
      'Normal': {
        'Negro': ['S', 'M'],
        'Gris': ['S', 'M'],
        'Rojo': []
      },
      '3/4': {
        'Negro': [],
        'Gris': [],
        'Rosado': [],
        'Rojo': ['S', 'M', 'XXL']
      }
    },
    camperas: {
      'Gris': [],
      'Blanco': ['2', '3', '4'],
      'Rojo': []
    },
    shorts: {
      'Normal': {
        'Negro': ['1', '2', '5'],
        'Gris': ['1'],
        'Rojo': ['1', '2', '3']
      },
      '3/4': {
        'Negro': ['1'],
        'Gris': ['1'],
        'Rosado': ['1'],
        'Rojo': ['1', '2']
      }
    }
  };

  // Colores disponibles segun el corte elegido.
  // Normal: Negro y Gris. 3/4: suma Rojo y Rosado.
  const CORTE_COLOR_RULES = {
    'Normal': ['Negro', 'Gris'],
    '3/4': ['Negro', 'Gris', 'Rojo', 'Rosado']
  };

  function getCorteOptions(product) {
    const add34 = (product && typeof product.price3_4 === 'number')
      ? product.price3_4 - product.price
      : CORTE_ADD_PRESET;
    return [{ name: 'Normal', add: 0 }, { name: '3/4', add: add34 }];
  }

  // null = sin restricciones para ese corte
  function getAvailableColorsForCorte(product, corteName) {
    if (!product || product.noColors) return null;
    if (!corteName) return null;
    if (!Array.isArray(product.colors) && product.category !== 'shorts') return null;
    return CORTE_COLOR_RULES[corteName] || null;
  }

  // Marca como no disponibles los colores que el corte no permite y,
  // si el color activo quedo fuera, selecciona el primero disponible.
  function applyCorteColorAvailability(product, corteName) {
    const cont = document.querySelector('.color-selector');
    if (!cont) return;
    const btns = Array.from(cont.querySelectorAll('.color-btn'));
    if (!btns.length) return;
    let allowed = getAvailableColorsForCorte(product, corteName);

    btns.forEach(b => {
      b.classList.remove('color-btn--disabled');
      b.disabled = false;
      b.setAttribute('aria-disabled', 'false');
      b.title = b.dataset.color;
    });

    if (allowed && Array.isArray(allowed)) {
      btns.forEach(b => {
        const ok = allowed.indexOf(b.dataset.color) !== -1;
        b.classList.toggle('color-btn--disabled', !ok);
        b.disabled = !ok;
        b.setAttribute('aria-disabled', ok ? 'false' : 'true');
        if (!ok) b.title = b.dataset.color + ' no disponible en corte ' + corteName;
        else b.title = b.dataset.color;
      });
    }

    if (product && product.category === 'remeras') {
      if (['Boxy', 'Oversize', 'Musculosa'].indexOf(corteName) !== -1) {
        btns.forEach(b => {
          const c = b.dataset.color;
          if (c === 'Rojo' || c === 'Azul') {
            b.classList.add('color-btn--disabled');
            b.disabled = true;
            b.setAttribute('aria-disabled', 'true');
            b.title = c + ' no disponible en corte ' + corteName;
          }
        });
      }
      if (corteName === 'Regular') {
        // Todos los colores habilitados en corte Regular
      }
    }

    const active = cont.querySelector('.color-btn.active');
    if (active && active.classList.contains('color-btn--disabled')) {
      btns.forEach(b => b.classList.remove('active'));
      const first = btns.find(b => !b.classList.contains('color-btn--disabled'));
      if (first) first.classList.add('active');
    } else if (!active) {
      const first = btns.find(b => !b.classList.contains('color-btn--disabled'));
      if (first) first.classList.add('active');
    } else if (allowed && Array.isArray(allowed)) {
      if (allowed.indexOf(active.dataset.color) === -1) {
        btns.forEach(b => b.classList.remove('active'));
        const first = btns.find(b => !b.classList.contains('color-btn--disabled'));
        if (first) first.classList.add('active');
      }
    }
  }

  function getColors(product) {
    if (!product) return colorSets.remeras;
    if (product.noColors) return [];
    if (Array.isArray(product.colors) && product.colors.length) return product.colors;
    return colorSets[product.category] || colorSets.remeras;
  }

  function getCortes(product) {
    if (!product) return null;
    if (product.noCorte) return null;
    if (Array.isArray(product.cortes) && product.cortes.length) return product.cortes;
    if (product.hasCorte) return getCorteOptions(product);
    if (product.category === 'shorts') return getCorteOptions(product);
    if (product.category === 'remeras') return CORTES_REMERA;
    return null;
  }

  function getSizes(product) {
    if (!product) return sizeSets.remeras;
    if (Array.isArray(product.sizes) && product.sizes.length) return product.sizes;
    return sizeSets[product.category] || sizeSets.remeras;
  }

  function isProductFullyOutOfStock(data) {
    if (!data || !data.outOfStock) return false;
    const sizes = getSizes(data);
    return sizes.every(s => data.outOfStock.includes(s));
  }

  let currentModalProduct = null;
  let modalQty = 1;
  const modalQtyValue = document.getElementById('modalQtyValue');
  const modalQtyMinus = document.querySelector('#modalQtySelector .qty-minus');
  const modalQtyPlus = document.querySelector('#modalQtySelector .qty-plus');

  function updateModalPrice() {
    const data = currentModalProduct;
    if (!data || !modalPrice) return;
    let price = data.price;
    const activeEspalda = document.querySelector('.espalda-selector .diseno-btn.active');
    const activeManga = document.querySelector('.mangas-selector .diseno-btn.active');
    const activeParteBaja = document.querySelector('.parte-baja-selector .diseno-btn.active');
    const activeCorte = document.querySelector('.corte-selector .diseno-btn.active');
    if (activeCorte && activeCorte.dataset.corte === 'Musculosa' && data.category === 'remeras') {
      price = 18000;
    }
    if (activeEspalda) price += parseInt(activeEspalda.dataset.add || 0);
    if (activeManga) price += parseInt(activeManga.dataset.add || 0);
    if (activeParteBaja) price += parseInt(activeParteBaja.dataset.add || 0);
    if (activeCorte && !(activeCorte.dataset.corte === 'Musculosa' && data.category === 'remeras')) {
      const corteAdd = parseInt(activeCorte.dataset.add || 0);
      if (!(data.corteRegularIncluded && activeCorte.dataset.corte === 'Regular')) {
        price += corteAdd;
      }
    }

    const percent = getDiscountPercent(data.category);
    if (percent) {
      const extras = price - data.price;
      const salePrice = getDiscountedPrice(data.price, data.category) + extras;
      if (modalOldPrice) {
        modalOldPrice.textContent = '$' + price.toLocaleString('es-AR');
        modalOldPrice.style.display = '';
      }
      if (modalDiscountBadge) {
        modalDiscountBadge.textContent = '-' + percent + '%';
        modalDiscountBadge.style.display = '';
      }
      if (modalPricing) modalPricing.classList.add('product-modal__pricing--sale');
      modalPrice.textContent = '$' + salePrice.toLocaleString('es-AR');
    } else {
      if (modalOldPrice) modalOldPrice.style.display = 'none';
      if (modalDiscountBadge) modalDiscountBadge.style.display = 'none';
      if (modalPricing) modalPricing.classList.remove('product-modal__pricing--sale');
      modalPrice.textContent = '$' + price.toLocaleString('es-AR');
    }
  }

  document.querySelectorAll('.product-card__quick-view').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const productId = btn.dataset.product;
      const data = productData[productId];
      if (!data) return;

      currentModalProduct = data;
      modalBrandWatermark.textContent = data.watermark;
      modalBrand.textContent = data.brand;
      modalName.textContent = data.name;
      modalPrice.textContent = '$' + getDiscountedPrice(data.price, data.category).toLocaleString('es-AR');

      const modalImg = document.getElementById('modalCarouselImg');
      const modalDotsEl = document.getElementById('modalDots');
      const arrowL = document.getElementById('modalArrowLeft');
      const arrowR = document.getElementById('modalArrowRight');
      const placeholder = document.getElementById('modalPlaceholder');

      function applyImageStyles(pid, idx) {
        const d = productData[pid];
        modalImg.style.objectPosition = 'center';
        if (d && d.category === 'pantalones') {
          modalImg.style.objectFit = 'cover';
          modalImg.style.background = 'none';
        } else if (pid === 'gorra-chrome-hearts') {
          modalImg.style.objectFit = 'contain';
          modalImg.style.background = 'transparent';
          modalImg.style.transform = 'scale(0.8)';
        } else {
          modalImg.style.objectFit = 'contain';
          modalImg.style.background = 'transparent';
          modalImg.style.transform = 'scale(1)';
        }
      }

      if (data.images && data.images.length > 0) {
        let modalIdx = 0;
        modalImg.src = data.images[0];
        modalImg.style.display = 'block';
        placeholder.style.display = 'none';
        arrowL.style.display = 'flex';
        arrowR.style.display = 'flex';
        modalDotsEl.innerHTML = '';
        applyImageStyles(productId, 0);
        data.images.forEach((_, i) => {
          const dot = document.createElement('button');
          dot.className = 'carousel__dot' + (i === 0 ? ' active' : '');
          dot.addEventListener('click', () => {
            modalIdx = i;
            modalImg.src = data.images[i];
            modalDotsEl.querySelectorAll('.carousel__dot').forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
            applyImageStyles(productId, i);
          });
          modalDotsEl.appendChild(dot);
        });
        modalImg.onerror = function() {
          modalImg.style.display = 'none';
          placeholder.style.display = 'flex';
        };
        modalImg.onload = function() {
          modalImg.style.display = 'block';
          placeholder.style.display = 'none';
        };
        const updateModalImg = (idx) => {
          modalIdx = idx;
          modalImg.src = data.images[idx];
          modalImg.style.display = 'block';
          placeholder.style.display = 'none';
          modalDotsEl.querySelectorAll('.carousel__dot').forEach((d, i) => d.classList.toggle('active', i === idx));
          applyImageStyles(productId, idx);
        };
        arrowL.onclick = () => updateModalImg((modalIdx - 1 + data.images.length) % data.images.length);
        arrowR.onclick = () => updateModalImg((modalIdx + 1) % data.images.length);
      } else {
        modalImg.style.display = 'none';
        placeholder.style.display = 'flex';
        arrowL.style.display = 'none';
        arrowR.style.display = 'none';
        modalDotsEl.innerHTML = '';
      }

      renderSizeButtons(data.category, data);

      const colorSelectorParent = colorSelectorContainer.closest('.product-modal__selector');

      const hasOwnColors = Array.isArray(data.colors) && data.colors.length > 0;
      if ((data.brand === 'Drop 04' && !hasOwnColors) || data.noColors) {
        if (colorSelectorParent) colorSelectorParent.style.display = 'none';
        colorSelectorContainer.innerHTML = '';
      } else {
        if (colorSelectorParent) colorSelectorParent.style.display = '';
        const colors = getColors(data);
        colorSelectorContainer.innerHTML = '';
          colors.forEach((c, i) => {
            const cbtn = document.createElement('button');
            cbtn.type = 'button';
            cbtn.className = 'color-btn' + (i === 0 ? ' active' : '');
            cbtn.dataset.color = c.name;
            cbtn.style.background = c.bg;
            if (c.border !== 'none') cbtn.style.border = c.border;
            cbtn.setAttribute('aria-label', c.name);
            cbtn.setAttribute('title', c.name);
            colorSelectorContainer.appendChild(cbtn);
          });

        colorSelectorContainer.querySelectorAll('.color-btn').forEach(cbtn => {
          cbtn.addEventListener('click', () => {
            if (cbtn.classList.contains('color-btn--disabled')) return;
            colorSelectorContainer.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
            cbtn.classList.add('active');
            renderSizeButtons(data.category, data, true);
          });
        });
      }

      renderSizeButtons(data.category, data);

      const disenoSelector = document.getElementById('disenoSelector');
      const disenoContainer = document.querySelector('.diseno-selector');
      if (data.hasDiseno && disenoSelector && disenoContainer) {
        disenoSelector.style.display = 'block';
        disenoContainer.innerHTML = '';
        const disenos = data.disenos || [
          { name: 'Negro', bg: '#1a1a1a', border: 'none' },
          { name: 'Celeste', bg: '#64b5f6', border: 'none' }
        ];
        disenos.forEach((d, i) => {
          const dbtn = document.createElement('button');
          dbtn.className = 'diseno-btn' + (i === 0 ? ' active' : '');
          dbtn.dataset.diseno = d.name;
          dbtn.innerHTML = '<span class="diseno-btn__swatch" style="background:' + d.bg + '"></span>' + d.name;
          dbtn.setAttribute('aria-label', d.name);
          disenoContainer.appendChild(dbtn);
        });
        disenoContainer.querySelectorAll('.diseno-btn').forEach(dbtn => {
          dbtn.addEventListener('click', () => {
            disenoContainer.querySelectorAll('.diseno-btn').forEach(b => b.classList.remove('active'));
            dbtn.classList.add('active');
            updateModalPrice();
          });
        });
      } else if (disenoSelector) {
        disenoSelector.style.display = 'none';
        if (disenoContainer) disenoContainer.innerHTML = '';
      }

      const marcaSelector = document.getElementById('marcaSelector');
      const marcaContainer = document.querySelector('.marca-selector');
      if (data.hasMarca && marcaSelector && marcaContainer) {
        marcaSelector.style.display = 'block';
        marcaContainer.innerHTML = '';
        const marcas = data.marcas || ['Nike', 'Adidas'];
        const marcasOutOfStock = data.marcasOutOfStock || [];
        let marcaActiveSet = false;
        marcas.forEach((m) => {
          const marcaName = typeof m === 'string' ? m : m.name;
          const isOutOfStock = marcasOutOfStock.indexOf(marcaName) !== -1;
          const mbtn = document.createElement('button');
          mbtn.type = 'button';
          mbtn.className = 'diseno-btn'
            + (!isOutOfStock && !marcaActiveSet ? ' active' : '')
            + (isOutOfStock ? ' diseno-btn--disabled' : '');
          mbtn.dataset.marca = marcaName;
          mbtn.textContent = marcaName + (isOutOfStock ? ' (sin stock)' : '');
          mbtn.disabled = isOutOfStock;
          if (isOutOfStock) mbtn.title = marcaName + ' sin stock';
          if (!isOutOfStock) marcaActiveSet = true;
          marcaContainer.appendChild(mbtn);
        });
        marcaContainer.querySelectorAll('.diseno-btn').forEach(mbtn => {
          mbtn.addEventListener('click', () => {
            if (mbtn.classList.contains('diseno-btn--disabled')) return;
            marcaContainer.querySelectorAll('.diseno-btn').forEach(b => b.classList.remove('active'));
            mbtn.classList.add('active');
          });
        });
      } else if (marcaSelector) {
        marcaSelector.style.display = 'none';
        if (marcaContainer) marcaContainer.innerHTML = '';
      }

      const espaldaSelector = document.getElementById('espaldaSelector');
      const espaldaContainer = document.querySelector('.espalda-selector');
      if (data.hasEspalda && espaldaSelector && espaldaContainer) {
        espaldaSelector.style.display = 'block';
        espaldaContainer.innerHTML = '';
        const espaldas = data.espaldas || [{ name: 'Sin', add: 0 }];
        espaldas.forEach((e, i) => {
          const ebtn = document.createElement('button');
          ebtn.className = 'diseno-btn' + (i === 0 ? ' active' : '');
          ebtn.dataset.espalda = e.name;
          ebtn.dataset.add = e.add;
          ebtn.textContent = e.name;
          espaldaContainer.appendChild(ebtn);
        });
        espaldaContainer.querySelectorAll('.diseno-btn').forEach(ebtn => {
          ebtn.addEventListener('click', () => {
            espaldaContainer.querySelectorAll('.diseno-btn').forEach(b => b.classList.remove('active'));
            ebtn.classList.add('active');
            const notice = document.getElementById('espaldaNotice');
            if (notice) {
              notice.classList.remove('visible');
            }
            if (data.hasDisenoColor && typeof updateDisenoColorVisibility === 'function') {
              updateDisenoColorVisibility();
            }
            updateModalPrice();
          });
        });
      } else if (espaldaSelector) {
        espaldaSelector.style.display = 'none';
        if (espaldaContainer) espaldaContainer.innerHTML = '';
      }

      const pechoSelector = document.getElementById('pechoSelector');
      const pechoContainer = document.querySelector('.pecho-selector');
      if (data.hasPecho && pechoSelector && pechoContainer) {
        pechoSelector.style.display = 'block';
        pechoContainer.innerHTML = '';
        const pechos = data.pechos || [{ name: 'Sin', add: 0 }];
        pechos.forEach((p, i) => {
          const pbtn = document.createElement('button');
          pbtn.className = 'diseno-btn' + (i === 0 ? ' active' : '');
          pbtn.dataset.pecho = p.name;
          pbtn.dataset.add = p.add;
          pbtn.textContent = p.name;
          pechoContainer.appendChild(pbtn);
        });
        pechoContainer.querySelectorAll('.diseno-btn').forEach(pbtn => {
          pbtn.addEventListener('click', () => {
            pechoContainer.querySelectorAll('.diseno-btn').forEach(b => b.classList.remove('active'));
            pbtn.classList.add('active');
            if (data.hasDisenoColor && typeof updateDisenoColorVisibility === 'function') {
              updateDisenoColorVisibility();
            }
            updateModalPrice();
          });
        });
      } else if (pechoSelector) {
        pechoSelector.style.display = 'none';
        if (pechoContainer) pechoContainer.innerHTML = '';
      }

      const disenoColorSelector = document.getElementById('disenoColorSelector');
      const disenoColorContainer = document.querySelector('.diseno-color-selector');
      if (data.hasDisenoColor && disenoColorSelector && disenoColorContainer) {
        disenoColorContainer.innerHTML = '';
        const disenoColors = data.disenoColors || [{ name: 'Negro', bg: '#1a1a1a', border: 'none' }, { name: 'Blanco', bg: '#ffffff', border: '#ccc' }];
        disenoColors.forEach((c, i) => {
          const cbtn = document.createElement('button');
          cbtn.className = 'diseno-btn' + (i === 0 ? ' active' : '');
          cbtn.dataset.disenoColor = c.name;
          cbtn.innerHTML = '<span class="diseno-btn__swatch" style="background:' + c.bg + '"></span>' + c.name;
          cbtn.setAttribute('aria-label', c.name);
          disenoColorContainer.appendChild(cbtn);
        });
        disenoColorContainer.querySelectorAll('.diseno-btn').forEach(cbtn => {
          cbtn.addEventListener('click', () => {
            disenoColorContainer.querySelectorAll('.diseno-btn').forEach(b => b.classList.remove('active'));
            cbtn.classList.add('active');
          });
        });
        window.updateDisenoColorVisibility = function () {
          const hasEspaldaSelector = espaldaSelector && espaldaSelector.style.display !== 'none';
          const hasPechoSelector = pechoSelector && pechoSelector.style.display !== 'none';
          const espaldaActive = document.querySelector('.espalda-selector .diseno-btn.active');
          const pechoActive = document.querySelector('.pecho-selector .diseno-btn.active');
          const show =
            (!hasEspaldaSelector && !hasPechoSelector) ||
            (espaldaActive && espaldaActive.dataset.espalda === 'Con') ||
            (pechoActive && pechoActive.dataset.pecho === 'Con');
          disenoColorSelector.style.display = show ? 'block' : 'none';
        };
        window.updateDisenoColorVisibility();
      } else if (disenoColorSelector) {
        disenoColorSelector.style.display = 'none';
        if (disenoColorContainer) disenoColorContainer.innerHTML = '';
      }

      const mangasSelector = document.getElementById('mangasSelector');
      const mangasContainer = document.querySelector('.mangas-selector');
      if (data.hasMangas && mangasSelector && mangasContainer) {
        mangasSelector.style.display = 'block';
        mangasContainer.innerHTML = '';
        const mangas = data.mangas || [{ name: 'Sin', add: 0 }];
        mangas.forEach((m, i) => {
          const mbtn = document.createElement('button');
          mbtn.className = 'diseno-btn' + (i === 0 ? ' active' : '');
          mbtn.dataset.manga = m.name;
          mbtn.dataset.add = m.add;
          mbtn.textContent = m.name;
          mangasContainer.appendChild(mbtn);
        });
        mangasContainer.querySelectorAll('.diseno-btn').forEach(mbtn => {
          mbtn.addEventListener('click', () => {
            mangasContainer.querySelectorAll('.diseno-btn').forEach(b => b.classList.remove('active'));
            mbtn.classList.add('active');
            const notice = document.getElementById('mangasNotice');
            if (notice) {
              notice.classList.remove('visible');
            }
            updateModalPrice();
          });
        });
      } else if (mangasSelector) {
        mangasSelector.style.display = 'none';
        if (mangasContainer) mangasContainer.innerHTML = '';
      }

      const parteBajaSelector = document.getElementById('parteBajaSelector');
      const parteBajaContainer = document.querySelector('.parte-baja-selector');
      if (data.hasParteBaja && parteBajaSelector && parteBajaContainer) {
        parteBajaSelector.style.display = 'block';
        parteBajaContainer.innerHTML = '';
        const partesBajas = data.parteBajas || [{ name: 'Sin', add: 0 }];
        partesBajas.forEach((p, i) => {
          const pbtn = document.createElement('button');
          pbtn.className = 'diseno-btn' + (i === 0 ? ' active' : '');
          pbtn.dataset.partebaja = p.name;
          pbtn.dataset.add = p.add;
          pbtn.textContent = p.name;
          parteBajaContainer.appendChild(pbtn);
        });
        const pbNotice = document.getElementById('parteBajaNotice');
        if (pbNotice) pbNotice.classList.remove('visible');
        parteBajaContainer.querySelectorAll('.diseno-btn').forEach(pbtn => {
          pbtn.addEventListener('click', () => {
            parteBajaContainer.querySelectorAll('.diseno-btn').forEach(b => b.classList.remove('active'));
            pbtn.classList.add('active');
            const notice = document.getElementById('parteBajaNotice');
            if (notice) {
              notice.classList.remove('visible');
            }
            updateModalPrice();
          });
        });
      } else if (parteBajaSelector) {
        parteBajaSelector.style.display = 'none';
        if (parteBajaContainer) parteBajaContainer.innerHTML = '';
      }

      const corteSelector = document.getElementById('corteSelector');
      const corteContainer = document.querySelector('.corte-selector');
      const cortes = getCortes(data);
      if (cortes && corteSelector && corteContainer) {
        corteSelector.style.display = 'block';
        corteContainer.innerHTML = '';
        cortes.forEach((c, i) => {
          const cbtn = document.createElement('button');
          cbtn.type = 'button';
          cbtn.className = 'diseno-btn' + (i === 0 ? ' active' : '');
          cbtn.dataset.corte = c.name;
          cbtn.dataset.add = c.add;
          cbtn.textContent = c.name;
          if (c.outOfStock) {
            cbtn.classList.add('diseno-btn--disabled');
            cbtn.classList.remove('active');
            cbtn.disabled = true;
            cbtn.setAttribute('aria-disabled', 'true');
            cbtn.title = c.name + ' sin stock';
          }
          corteContainer.appendChild(cbtn);
        });
        const corteNotice = document.getElementById('corteNotice');
        if (corteNotice) {
          corteNotice.classList.remove('visible');
        }
        corteContainer.querySelectorAll('.diseno-btn').forEach(cbtn => {
          cbtn.addEventListener('click', () => {
            if (cbtn.classList.contains('diseno-btn--disabled')) return;
            corteContainer.querySelectorAll('.diseno-btn').forEach(b => b.classList.remove('active'));
            cbtn.classList.add('active');
            const notice = document.getElementById('corteNotice');
            if (notice) notice.classList.remove('visible');
            applyCorteColorAvailability(data, cbtn.dataset.corte);
            renderSizeButtons(data.category, data, true);
            updateModalPrice();
          });
        });
        applyCorteColorAvailability(data, cortes[0].name);
        renderSizeButtons(data.category, data);
      } else if (corteSelector) {
        corteSelector.style.display = 'none';
        if (corteContainer) corteContainer.innerHTML = '';
      }

      updateModalPrice();

      const talleSelectorEl = document.getElementById('talleSelector');
      if (talleSelectorEl) {
        talleSelectorEl.style.display = data.noSize ? 'none' : '';
      }

      const qtySelectorModal = document.querySelector('.modal-qty');
      if (qtySelectorModal) {
        if (data.category === 'gorras') {
          qtySelectorModal.style.display = 'none';
        } else {
          qtySelectorModal.style.display = '';
        }
      }

      modalQty = 1;
      if (modalQtyValue) modalQtyValue.textContent = '1';

      productModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      dropsSection.style.overflow = 'hidden';
    });
  });

  if (modalQtyMinus) {
    modalQtyMinus.addEventListener('click', () => {
      if (modalQty > 1) {
        modalQty--;
        if (modalQtyValue) modalQtyValue.textContent = modalQty;
      }
    });
  }

  if (modalQtyPlus) {
    modalQtyPlus.addEventListener('click', () => {
      modalQty++;
      if (modalQtyValue) modalQtyValue.textContent = modalQty;
    });
  }

  function closeProductModal() {
    productModal.classList.remove('active');
    document.body.style.overflow = '';
    dropsSection.style.overflow = '';
  }

  productModalOverlay.addEventListener('click', closeProductModal);
  productModalClose.addEventListener('click', closeProductModal);

  const sizeSets = {
    remeras: ['S', 'M', 'L', 'XL'],
    pantalones: ['2', '3', '4'],
    camperas: ['2', '3', '4'],
    shorts: ['1', '2', '3', '4', '5'],
    bermudas: ['36', '38', '40', '42', '44', '46', '48'],
    basicos: ['S', 'M', 'L', 'XL'],
    gorras: ['Único'],
    medias: ['Único']
  };

  document.querySelectorAll('.product-card').forEach(card => {
    const btn = card.querySelector('.product-card__quick-view');
    if (!btn) return;
    const data = productData[btn.dataset.product];
    if (data && isProductFullyOutOfStock(data)) {
      card.classList.add('product-card--sold-out');
      btn.textContent = 'Sin stock';
      btn.disabled = true;
    }
  });

  document.querySelectorAll('.product-card__quick-view').forEach(btn => {
    const data = productData[btn.dataset.product];
    const percent = data ? getDiscountPercent(data.category) : 0;
    if (!percent) return;
    const info = btn.closest('.product-card__info');
    const pricing = info ? info.querySelector('.product-card__pricing') : null;
    if (!pricing) return;
    const salePrice = getDiscountedPrice(data.price, data.category);
    pricing.classList.add('product-card__pricing--sale');
    pricing.innerHTML = '<span class="product-card__price product-card__price--old">$' + data.price.toLocaleString('es-AR') + '</span>'
      + '<span class="product-card__price">$' + salePrice.toLocaleString('es-AR') + '</span>'
      + '<span class="product-card__discount-badge">-' + percent + '%</span>';
  });

  const sizeSelector = document.querySelector('.size-selector');

  function getUnavailableSizes(product, colorName, corteName) {
    const unavailable = [...((product && product.outOfStock) || [])];
    const rules = (product && product.stockRules) || STOCK_RULES[product && product.category] || ((product && product.hasCorte) ? STOCK_RULES.shorts : null);
    if (rules) {
      const colorRule = colorName && rules[colorName];
      if (Array.isArray(colorRule)) unavailable.push(...colorRule);
      if (colorName && rules[corteName] && Array.isArray(rules[corteName][colorName])) {
        unavailable.push(...rules[corteName][colorName]);
      } else if (corteName && typeof rules[corteName] === 'object' && !Array.isArray(rules[corteName])) {
        const rc = rules[corteName][colorName];
        if (Array.isArray(rc)) unavailable.push(...rc);
      }
    }
    if (product && product.stockByColor && colorName && Array.isArray(product.stockByColor[colorName])) {
      unavailable.push(...product.stockByColor[colorName]);
    }
    return [...new Set(unavailable)];
  }

  function renderSizeButtons(category, product, preserveSelection = false) {
    const sizes = (product && Array.isArray(product.sizes) && product.sizes.length)
      ? product.sizes
      : (sizeSets[category] || sizeSets.remeras);
    const activeColorBtn = document.querySelector('.color-btn.active');
    const activeCorteBtn = document.querySelector('.corte-selector .diseno-btn.active');
    const colorName = activeColorBtn ? activeColorBtn.dataset.color : (product && product.fixedColor);
    const corteName = activeCorteBtn ? activeCorteBtn.dataset.corte : null;
    const unavailable = getUnavailableSizes(product, colorName, corteName);
    const previousActiveBtn = preserveSelection ? sizeSelector.querySelector('.size-btn.active') : null;
    const previousSize = previousActiveBtn ? previousActiveBtn.dataset.size : null;
    let activeSet = false;
    sizeSelector.innerHTML = '';
    sizes.forEach((s, i) => {
      const btn = document.createElement('button');
      btn.className = 'size-btn';
      btn.dataset.size = s;
      btn.textContent = s;
      if (unavailable.indexOf(s) !== -1) {
        btn.className = 'size-btn size-btn--out-of-stock';
        btn.dataset.outOfStock = 'true';
        btn.disabled = true;
      } else if (!activeSet && (!preserveSelection || s === previousSize)) {
        btn.className = 'size-btn active';
        activeSet = true;
      }
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        sizeSelector.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
      sizeSelector.appendChild(btn);
    });
  }

  addToCartModalBtn.addEventListener('click', () => {
    if (currentModalProduct) {
      const activeSize = document.querySelector('.size-btn.active');
      const activeColor = document.querySelector('.color-btn.active');
      const activeDiseno = document.querySelector('.diseno-selector .diseno-btn.active');
      const activeEspalda = document.querySelector('.espalda-selector .diseno-btn.active');
      const activePecho = document.querySelector('.pecho-selector .diseno-btn.active');
      const activeManga = document.querySelector('.mangas-selector .diseno-btn.active');
      const activeDisenoColor = document.querySelector('.diseno-color-selector .diseno-btn.active');
      const activeParteBaja = document.querySelector('.parte-baja-selector .diseno-btn.active');
      const activeCorte = document.querySelector('.corte-selector .diseno-btn.active');
      const activeMarca = document.querySelector('.marca-selector .diseno-btn.active');
      const noSize = !!currentModalProduct.noSize;
      if (!activeSize && !noSize) {
        showToast('Sin stock en ese color y corte');
        return;
      }
      const talle = noSize || !activeSize ? '' : activeSize.dataset.size;
      let color = activeColor ? activeColor.dataset.color : (currentModalProduct.fixedColor || (currentModalProduct.noColors ? '' : 'Negro'));
      const marca = activeMarca ? activeMarca.dataset.marca : '';
      if (activeDiseno) {
        color = color + ' / ' + activeDiseno.dataset.diseno;
      }
      let espalda = '';
      let pecho = '';
      let manga = '';
      let parteBaja = '';
      let price = currentModalProduct.price;
      const isMusculosa = !!(activeCorte && activeCorte.dataset.corte === 'Musculosa' && currentModalProduct.category === 'remeras');
      if (isMusculosa) {
        price = 18000;
      }
      if (activeEspalda) {
        espalda = activeEspalda.dataset.espalda;
        price = price + parseInt(activeEspalda.dataset.add || 0);
      }
      if (activePecho) {
        pecho = activePecho.dataset.pecho;
      }
      if (activeManga) {
        manga = activeManga.dataset.manga;
        price = price + parseInt(activeManga.dataset.add || 0);
      }
      if (activeParteBaja) {
        parteBaja = activeParteBaja.dataset.partebaja;
        price = price + parseInt(activeParteBaja.dataset.add || 0);
      }
      let corte = '';
      if (activeCorte) {
        corte = activeCorte.dataset.corte;
        if (!isMusculosa) price = price + parseInt(activeCorte.dataset.add || 0);
      }
      const disenoColorSelectorEl = document.getElementById('disenoColorSelector');
      if (activeDisenoColor && disenoColorSelectorEl && disenoColorSelectorEl.style.display !== 'none') {
        color = color + ' / Diseño ' + activeDisenoColor.dataset.disenoColor;
      }
      const baseForDiscount = isMusculosa ? 18000 : currentModalProduct.price;
      const extras = price - baseForDiscount;
      price = getDiscountedPrice(baseForDiscount, currentModalProduct.category) + extras;
      addToCart(currentModalProduct.name, price, talle, color, modalQty, false, espalda, pecho, manga, parteBaja, corte, currentModalProduct.category, marca);
      modalQty = 1;
      if (modalQtyValue) modalQtyValue.textContent = '1';
    }
  });

  // ========================================
  // NEWSLETTER
  // ========================================
  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input').value;
    const subject = encodeURIComponent('Nueva suscripción al newsletter KØRE');
    const body = encodeURIComponent(`Nuevo suscriptor al newsletter KØRE:\n\nEmail: ${email}`);
    window.location.href = `mailto:kore.argentina0@gmail.com?subject=${subject}&body=${body}`;
    newsletterForm.reset();
  });

  // ========================================
  // ESCAPE KEY HANDLER
  // ========================================
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropsSection.classList.remove('visible');
      document.body.style.overflow = '';
      closeProductModal();
      closeCart();
      closeMobileNav();
    }
  });

  // ========================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        if (targetId === '#drops') {
          target.classList.add('visible');
          document.body.style.overflow = 'hidden';
          return;
        }
        const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 0;
        const annH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--announcement-height')) || 0;
        const offset = headerH + annH + 4;
        setTimeout(() => {
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }, 0);
      }
    });
  });

  // ========================================
  // COUNTDOWN BANNER (DROP 04)
  // ========================================
  const COUNTDOWN_END = new Date('2026-09-02T15:00:00-03:00').getTime();
  const COUNTDOWN_GRACE = 60 * 60 * 1000; // 1 hora después de llegar a 0
  const countdownBanner = document.getElementById('countdownBanner');
  const countdownLabel = document.getElementById('countdownLabel');
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const cdSecs = document.getElementById('cdSecs');

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function renderCountdown(ms) {
    const totalSecs = Math.max(0, Math.floor(ms / 1000));
    const days = Math.floor(totalSecs / 86400);
    const hours = Math.floor((totalSecs % 86400) / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    cdDays.textContent = pad2(days);
    cdHours.textContent = pad2(hours);
    cdMins.textContent = pad2(mins);
    cdSecs.textContent = pad2(secs);
  }

  function setDrop04Locked(locked) {
    document.querySelectorAll('.product-card.drop-04-locked').forEach(card => {
      card.classList.toggle('drop-04-locked', locked);
    });
  }

  function initCountdown() {
    if (!countdownBanner) {
      setDrop04Locked(false);
      return;
    }
    let interval = null;

    function tick() {
      const now = Date.now();
      const remaining = COUNTDOWN_END - now;

      if (remaining > 0) {
        countdownBanner.classList.add('visible');
        countdownBanner.classList.remove('open');
        countdownLabel.textContent = 'El Drop 04 se habilita en';
        renderCountdown(remaining);
        setDrop04Locked(true);
      } else if (now - COUNTDOWN_END < COUNTDOWN_GRACE) {
        countdownBanner.classList.add('visible');
        countdownBanner.classList.add('open');
        countdownLabel.textContent = '¡Drop 04 disponible! Ya podés ver los productos';
        renderCountdown(0);
        setDrop04Locked(false);
      } else {
        countdownBanner.remove();
        setDrop04Locked(false);
        if (interval) clearInterval(interval);
        return;
      }
    }

    tick();
    interval = setInterval(tick, 1000);
  }

  initCountdown();

});
