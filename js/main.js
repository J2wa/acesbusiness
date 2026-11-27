/* ==========================================================================
   ACES INTELLIGENCE FOR BUSINESS — Main Landing Page Interactions
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. Mobile Navigation ---------- */
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    siteNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- 2. Hero Interactive Phone -> Receptionist Calendar Sync ---------- */
  let heroStylist = 'Maris';
  let heroTime = '1:00 PM';
  let heroConfirmedCount = 0;

  const stylistBtns = document.querySelectorAll('[data-hero-stylist]');
  const timeBtns = document.querySelectorAll('[data-hero-time]');
  const heroBookBtn = document.getElementById('heroBookBtn');
  const heroCalList = document.getElementById('heroCalList');
  const heroSyncStatus = document.getElementById('heroSyncStatus');

  function renderHeroCalendar(pulse) {
    if (!heroCalList) return;
    const rows = heroCalList.querySelectorAll('.mock-cal-row');
    rows.forEach((row) => {
      const slot = row.getAttribute('data-slot');
      if (slot === '11:30 AM') return; // Fixed existing repeat client

      const card = row.querySelector('.mock-cal-slot');
      if (slot === heroTime) {
        const clientLabel = heroConfirmedCount > 0 ? `Confirmed Client #${heroConfirmedCount}` : 'New Client';
        card.className = 'mock-cal-slot mock-cal-slot--live' + (pulse ? ' mock-cal-slot--pulse' : '');
        card.innerHTML =
          `<div class="mock-cal-top">` +
          `<span class="mock-cal-name">${clientLabel} · Weekday Haircut</span>` +
          `<span class="mock-cal-tag">Promo</span>` +
          `</div>` +
          `<div class="mock-cal-meta">Stylist: ${heroStylist} · 45 min · Confirmed</div>`;
      } else {
        card.className = 'mock-cal-slot mock-cal-slot--open';
        card.textContent = 'Open slot — Maris / Rico';
      }
    });
  }

  stylistBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      stylistBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      heroStylist = btn.getAttribute('data-hero-stylist');
      renderHeroCalendar(true);
      if (heroSyncStatus) heroSyncStatus.textContent = `Updated stylist → ${heroStylist}`;
    });
  });

  timeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      timeBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      heroTime = btn.getAttribute('data-hero-time');
      renderHeroCalendar(true);
      if (heroSyncStatus) heroSyncStatus.textContent = `Moved slot → ${heroTime}`;
    });
  });

  if (heroBookBtn) {
    heroBookBtn.addEventListener('click', () => {
      heroConfirmedCount += 1;
      renderHeroCalendar(true);
      if (heroSyncStatus) {
        heroSyncStatus.textContent = `Confirmed · ${heroStylist} at ${heroTime}`;
      }
      heroBookBtn.textContent = '✓ Sent to Reception Desk';
      setTimeout(() => {
        heroBookBtn.textContent = 'Confirm booking →';
      }, 1800);
    });
  }

  /* ---------- 3. Goal Routes & Service Filters ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  function applyServiceFilter(filter) {
    filterBtns.forEach((btn) => {
      const match = btn.getAttribute('data-filter') === filter;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-selected', String(match));
    });
    serviceCards.forEach((card) => {
      const cats = (card.getAttribute('data-category') || '').split(' ');
      const show = filter === 'all' || cats.includes(filter);
      card.classList.toggle('is-hidden', !show);
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyServiceFilter(btn.getAttribute('data-filter'));
    });
  });

  document.querySelectorAll('[data-jump-filter]').forEach((card) => {
    card.addEventListener('click', () => {
      const filter = card.getAttribute('data-jump-filter');
      applyServiceFilter(filter);
      const target = document.getElementById('services');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------- 4. Pre-fill Service Selector from Links ---------- */
  const serviceSelect = document.getElementById('inqService');
  document.querySelectorAll('[data-prefill-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const val = link.getAttribute('data-prefill-service');
      if (serviceSelect && val) {
        serviceSelect.value = val;
      }
    });
  });

  /* ---------- 5. Consultation Time Slots in Visitor's Time Zone ---------- */
  const tzSelect = document.getElementById('timezoneSelect');
  const slotList = document.getElementById('slotList');
  const selectedSlotNote = document.getElementById('selectedSlotNote');

  const detectedTz = (() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Manila';
    } catch {
      return 'Asia/Manila';
    }
  })();

  const presetZones = [
    detectedTz,
    'Asia/Manila',
    'Asia/Singapore',
    'Australia/Sydney',
    'Asia/Tokyo',
    'Asia/Dubai',
    'Europe/London',
    'America/New_York',
    'America/Los_Angeles'
  ];

  // Deduplicate keeping detectedTz first
  const uniqueZones = Array.from(new Set(presetZones));

  // Fixed UTC consultation anchors (next week Tue/Wed/Thu/Fri overlapping PH hours)
  const baseSlotsUtc = [
    { id: 'slot-1', utcIso: '2026-12-01T02:00:00Z' }, // 10:00 AM Manila
    { id: 'slot-2', utcIso: '2026-12-01T07:00:00Z' }, // 3:00 PM Manila
    { id: 'slot-3', utcIso: '2026-12-02T13:00:00Z' }, // 9:00 PM Manila (Morning US / Afternoon EU)
    { id: 'slot-4', utcIso: '2026-12-03T05:30:00Z' }  // 1:30 PM Manila
  ];

  let selectedSlotLabel = '';

  function formatSlotInTz(utcIso, tz) {
    const d = new Date(utcIso);
    const dayStr = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    }).format(d);
    const timeStr = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short'
    }).format(d);
    return { dayStr, timeStr };
  }

  function renderSlots() {
    if (!slotList || !tzSelect) return;
    const tz = tzSelect.value;
    slotList.innerHTML = '';

    baseSlotsUtc.forEach((slot) => {
      const { dayStr, timeStr } = formatSlotInTz(slot.utcIso, tz);
      const fullLabel = `${dayStr}, ${timeStr} (${tz})`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-option' + (selectedSlotLabel === fullLabel ? ' is-selected' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(selectedSlotLabel === fullLabel));
      btn.innerHTML =
        `<span class="slot-option__day">${dayStr}</span>` +
        `<span class="slot-option__time">${timeStr}</span>`;

      btn.addEventListener('click', () => {
        if (selectedSlotLabel === fullLabel) {
          selectedSlotLabel = '';
        } else {
          selectedSlotLabel = fullLabel;
        }
        renderSlots();
        updateSlotNote();
      });
      slotList.appendChild(btn);
    });
  }

  function updateSlotNote() {
    if (!selectedSlotNote) return;
    if (selectedSlotLabel) {
      selectedSlotNote.textContent = `Selected call slot: ${selectedSlotLabel}`;
    } else {
      selectedSlotNote.textContent = 'No call slot selected (email reply within 1 business day).';
    }
  }

  if (tzSelect) {
    uniqueZones.forEach((tz, idx) => {
      const opt = document.createElement('option');
      opt.value = tz;
      opt.textContent = idx === 0 ? `${tz} (Detected local time)` : tz;
      tzSelect.appendChild(opt);
    });
    tzSelect.addEventListener('change', () => {
      selectedSlotLabel = '';
      renderSlots();
      updateSlotNote();
    });
    renderSlots();
  }

  /* ---------- 6. Project Inquiry Form Submission ---------- */
  const form = document.getElementById('projectInquiryForm');
  const confirmation = document.getElementById('inquiryConfirmation');
  const summaryEl = document.getElementById('inquirySummary');
  const resetBtn = document.getElementById('resetInquiryBtn');

  if (form && confirmation && summaryEl) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const business = form.business.value.trim();
      const email = form.email.value.trim();
      const problem = form.problem.value.trim();

      if (!name || !business || !email || !problem) {
        const firstEmpty = [form.name, form.business, form.email, form.problem].find((el) => !el.value.trim());
        if (firstEmpty) {
          firstEmpty.focus();
          firstEmpty.reportValidity();
        }
        return;
      }

      const tz = tzSelect ? tzSelect.value : detectedTz;
      const service = form.service.value;
      const markets = form.markets.value.trim();
      const teamLocation = form.teamLocation.value.trim();
      const budget = form.budget.value.trim();
      const currency = form.currency.value;

      const rows = [
        ['Contact', `${name} · ${business}`],
        ['Reply email', email],
        ['Focus area', service],
        ['Time zone', tz],
        ['Consultation slot', selectedSlotLabel || `Email follow-up first (${tz})`]
      ];

      if (teamLocation) rows.push(['Team base', teamLocation]);
      if (markets) rows.push(['Markets served', markets]);
      if (budget) rows.push(['Indicated budget', `${currency} ${budget}`]);
      rows.push(['Where work gets stuck', problem]);

      summaryEl.innerHTML = rows
        .map(([k, v]) => `<div><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`)
        .join('');

      form.style.display = 'none';
      confirmation.classList.add('is-visible');
      confirmation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        selectedSlotLabel = '';
        renderSlots();
        updateSlotNote();
        confirmation.classList.remove('is-visible');
        form.style.display = '';
      });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
})();
