/* ==========================================================================
   SAMPLE 3 — Bayan Roast & Goods Retail POS & Inventory Engine
   ========================================================================== */

(function () {
  'use strict';

  const INITIAL_PRODUCTS = [
    { sku: 'BRG-001', name: 'Single-Origin Benguet Whole Beans (250g)', price: 420, opening: 8, stock: 8, reorderAt: 4, featured: true },
    { sku: 'BRG-002', name: 'Cold Brew Concentrate Bottle (500ml)', price: 340, opening: 12, stock: 11, reorderAt: 4, featured: false },
    { sku: 'BRG-003', name: 'Matte Ceramic Pour-Over Dripper', price: 890, opening: 5, stock: 4, reorderAt: 4, featured: false },
    { sku: 'BRG-004', name: 'Artisan Davao Cacao Tablea Pack', price: 280, opening: 8, stock: 8, reorderAt: 4, featured: false },
    { sku: 'BRG-005', name: 'Barista Oat Milk Carton (1L)', price: 215, opening: 8, stock: 6, reorderAt: 4, featured: false },
    { sku: 'BRG-006', name: 'House Espresso Blend Beans (250g)', price: 360, opening: 14, stock: 14, reorderAt: 4, featured: false },
    { sku: 'BRG-007', name: 'Raw Cordillera Wildflower Honey (300g)', price: 390, opening: 10, stock: 9, reorderAt: 4, featured: false },
    { sku: 'BRG-008', name: 'Heavyweight Canvas Market Tote', price: 450, opening: 4, stock: 3, reorderAt: 4, featured: false }
  ];

  const INITIAL_SALES = [
    {
      receiptId: 'RCP-1046',
      time: '09:18 AM',
      cashier: 'Mina D.',
      method: 'Cash',
      items: [
        { sku: 'BRG-002', name: 'Cold Brew Concentrate Bottle (500ml)', qty: 1, price: 340 },
        { sku: 'BRG-005', name: 'Barista Oat Milk Carton (1L)', qty: 2, price: 215 }
      ],
      total: 770
    },
    {
      receiptId: 'RCP-1047',
      time: '10:42 AM',
      cashier: 'Mina D.',
      method: 'Card',
      items: [
        { sku: 'BRG-003', name: 'Matte Ceramic Pour-Over Dripper', qty: 1, price: 890 },
        { sku: 'BRG-007', name: 'Raw Cordillera Wildflower Honey (300g)', qty: 1, price: 390 }
      ],
      total: 1280
    },
    {
      receiptId: 'RCP-1048',
      time: '11:55 AM',
      cashier: 'Mina D.',
      method: 'QR / E-Wallet',
      items: [
        { sku: 'BRG-008', name: 'Heavyweight Canvas Market Tote', qty: 1, price: 450 }
      ],
      total: 450
    }
  ];

  let products = clone(INITIAL_PRODUCTS);
  let sales = clone(INITIAL_SALES);
  let cart = [];
  let payMethod = 'Cash';
  let activeReceiptId = 'RCP-1048';
  let tracedReceiptId = null;
  let tracedSkus = [];
  let receiptCounter = 1049;
  const progress = { added: false, sold: false, traced: false };

  // DOM refs
  const posCatalogGrid = document.getElementById('posCatalogGrid');
  const cartList = document.getElementById('cartList');
  const subTotalVal = document.getElementById('subTotalVal');
  const vatVal = document.getElementById('vatVal');
  const grandTotalVal = document.getElementById('grandTotalVal');
  const completeSaleBtn = document.getElementById('completeSaleBtn');
  const clearCartBtn = document.getElementById('clearCartBtn');
  const payMethodsEl = document.getElementById('payMethods');

  const receiptMeta = document.getElementById('receiptMeta');
  const receiptLines = document.getElementById('receiptLines');
  const receiptTotal = document.getElementById('receiptTotal');
  const traceReceiptBtn = document.getElementById('traceReceiptBtn');

  const ownerKpis = document.getElementById('ownerKpis');
  const stockTableBody = document.getElementById('stockTableBody');
  const dailyLedgerBody = document.getElementById('dailyLedgerBody');
  const payBreakdown = document.getElementById('payBreakdown');
  const loadTwoUnitsBtn = document.getElementById('loadTwoUnitsBtn');
  const resetDemoBtn = document.getElementById('resetDemoBtn');

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getProduct(sku) {
    return products.find((p) => p.sku === sku);
  }

  function getCartQty(sku) {
    const entry = cart.find((c) => c.sku === sku);
    return entry ? entry.qty : 0;
  }

  function updateTracker() {
    const s1 = document.getElementById('s3Step1');
    const s2 = document.getElementById('s3Step2');
    const s3 = document.getElementById('s3Step3');
    const s4 = document.getElementById('s3Step4');
    [s1, s2, s3, s4].forEach((el) => el.classList.remove('is-done', 'is-current'));

    if (progress.added || progress.sold) s1.classList.add('is-done');
    else s1.classList.add('is-current');

    if (progress.sold) {
      s2.classList.add('is-done');
      s3.classList.add('is-done');
    } else if (progress.added) {
      s2.classList.add('is-current');
    }

    if (progress.traced) {
      s4.classList.add('is-done');
    } else if (progress.sold) {
      s4.classList.add('is-current');
    }
  }

  /* ---------- Render POS Catalog ---------- */
  function renderCatalog() {
    posCatalogGrid.innerHTML = products.map((p) => {
      const inCart = getCartQty(p.sku);
      const avail = p.stock - inCart;
      let pillClass = 'stock-pill';
      let pillText = `${p.stock} in stock`;
      if (p.stock === 0) {
        pillClass += ' stock-pill--out';
        pillText = 'Out of stock';
      } else if (p.stock <= p.reorderAt) {
        pillClass += ' stock-pill--low';
        pillText = `${p.stock} left · Low`;
      }
      return `
        <button type="button" class="pos-item ${p.featured ? 'is-featured' : ''}" data-add-sku="${p.sku}" ${avail <= 0 ? 'disabled' : ''}>
          <div class="pos-item__top">
            <span class="pos-sku">${p.sku}${p.featured ? ' · DEMO ITEM' : ''}</span>
            <span class="${pillClass}">${pillText}</span>
          </div>
          <div class="pos-item__name">${p.name}</div>
          <div class="pos-item__foot">
            <span class="pos-price">₱${p.price.toLocaleString()}</span>
            <span class="pos-add-label">${inCart > 0 ? `+ Add (${inCart} in cart)` : '+ Add to cart'}</span>
          </div>
        </button>
      `;
    }).join('');

    posCatalogGrid.querySelectorAll('[data-add-sku]').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToCart(btn.getAttribute('data-add-sku'), 1);
      });
    });
  }

  function addToCart(sku, qtyToAdd) {
    const prod = getProduct(sku);
    if (!prod) return;
    const current = getCartQty(sku);
    const maxAdd = Math.min(qtyToAdd, prod.stock - current);
    if (maxAdd <= 0) return;

    const existing = cart.find((c) => c.sku === sku);
    if (existing) existing.qty += maxAdd;
    else cart.push({ sku: prod.sku, name: prod.name, price: prod.price, qty: maxAdd });

    progress.added = true;
    updateTracker();
    renderCatalog();
    renderCart();
  }

  function adjustCart(sku, delta) {
    const prod = getProduct(sku);
    const entry = cart.find((c) => c.sku === sku);
    if (!entry || !prod) return;

    const nextQty = entry.qty + delta;
    if (nextQty <= 0) {
      cart = cart.filter((c) => c.sku !== sku);
    } else if (nextQty <= prod.stock) {
      entry.qty = nextQty;
    }
    renderCatalog();
    renderCart();
  }

  /* ---------- Render Checkout Screen ---------- */
  function renderCart() {
    if (cart.length === 0) {
      cartList.innerHTML = `<div class="cart-empty">Tap items from the product catalog to ring up a sale.</div>`;
      subTotalVal.textContent = '₱0';
      vatVal.textContent = '₱0';
      grandTotalVal.textContent = '₱0';
      completeSaleBtn.disabled = true;
      return;
    }

    cartList.innerHTML = cart.map((item) => `
      <div class="cart-row">
        <div class="cart-row__info">
          <strong>${escapeHtml(item.name)}</strong>
          <span>₱${item.price.toLocaleString()} × ${item.qty} = ₱${(item.price * item.qty).toLocaleString()}</span>
        </div>
        <div class="qty-ctrl">
          <button type="button" class="qty-btn" data-dec="${item.sku}" aria-label="Decrease quantity">−</button>
          <span class="qty-val">${item.qty}</span>
          <button type="button" class="qty-btn" data-inc="${item.sku}" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `).join('');

    cartList.querySelectorAll('[data-dec]').forEach((b) => {
      b.addEventListener('click', () => adjustCart(b.getAttribute('data-dec'), -1));
    });
    cartList.querySelectorAll('[data-inc]').forEach((b) => {
      b.addEventListener('click', () => adjustCart(b.getAttribute('data-inc'), 1));
    });

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const vat = Math.round(total - total / 1.12);

    subTotalVal.textContent = `₱${total.toLocaleString()}`;
    vatVal.textContent = `₱${vat.toLocaleString()}`;
    grandTotalVal.textContent = `₱${total.toLocaleString()}`;
    completeSaleBtn.disabled = false;
  }

  /* ---------- Render Sample Receipt ---------- */
  function renderReceipt() {
    const sale = sales.find((s) => s.receiptId === activeReceiptId) || sales[sales.length - 1];
    if (!sale) return;

    receiptMeta.innerHTML = `
      <div><strong>Receipt #:</strong> ${sale.receiptId}</div>
      <div><strong>Time:</strong> Today · ${sale.time}</div>
      <div><strong>Cashier:</strong> ${escapeHtml(sale.cashier)} · <strong>Paid:</strong> ${escapeHtml(sale.method)}</div>
    `;

    receiptLines.innerHTML = sale.items.map((item) => `
      <div class="receipt-line">
        <span>${item.qty}x ${escapeHtml(item.name)}</span>
        <span>₱${(item.qty * item.price).toLocaleString()}</span>
      </div>
    `).join('');

    receiptTotal.innerHTML = `
      <span>TOTAL PAID</span>
      <span>₱${sale.total.toLocaleString()}</span>
    `;
  }

  /* ---------- Render Owner Stock List & End-of-Day Summary ---------- */
  function renderOwnerViews() {
    const grossSales = sales.reduce((sum, s) => sum + s.total, 0);
    const totalUnitsSold = sales.reduce((sum, s) => sum + s.items.reduce((a, i) => a + i.qty, 0), 0);
    const lowStockItems = products.filter((p) => p.stock <= p.reorderAt).length;

    ownerKpis.innerHTML = `
      <div class="owner-kpi">
        <span>Gross sales today</span>
        <strong>₱${grossSales.toLocaleString()}</strong>
        <small>${sales.length} completed receipts</small>
      </div>
      <div class="owner-kpi">
        <span>Units sold today</span>
        <strong>${totalUnitsSold}</strong>
        <small>Deducted live from stock</small>
      </div>
      <div class="owner-kpi">
        <span>Low-stock alerts</span>
        <strong style="color:${lowStockItems > 0 ? 'var(--s3-amber)' : 'var(--s3-forest)'};">${lowStockItems}</strong>
        <small>Items at or below 4 units</small>
      </div>
      <div class="owner-kpi">
        <span>Active receipt trace</span>
        <strong>${activeReceiptId}</strong>
        <small>Linked to stock &amp; report</small>
      </div>
    `;

    // Stock list table
    stockTableBody.innerHTML = products.map((p) => {
      const soldToday = Math.max(0, p.opening - p.stock);
      const isTraced = tracedSkus.includes(p.sku);
      let statusBadge = '<span class="stock-pill">In stock</span>';
      if (p.stock === 0) statusBadge = '<span class="stock-pill stock-pill--out">Out of stock</span>';
      else if (p.stock <= p.reorderAt) statusBadge = '<span class="stock-pill stock-pill--low">Reorder</span>';

      const dropBadge = soldToday > 0 ? `<span class="stock-delta">${p.opening} → ${p.stock}</span>` : '';

      return `
        <tr class="${isTraced ? 'is-traced' : ''}">
          <td><strong>${p.sku}</strong><br><span style="font-size:12px; color:var(--s3-body);">${escapeHtml(p.name)}</span></td>
          <td class="mono">${p.opening}</td>
          <td class="mono">${soldToday > 0 ? `-${soldToday}` : '0'}</td>
          <td class="mono"><strong>${p.stock}</strong> ${dropBadge}</td>
          <td>
            ${statusBadge}
            ${p.stock <= p.reorderAt ? `<button type="button" class="s3-btn s3-btn--outline s3-btn--sm" style="margin-left:6px;" data-restock="${p.sku}">+5</button>` : ''}
          </td>
        </tr>
      `;
    }).join('');

    stockTableBody.querySelectorAll('[data-restock]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prod = getProduct(btn.getAttribute('data-restock'));
        if (!prod) return;
        prod.stock += 5;
        prod.opening += 5;
        renderCatalog();
        renderOwnerViews();
      });
    });

    // End-of-day sales ledger (newest first)
    const reversedSales = [...sales].reverse();
    dailyLedgerBody.innerHTML = reversedSales.map((s) => {
      const itemsText = s.items.map((i) => `${i.qty}x ${i.sku}`).join(', ');
      const isTraced = tracedReceiptId === s.receiptId;
      return `
        <tr class="ledger-row ${isTraced ? 'is-traced' : ''}" data-open-receipt="${s.receiptId}">
          <td class="mono"><strong>${s.receiptId}</strong></td>
          <td class="mono">${s.time}</td>
          <td>${escapeHtml(itemsText)}</td>
          <td>${escapeHtml(s.method)}</td>
          <td class="mono"><strong>₱${s.total.toLocaleString()}</strong></td>
        </tr>
      `;
    }).join('');

    dailyLedgerBody.querySelectorAll('[data-open-receipt]').forEach((row) => {
      row.addEventListener('click', () => {
        const id = row.getAttribute('data-open-receipt');
        const sale = sales.find((s) => s.receiptId === id);
        if (!sale) return;
        activeReceiptId = sale.receiptId;
        tracedReceiptId = sale.receiptId;
        tracedSkus = sale.items.map((i) => i.sku);
        progress.traced = true;
        updateTracker();
        renderReceipt();
        renderOwnerViews();
      });
    });

    // Payment method totals
    const totalsByMethod = { Cash: 0, Card: 0, 'QR / E-Wallet': 0 };
    sales.forEach((s) => {
      totalsByMethod[s.method] = (totalsByMethod[s.method] || 0) + s.total;
    });
    payBreakdown.innerHTML = `
      <span>Cash: <strong>₱${totalsByMethod.Cash.toLocaleString()}</strong></span>
      <span>Card: <strong>₱${totalsByMethod.Card.toLocaleString()}</strong></span>
      <span>QR / E-Wallet: <strong>₱${totalsByMethod['QR / E-Wallet'].toLocaleString()}</strong></span>
    `;
  }

  /* ---------- Event Listeners ---------- */
  payMethodsEl.querySelectorAll('[data-pay]').forEach((btn) => {
    btn.addEventListener('click', () => {
      payMethodsEl.querySelectorAll('[data-pay]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      payMethod = btn.getAttribute('data-pay');
    });
  });

  clearCartBtn.addEventListener('click', () => {
    cart = [];
    renderCatalog();
    renderCart();
  });

  // 1-click Demo Scenario: Add 2x Benguet Whole Beans (8 -> 6)
  loadTwoUnitsBtn.addEventListener('click', () => {
    const beans = getProduct('BRG-001');
    if (beans && beans.stock < 2) {
      // Reset beans to 8 so the exact 8 -> 6 demo can be re-run cleanly
      beans.opening = 8;
      beans.stock = 8;
    }
    cart = [];
    addToCart('BRG-001', 2);
    document.getElementById('pos-checkout').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // Complete Sale
  completeSaleBtn.addEventListener('click', () => {
    if (cart.length === 0) return;

    // Deduct stock immediately
    cart.forEach((item) => {
      const prod = getProduct(item.sku);
      if (prod) prod.stock = Math.max(0, prod.stock - item.qty);
    });

    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const newReceipt = {
      receiptId: `RCP-${receiptCounter++}`,
      time: timeStr,
      cashier: 'Mina D.',
      method: payMethod,
      items: clone(cart),
      total
    };

    sales.push(newReceipt);
    activeReceiptId = newReceipt.receiptId;
    tracedReceiptId = newReceipt.receiptId;
    tracedSkus = newReceipt.items.map((i) => i.sku);
    cart = [];
    progress.sold = true;

    updateTracker();
    renderCatalog();
    renderCart();
    renderReceipt();
    renderOwnerViews();
  });

  // Trace Receipt to Daily Report & Stock Row
  traceReceiptBtn.addEventListener('click', () => {
    const sale = sales.find((s) => s.receiptId === activeReceiptId);
    if (!sale) return;
    tracedReceiptId = sale.receiptId;
    tracedSkus = sale.items.map((i) => i.sku);
    progress.traced = true;
    updateTracker();
    renderOwnerViews();
    document.getElementById('stock-list').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Reset Demo
  resetDemoBtn.addEventListener('click', () => {
    products = clone(INITIAL_PRODUCTS);
    sales = clone(INITIAL_SALES);
    cart = [];
    activeReceiptId = 'RCP-1048';
    tracedReceiptId = null;
    tracedSkus = [];
    receiptCounter = 1049;
    progress.added = false;
    progress.sold = false;
    progress.traced = false;
    updateTracker();
    renderCatalog();
    renderCart();
    renderReceipt();
    renderOwnerViews();
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Initial render
  updateTracker();
  renderCatalog();
  renderCart();
  renderReceipt();
  renderOwnerViews();
})();
