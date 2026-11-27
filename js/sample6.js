/* ==========================================================================
   SAMPLE 2 — Solis Pacific Supply International Wholesale & Sales CRM Engine
   ========================================================================== */

(function () {
  'use strict';

  const CURRENCIES = {
    USD: { symbol: 'USD $', rate: 1.0, decimals: 2 },
    SGD: { symbol: 'SGD S$', rate: 1.34, decimals: 2 },
    AUD: { symbol: 'AUD A$', rate: 1.53, decimals: 2 },
    JPY: { symbol: 'JPY ¥', rate: 151.0, decimals: 0 },
    EUR: { symbol: 'EUR €', rate: 0.92, decimals: 2 },
    AED: { symbol: 'AED ', rate: 3.67, decimals: 2 }
  };

  const REGION_ROUTING = {
    Singapore: { rep: 'Marco Reyes', desk: 'SEA Regional Desk', freightUsd: 540, code: 'SG', transit: '5–7 business days (sea) / 2 days (air)' },
    Australia: { rep: 'Hannah Lim', desk: 'ANZ Regional Desk', freightUsd: 780, code: 'AU', transit: '10–14 business days (sea)' },
    Japan: { rep: 'Kenji Sato', desk: 'East Asia Desk', freightUsd: 620, code: 'JP', transit: '6–9 business days (sea)' },
    UAE: { rep: 'Tariq Al-Mansoor', desk: 'MENA Export Desk', freightUsd: 890, code: 'AE', transit: '12–15 business days (sea)' },
    'United Kingdom': { rep: 'Claire Bennett', desk: 'UK & EU Desk', freightUsd: 1120, code: 'UK', transit: '22–26 business days (sea)' },
    'United States': { rep: 'David Morales', desk: 'North America Desk', freightUsd: 1050, code: 'US', transit: '18–22 business days (sea)' }
  };

  const PRODUCTS = [
    {
      sku: 'SPS-THERM-20L',
      name: 'Insulated Cold-Chain Delivery Crate (20L)',
      desc: 'Food-grade HDPE shell, 24-hour thermal retention, stackable latch system for catering and pharma.',
      moq: 50,
      tiers: [
        { min: 50, priceUsd: 42 },
        { min: 200, priceUsd: 36 },
        { min: 500, priceUsd: 31.5 }
      ]
    },
    {
      sku: 'SPS-VAC-750',
      name: 'Double-Wall Thermal Carafe (750ml, Steel)',
      desc: '304 brushed stainless steel hospitality carafe with drip-free spout and laser-engraving option.',
      moq: 100,
      tiers: [
        { min: 100, priceUsd: 18.5 },
        { min: 200, priceUsd: 15.8 },
        { min: 500, priceUsd: 13.4 }
      ]
    },
    {
      sku: 'SPS-KRAFT-500',
      name: 'Export Compostable Meal Box (Case of 500)',
      desc: 'Leak-resistant bagasse & kraft clamshell certified for Singapore, EU, and Australia food-service.',
      moq: 20,
      tiers: [
        { min: 20, priceUsd: 64 },
        { min: 100, priceUsd: 56 },
        { min: 200, priceUsd: 49 }
      ]
    },
    {
      sku: 'SPS-TRAY-40',
      name: 'Anodized Commercial Serving Tray Set',
      desc: 'Non-slip matte grip surface built for hotel room service and high-volume airport lounges.',
      moq: 50,
      tiers: [
        { min: 50, priceUsd: 29 },
        { min: 200, priceUsd: 24.5 },
        { min: 500, priceUsd: 21 }
      ]
    }
  ];

  // Fictional CRM Pipeline Records
  let deals = [
    {
      id: 'QT-JP-2026-0142',
      stage: 'quoted', // 'new' | 'quoted' | 'followup'
      buyer: 'Yuki Takahashi',
      company: 'Kanto Hospitality Group',
      email: 'takahashi@kantohosp.jp',
      sku: 'SPS-VAC-750',
      qty: 300,
      destination: 'Japan',
      currency: 'JPY',
      incoterm: 'CIF',
      rep: 'Kenji Sato',
      desk: 'East Asia Desk',
      followUpDate: '2026-12-01',
      notes: 'Requested sample laser engraving on carafe lid.'
    },
    {
      id: 'QT-AU-2026-0145',
      stage: 'followup',
      buyer: 'Liam Fraser',
      company: 'Southern Cross Catering Co.',
      email: 'l.fraser@sccatering.com.au',
      sku: 'SPS-KRAFT-500',
      qty: 120,
      destination: 'Australia',
      currency: 'AUD',
      incoterm: 'FOB',
      rep: 'Hannah Lim',
      desk: 'ANZ Regional Desk',
      followUpDate: '2026-11-30',
      notes: 'Comparing sea freight lead times for January launch.'
    },
    {
      id: 'QT-AE-2026-0147',
      stage: 'new',
      buyer: 'Nadia Haddad',
      company: 'Marina Cold Logistics LLC',
      email: 'nhaddad@marinacold.ae',
      sku: 'SPS-THERM-20L',
      qty: 150,
      destination: 'UAE',
      currency: 'AED',
      incoterm: 'CIF',
      rep: 'Tariq Al-Mansoor',
      desk: 'MENA Export Desk',
      followUpDate: '2026-12-02',
      notes: 'Needs temperature test datasheet attached.'
    }
  ];

  // UI state
  let selectedCatalogSku = 'SPS-THERM-20L';
  let selectedDealId = 'QT-AE-2026-0147';
  let emailMode = 'quote'; // 'quote' | 'followup'
  let quoteSeq = 148;
  const progress = { selected: false, submitted: false, quoted: false, followedUp: false };

  // DOM refs
  const catalogGrid = document.getElementById('productCatalogGrid');
  const bqProduct = document.getElementById('bqProduct');
  const bqQuantity = document.getElementById('bqQuantity');
  const bqDestination = document.getElementById('bqDestination');
  const bqCurrency = document.getElementById('bqCurrency');
  const bqIncoterm = document.getElementById('bqIncoterm');
  const bqBuyerName = document.getElementById('bqBuyerName');
  const bqCompany = document.getElementById('bqCompany');
  const bqEmail = document.getElementById('bqEmail');
  const liveEstimateBox = document.getElementById('liveEstimateBox');
  const liveEstimateTotal = document.getElementById('liveEstimateTotal');
  const bulkQuoteForm = document.getElementById('bulkQuoteForm');
  const bqNotice = document.getElementById('bqNotice');

  const crmMetrics = document.getElementById('crmMetrics');
  const crmPipelineGrid = document.getElementById('crmPipelineGrid');
  const qtNumber = document.getElementById('qtNumber');
  const qtCurrencySwitch = document.getElementById('qtCurrencySwitch');
  const qtMetaGrid = document.getElementById('qtMetaGrid');
  const qtLineItems = document.getElementById('qtLineItems');
  const qtTotals = document.getElementById('qtTotals');
  const qtFollowUpDate = document.getElementById('qtFollowUpDate');
  const sendQuoteBtn = document.getElementById('sendQuoteBtn');
  const qtSentNotice = document.getElementById('qtSentNotice');

  const emailHeaders = document.getElementById('emailHeaders');
  const emailBody = document.getElementById('emailBody');
  const emailFollowUpStatus = document.getElementById('emailFollowUpStatus');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const logFollowUpBtn = document.getElementById('logFollowUpBtn');

  /* ---------- Pricing & Currency Helpers ---------- */
  function getProduct(sku) {
    return PRODUCTS.find((p) => p.sku === sku) || PRODUCTS[0];
  }

  function getUnitPriceUsd(product, qty) {
    let price = product.tiers[0].priceUsd;
    product.tiers.forEach((t) => {
      if (qty >= t.min) price = t.priceUsd;
    });
    return price;
  }

  function formatMoney(usdAmount, currencyCode) {
    const cfg = CURRENCIES[currencyCode] || CURRENCIES.USD;
    const val = usdAmount * cfg.rate;
    return cfg.symbol + val.toLocaleString('en-US', {
      minimumFractionDigits: cfg.decimals,
      maximumFractionDigits: cfg.decimals
    });
  }

  function calcDealNumbers(deal) {
    const prod = getProduct(deal.sku);
    const route = REGION_ROUTING[deal.destination] || REGION_ROUTING.Singapore;
    const unitUsd = getUnitPriceUsd(prod, deal.qty);
    const subtotalUsd = unitUsd * deal.qty;
    const freightUsd = deal.incoterm === 'FOB' ? 0 : route.freightUsd;
    const dutyUsd = deal.incoterm === 'DDP' ? Math.round(subtotalUsd * 0.07) : 0;
    const totalUsd = subtotalUsd + freightUsd + dutyUsd;
    return { prod, route, unitUsd, subtotalUsd, freightUsd, dutyUsd, totalUsd };
  }

  function updateTracker() {
    const s1 = document.getElementById('s2Step1');
    const s2 = document.getElementById('s2Step2');
    const s3 = document.getElementById('s2Step3');
    const s4 = document.getElementById('s2Step4');
    [s1, s2, s3, s4].forEach((el) => el.classList.remove('is-done', 'is-current'));

    if (progress.selected || progress.submitted) s1.classList.add('is-done');
    else s1.classList.add('is-current');

    if (progress.submitted) s2.classList.add('is-done');
    else if (progress.selected) s2.classList.add('is-current');

    if (progress.quoted) s3.classList.add('is-done');
    else if (progress.submitted) s3.classList.add('is-current');

    if (progress.followedUp) s4.classList.add('is-done');
    else if (progress.quoted) s4.classList.add('is-current');
  }

  /* ---------- Render Catalog & Bulk Quote Estimate ---------- */
  function renderCatalog() {
    catalogGrid.innerHTML = PRODUCTS.map((p) => {
      const selected = p.sku === selectedCatalogSku;
      return `
        <article class="prod-card ${selected ? 'is-selected' : ''}">
          <div class="prod-card__top">
            <span class="prod-sku">${p.sku}</span>
            <span class="prod-moq">MOQ ${p.moq} units</span>
          </div>
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="tier-table">
            ${p.tiers.map((t) => `<div><span>${t.min}+ units</span><strong>$${t.priceUsd.toFixed(2)}</strong></div>`).join('')}
          </div>
          <button type="button" class="s2-btn ${selected ? 's2-btn--navy' : 's2-btn--outline'} s2-btn--sm" data-select-sku="${p.sku}">
            ${selected ? '✓ Selected for Bulk Quote' : 'Select for Quote'}
          </button>
        </article>
      `;
    }).join('');

    catalogGrid.querySelectorAll('[data-select-sku]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedCatalogSku = btn.getAttribute('data-select-sku');
        bqProduct.value = selectedCatalogSku;
        progress.selected = true;
        updateTracker();
        renderCatalog();
        updateLiveEstimate();
      });
    });
  }

  function populateProductSelect() {
    bqProduct.innerHTML = PRODUCTS.map(
      (p) => `<option value="${p.sku}">${p.sku} — ${p.name}</option>`
    ).join('');
    bqProduct.value = selectedCatalogSku;
  }

  function updateLiveEstimate() {
    const qty = Math.max(20, parseInt(bqQuantity.value, 10) || 200);
    const dest = bqDestination.value;
    const curr = bqCurrency.value;
    const incoterm = bqIncoterm.value;
    const nums = calcDealNumbers({ sku: bqProduct.value, qty, destination: dest, incoterm });
    liveEstimateBox.querySelector('span').textContent = `Indicative total (${qty} units · ${incoterm} ${dest}):`;
    liveEstimateTotal.textContent = formatMoney(nums.totalUsd, curr);
  }

  /* ---------- Render CRM Pipeline ---------- */
  function renderCrmMetrics() {
    const markets = new Set(deals.map((d) => d.destination));
    const totalPipelineUsd = deals.reduce((sum, d) => sum + calcDealNumbers(d).totalUsd, 0);
    const needsQuote = deals.filter((d) => d.stage === 'new').length;
    const followUpsDue = deals.filter((d) => d.stage !== 'new').length;

    crmMetrics.innerHTML = `
      <div class="crm-kpi">
        <span>Active export inquiries</span>
        <strong>${deals.length}</strong>
        <small>${markets.size} destination markets</small>
      </div>
      <div class="crm-kpi">
        <span>Awaiting quote</span>
        <strong>${needsQuote}</strong>
        <small>Assigned to regional reps</small>
      </div>
      <div class="crm-kpi">
        <span>Follow-ups scheduled</span>
        <strong>${followUpsDue}</strong>
        <small>Automated reminder dates set</small>
      </div>
      <div class="crm-kpi">
        <span>Total pipeline (USD equiv.)</span>
        <strong>$${Math.round(totalPipelineUsd).toLocaleString()}</strong>
        <small>Multi-currency normalized</small>
      </div>
    `;
  }

  function renderPipeline() {
    const columns = [
      { key: 'new', title: '1. New Inquiry' },
      { key: 'quoted', title: '2. Quote Sent' },
      { key: 'followup', title: '3. Follow-Up Scheduled' }
    ];

    crmPipelineGrid.innerHTML = columns.map((col) => {
      const colDeals = deals.filter((d) => d.stage === col.key);
      return `
        <div class="pipeline-col">
          <div class="pipeline-col__head">
            <span>${col.title}</span>
            <span class="pipeline-count">${colDeals.length}</span>
          </div>
          ${colDeals.length === 0 ? '<div style="font-size:12.5px; color:var(--s2-muted); padding:10px 4px;">No deals in this stage yet.</div>' : ''}
          ${colDeals.map((d) => {
            const nums = calcDealNumbers(d);
            const active = d.id === selectedDealId;
            return `
              <button type="button" class="deal-card ${active ? 'is-selected' : ''}" data-deal-id="${d.id}">
                <div class="deal-card__top">
                  <span class="deal-dest">${escapeHtml(d.destination)}</span>
                  <span class="deal-val">${formatMoney(nums.totalUsd, d.currency)}</span>
                </div>
                <div class="deal-company">${escapeHtml(d.company)}</div>
                <div class="deal-spec">${d.qty} units · ${escapeHtml(nums.prod.name)}</div>
                <div class="deal-foot">
                  <span>Rep: ${escapeHtml(d.rep)}</span>
                  <span class="deal-followup ${d.stage === 'followup' ? 'deal-followup--ok' : ''}">Follow-up: ${d.followUpDate}</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }).join('');

    crmPipelineGrid.querySelectorAll('[data-deal-id]').forEach((card) => {
      card.addEventListener('click', () => {
        selectedDealId = card.getAttribute('data-deal-id');
        qtSentNotice.classList.remove('is-visible');
        renderPipeline();
        renderQuoteAndEmail();
      });
    });

    renderCrmMetrics();
  }

  /* ---------- Render Quote Template & Follow-Up Email ---------- */
  function renderQuoteAndEmail() {
    const deal = deals.find((d) => d.id === selectedDealId) || deals[0];
    if (!deal) return;

    const nums = calcDealNumbers(deal);
    qtNumber.textContent = `${deal.id} · Stage: ${deal.stage === 'new' ? 'Drafting Quote' : deal.stage === 'quoted' ? 'Quote Sent' : 'Follow-Up Active'}`;
    qtCurrencySwitch.value = deal.currency;
    qtFollowUpDate.value = deal.followUpDate;

    qtMetaGrid.innerHTML = `
      <div class="quote-meta-box">
        <small>Prepared For</small>
        <strong>${escapeHtml(deal.company)}</strong><br>
        ${escapeHtml(deal.buyer)} (${escapeHtml(deal.email)})
      </div>
      <div class="quote-meta-box">
        <small>Destination &amp; Regional Rep</small>
        <strong>${escapeHtml(deal.destination)} · ${deal.incoterm}</strong><br>
        ${escapeHtml(deal.rep)} (${escapeHtml(deal.desk)})
      </div>
    `;

    qtLineItems.innerHTML = `
      <tr>
        <td><strong>${nums.prod.sku}</strong><br><span style="color:var(--s2-muted); font-size:12px;">${escapeHtml(nums.prod.name)}</span></td>
        <td class="num">${deal.qty}</td>
        <td class="num">${formatMoney(nums.unitUsd, deal.currency)}</td>
        <td class="num">${formatMoney(nums.subtotalUsd, deal.currency)}</td>
      </tr>
    `;

    qtTotals.innerHTML = `
      <div><span>Goods subtotal (${deal.qty} units)</span><strong>${formatMoney(nums.subtotalUsd, deal.currency)}</strong></div>
      <div><span>${deal.incoterm} Freight &amp; insurance (${deal.destination})</span><strong>${nums.freightUsd ? formatMoney(nums.freightUsd, deal.currency) : 'Buyer arranged (FOB)'}</strong></div>
      ${nums.dutyUsd ? `<div><span>Estimated import duty (DDP)</span><strong>${formatMoney(nums.dutyUsd, deal.currency)}</strong></div>` : ''}
      <div class="quote-totals__grand"><span>Quoted Total (${deal.currency})</span><span>${formatMoney(nums.totalUsd, deal.currency)}</span></div>
    `;

    renderEmail(deal, nums);
  }

  function renderEmail(deal, nums) {
    const totalStr = formatMoney(nums.totalUsd, deal.currency);
    const unitStr = formatMoney(nums.unitUsd, deal.currency);

    document.querySelectorAll('.email-tab').forEach((tab) => {
      tab.classList.toggle('is-active', tab.getAttribute('data-email-mode') === emailMode);
    });

    if (emailMode === 'quote') {
      emailHeaders.innerHTML = `
        <div><span>To:</span> <strong>${escapeHtml(deal.buyer)} &lt;${escapeHtml(deal.email)}&gt;</strong></div>
        <div><span>From:</span> ${escapeHtml(deal.rep)} (${escapeHtml(deal.desk)}) &lt;export@solispacific.com&gt;</div>
        <div><span>Subject:</span> <strong>Quotation ${deal.id}: ${deal.qty} units ${nums.prod.sku} — ${deal.incoterm} ${escapeHtml(deal.destination)} (${deal.currency})</strong></div>
      `;
      emailBody.textContent =
`Hi ${deal.buyer},

Thank you for your wholesale inquiry from ${deal.company}. Please find your formal quotation (${deal.id}) below in your preferred currency (${deal.currency}):

• Product: ${nums.prod.name} (${nums.prod.sku})
• Quantity: ${deal.qty} units (volume tier: ${unitStr}/unit)
• Delivery: ${deal.incoterm} ${deal.destination} — est. transit ${nums.route.transit}
• Quoted Total: ${totalStr} (valid for 14 days)

Payment terms are 30% deposit upon PO confirmation and 70% prior to dispatch. Reply to confirm if you would like us to reserve production space or send a physical sample unit first.

I have scheduled a quick check-in for ${deal.followUpDate} if we don't hear back sooner.

Best regards,
${deal.rep}
${deal.desk} · Solis Pacific Supply`;
    } else {
      emailHeaders.innerHTML = `
        <div><span>To:</span> <strong>${escapeHtml(deal.buyer)} &lt;${escapeHtml(deal.email)}&gt;</strong></div>
        <div><span>Scheduled:</span> <strong>${deal.followUpDate} · 10:00 AM local time</strong></div>
        <div><span>Subject:</span> <strong>Checking in on Quote ${deal.id} (${deal.qty} units to ${escapeHtml(deal.destination)})</strong></div>
      `;
      emailBody.textContent =
`Hi ${deal.buyer},

Following up on Quote ${deal.id} for ${deal.qty} units of ${nums.prod.name} delivered ${deal.incoterm} ${deal.destination} (${totalStr}).

Would it help if we shared an alternate air-freight option or adjusted the quote currency for your finance team? We currently have stock ready for next week's ${deal.destination} consolidation container.

Happy to jump on a 10-minute call in your time zone whenever convenient.

Warm regards,
${deal.rep}
${deal.desk} · Solis Pacific Supply`;
    }

    emailFollowUpStatus.textContent =
      deal.stage === 'followup'
        ? `✓ Follow-up active on ${deal.followUpDate} (${deal.rep})`
        : `Next reminder scheduled: ${deal.followUpDate} (${deal.rep})`;
    emailFollowUpStatus.style.color = deal.stage === 'followup' ? 'var(--s2-green)' : 'var(--s2-amber)';
  }

  /* ---------- Event Wiring ---------- */
  [bqProduct, bqQuantity, bqDestination, bqCurrency, bqIncoterm].forEach((el) => {
    el.addEventListener('change', () => {
      if (el === bqProduct) {
        selectedCatalogSku = bqProduct.value;
        renderCatalog();
      }
      if (el === bqDestination) {
        const defaultCurrMap = { Singapore: 'SGD', Australia: 'AUD', Japan: 'JPY', UAE: 'AED', 'United Kingdom': 'EUR', 'United States': 'USD' };
        if (defaultCurrMap[bqDestination.value]) bqCurrency.value = defaultCurrMap[bqDestination.value];
      }
      updateLiveEstimate();
    });
    el.addEventListener('input', updateLiveEstimate);
  });

  // 1-click Singapore 200-unit scenario preset
  const presetSingaporeBtn = document.getElementById('presetSingaporeBtn');
  if (presetSingaporeBtn) {
    presetSingaporeBtn.addEventListener('click', () => {
      selectedCatalogSku = 'SPS-THERM-20L';
      bqProduct.value = 'SPS-THERM-20L';
      bqQuantity.value = 200;
      bqDestination.value = 'Singapore';
      bqCurrency.value = 'SGD';
      bqIncoterm.value = 'CIF';
      bqBuyerName.value = 'Wei Ming Tan';
      bqCompany.value = 'HarbourFresh Logistics Pte Ltd';
      bqEmail.value = 'wm.tan@harbourfresh.sg';
      progress.selected = true;
      updateTracker();
      renderCatalog();
      updateLiveEstimate();
      document.getElementById('bulk-quote').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // Bulk Quote Form Submission -> Creates Live CRM Deal
  bulkQuoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const dest = bqDestination.value;
    const route = REGION_ROUTING[dest] || REGION_ROUTING.Singapore;
    const qty = Math.max(20, parseInt(bqQuantity.value, 10) || 200);
    const curr = bqCurrency.value;
    const incoterm = bqIncoterm.value;

    const newDeal = {
      id: `QT-${route.code}-2026-0${quoteSeq++}`,
      stage: 'new',
      buyer: bqBuyerName.value.trim() || 'Wei Ming Tan',
      company: bqCompany.value.trim() || 'HarbourFresh Logistics Pte Ltd',
      email: bqEmail.value.trim() || 'buyer@example.sg',
      sku: bqProduct.value,
      qty,
      destination: dest,
      currency: curr,
      incoterm,
      rep: route.rep,
      desk: route.desk,
      followUpDate: '2026-12-03',
      notes: 'Submitted via Wholesale Website bulk-quote form.'
    };

    deals.unshift(newDeal);
    selectedDealId = newDeal.id;
    emailMode = 'quote';
    progress.selected = true;
    progress.submitted = true;
    updateTracker();

    renderPipeline();
    renderQuoteAndEmail();

    bqNotice.classList.add('is-visible');
    bqNotice.innerHTML = `✓ Inquiry <strong>${newDeal.id}</strong> (${qty} units → ${escapeHtml(dest)}) routed to <strong>${escapeHtml(route.rep)}</strong> (${escapeHtml(route.desk)}). Scroll down to send the ${curr} quote.`;
    document.getElementById('crm-pipeline').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Rep changes quote currency live
  qtCurrencySwitch.addEventListener('change', () => {
    const deal = deals.find((d) => d.id === selectedDealId);
    if (!deal) return;
    deal.currency = qtCurrencySwitch.value;
    renderPipeline();
    renderQuoteAndEmail();
  });

  qtFollowUpDate.addEventListener('change', () => {
    const deal = deals.find((d) => d.id === selectedDealId);
    if (!deal) return;
    deal.followUpDate = qtFollowUpDate.value;
    renderPipeline();
    renderQuoteAndEmail();
  });

  // Rep sends quote -> Advances deal to Quote Sent
  sendQuoteBtn.addEventListener('click', () => {
    const deal = deals.find((d) => d.id === selectedDealId);
    if (!deal) return;
    deal.stage = 'quoted';
    deal.followUpDate = qtFollowUpDate.value || '2026-12-03';
    progress.quoted = true;
    updateTracker();
    renderPipeline();
    renderQuoteAndEmail();

    qtSentNotice.classList.add('is-visible');
    qtSentNotice.innerHTML = `✓ Quote <strong>${deal.id}</strong> sent in <strong>${deal.currency}</strong> to ${escapeHtml(deal.buyer)}. Follow-up reminder queued for <strong>${deal.followUpDate}</strong>.`;
  });

  // Email tabs
  document.querySelectorAll('.email-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      emailMode = tab.getAttribute('data-email-mode');
      renderQuoteAndEmail();
    });
  });

  // Copy email
  copyEmailBtn.addEventListener('click', () => {
    const txt = emailBody.textContent;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(txt).catch(() => {});
    }
    copyEmailBtn.textContent = 'Copied ✓';
    setTimeout(() => { copyEmailBtn.textContent = 'Copy email'; }, 1500);
  });

  // Schedule / Log Follow-Up -> Advances deal to Follow-Up Scheduled
  logFollowUpBtn.addEventListener('click', () => {
    const deal = deals.find((d) => d.id === selectedDealId);
    if (!deal) return;
    deal.stage = 'followup';
    emailMode = 'followup';
    progress.followedUp = true;
    updateTracker();
    renderPipeline();
    renderQuoteAndEmail();
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Initial boot
  populateProductSelect();
  updateTracker();
  renderCatalog();
  updateLiveEstimate();
  renderPipeline();
  renderQuoteAndEmail();
})();
