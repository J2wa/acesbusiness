/* ==========================================================================
   SAMPLE 1 — Atelier Maris Salon Marketing & Booking Engine
   ========================================================================== */

(function () {
  'use strict';

  const SERVICES = [
    {
      id: 'weekday-cut',
      name: 'Weekday Haircut & Blowout',
      desc: 'Wash, tailored precision cut & signature brush blowout',
      duration: '45 min',
      basePrice: 950,
      promoPrice: 808,
      promoEligible: true
    },
    {
      id: 'signature-cut',
      name: 'Precision Haircut & Style',
      desc: 'Consultation, scalp wash, cut & thermal styling',
      duration: '45 min',
      basePrice: 950,
      promoPrice: 950,
      promoEligible: false
    },
    {
      id: 'scalp-spa',
      name: 'Botanical Scalp Detox Spa',
      desc: 'Essential oil steam, exfoliation & relaxing massage',
      duration: '60 min',
      basePrice: 1650,
      promoPrice: 1650,
      promoEligible: false
    },
    {
      id: 'balayage',
      name: 'Dimensional Balayage & Gloss',
      desc: 'Hand-painted highlights, bond builder & toning gloss',
      duration: '150 min',
      basePrice: 4200,
      promoPrice: 4200,
      promoEligible: false
    },
    {
      id: 'express-trim',
      name: 'Express Fringe & Clean-Up Trim',
      desc: 'Quick dry trim between full appointments',
      duration: '30 min',
      basePrice: 650,
      promoPrice: 650,
      promoEligible: false
    }
  ];

  const STYLISTS = [
    { id: 'Maris', name: 'Maris', full: 'Maris Santos', role: 'Director' },
    { id: 'Rico', name: 'Rico', full: 'Rico Dizon', role: 'Senior' },
    { id: 'Lea', name: 'Lea', full: 'Lea Cruz', role: 'Color & Scalp' }
  ];

  const TIME_SLOTS = ['10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];

  // Fictional initial schedule records
  let appointments = [
    {
      ref: 'AM-2401',
      client: 'Sofia Lim',
      phone: '+63 917 441 0201',
      service: 'Botanical Scalp Detox Spa',
      price: 1650,
      duration: '60 min',
      stylist: 'Lea',
      day: 'Thu, Dec 3',
      time: '11:30 AM',
      source: 'Returning Client',
      isPromo: false,
      status: 'Confirmed'
    },
    {
      ref: 'AM-2402',
      client: 'Marco Tan',
      phone: '+63 917 882 1190',
      service: 'Precision Haircut & Style',
      price: 950,
      duration: '45 min',
      stylist: 'Rico',
      day: 'Thu, Dec 3',
      time: '10:00 AM',
      source: 'Google Search',
      isPromo: false,
      status: 'Confirmed'
    },
    {
      ref: 'AM-2403',
      client: 'Bianca Soriano',
      phone: '+63 918 302 9921',
      service: 'Weekday Haircut & Blowout',
      price: 808,
      duration: '45 min',
      stylist: 'Maris',
      day: 'Tue, Dec 1',
      time: '1:00 PM',
      source: 'Weekday Haircut Promo',
      isPromo: true,
      status: 'Confirmed'
    },
    {
      ref: 'AM-2404',
      client: 'Andrea Uy',
      phone: '+63 917 610 4430',
      service: 'Dimensional Balayage & Gloss',
      price: 4200,
      duration: '150 min',
      stylist: 'Lea',
      day: 'Wed, Dec 2',
      time: '2:30 PM',
      source: 'Instagram Bio',
      isPromo: false,
      status: 'Confirmed'
    },
    {
      ref: 'AM-2405',
      client: 'Patricia Gomez',
      phone: '+63 917 702 3319',
      service: 'Weekday Haircut & Blowout',
      price: 808,
      duration: '45 min',
      stylist: 'Maris',
      day: 'Thu, Dec 3',
      time: '4:00 PM',
      source: 'Weekday Haircut Promo',
      isPromo: true,
      status: 'Confirmed'
    }
  ];

  // App state
  let promoActive = false;
  let selectedServiceId = 'weekday-cut';
  let selectedStylist = 'Maris';
  let selectedDay = 'Thu, Dec 3';
  let selectedTime = '1:00 PM';
  let deskDay = 'Thu, Dec 3';
  let selectedApptRef = 'AM-2405';
  let latestCustomerRef = null;
  let refCounter = 2409;

  // Walkthrough tracker state
  const progress = { promo: false, booked: false, rescheduled: false };

  // DOM Elements
  const serviceMenuList = document.getElementById('serviceMenuList');
  const promoActiveBanner = document.getElementById('promoActiveBanner');
  const bookingSelectedSummary = document.getElementById('bookingSelectedSummary');
  const stylistPicker = document.getElementById('stylistPicker');
  const bookDayEl = document.getElementById('bookDay');
  const timeSlotPicker = document.getElementById('timeSlotPicker');
  const salonBookingForm = document.getElementById('salonBookingForm');
  const confirmationCard = document.getElementById('confirmationCard');
  const confirmRefBadge = document.getElementById('confirmRefBadge');
  const confirmMsgBody = document.getElementById('confirmMsgBody');
  const deskMetrics = document.getElementById('deskMetrics');
  const staffCalendarBody = document.getElementById('staffCalendarBody');
  const deskDayTabs = document.getElementById('deskDayTabs');
  const reschedClientBox = document.getElementById('reschedClientBox');
  const reschedStylist = document.getElementById('reschedStylist');
  const reschedDay = document.getElementById('reschedDay');
  const reschedTime = document.getElementById('reschedTime');
  const reschedStatus = document.getElementById('reschedStatus');
  const rescheduleForm = document.getElementById('rescheduleForm');
  const reschedAlert = document.getElementById('reschedAlert');

  function getService(id) {
    return SERVICES.find((s) => s.id === id) || SERVICES[0];
  }

  function getPrice(service) {
    return promoActive && service.promoEligible ? service.promoPrice : service.basePrice;
  }

  function isSlotTaken(day, time, stylist, ignoreRef) {
    return appointments.some(
      (a) => a.day === day && a.time === time && a.stylist === stylist && a.ref !== ignoreRef
    );
  }

  function updateTracker() {
    const s1 = document.getElementById('trackerStep1');
    const s2 = document.getElementById('trackerStep2');
    const s3 = document.getElementById('trackerStep3');
    const s4 = document.getElementById('trackerStep4');
    if (!s1) return;

    [s1, s2, s3, s4].forEach((el) => el.classList.remove('is-done', 'is-current'));

    if (progress.promo) s1.classList.add('is-done');
    else s1.classList.add('is-current');

    if (progress.booked) {
      s2.classList.add('is-done');
      s3.classList.add('is-done');
    } else if (progress.promo) {
      s2.classList.add('is-current');
    }

    if (progress.rescheduled) {
      s4.classList.add('is-done');
    } else if (progress.booked) {
      s4.classList.add('is-current');
    }
  }

  function renderServiceMenu() {
    if (!serviceMenuList) return;
    promoActiveBanner.classList.toggle('is-active', promoActive);

    serviceMenuList.innerHTML = SERVICES.map((s) => {
      const price = getPrice(s);
      const isSelected = s.id === selectedServiceId;
      const showPromoTag = promoActive && s.promoEligible;
      return `
        <button type="button" class="menu-item ${isSelected ? 'is-selected' : ''}" data-service-id="${s.id}">
          <span>
            <span class="menu-item__name">${s.name}</span>
            <span class="menu-item__desc">${s.desc}</span>
            ${showPromoTag ? '<span class="menu-item__promo-tag">15% Off · Weekday Promo</span>' : ''}
          </span>
          <span class="menu-item__right">
            <span class="menu-item__price">₱${price.toLocaleString()}</span>
            <span class="menu-item__dur">${s.duration}</span>
          </span>
        </button>
      `;
    }).join('');

    serviceMenuList.querySelectorAll('[data-service-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedServiceId = btn.getAttribute('data-service-id');
        renderServiceMenu();
        renderBookingSummary();
      });
    });

    renderBookingSummary();
  }

  function renderBookingSummary() {
    const svc = getService(selectedServiceId);
    const price = getPrice(svc);
    const promoText = promoActive && svc.promoEligible ? ' · Weekday Promo applied' : '';
    bookingSelectedSummary.textContent = `Selected: ${svc.name} · ${svc.duration} · ₱${price.toLocaleString()}${promoText}`;
  }

  function renderStylistPicker() {
    stylistPicker.innerHTML = STYLISTS.map((st) => `
      <button type="button" class="choice-chip ${selectedStylist === st.id ? 'is-active' : ''}" data-stylist="${st.id}">
        <strong>${st.name}</strong>
        <span>${st.role}</span>
      </button>
    `).join('');

    stylistPicker.querySelectorAll('[data-stylist]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedStylist = btn.getAttribute('data-stylist');
        renderStylistPicker();
        renderTimeSlots();
      });
    });
  }

  function renderTimeSlots() {
    // Ensure selectedTime is valid; if taken, auto-pick first available
    if (isSlotTaken(selectedDay, selectedTime, selectedStylist)) {
      const firstOpen = TIME_SLOTS.find((t) => !isSlotTaken(selectedDay, t, selectedStylist));
      selectedTime = firstOpen || '';
    }

    timeSlotPicker.innerHTML = TIME_SLOTS.map((slot) => {
      const taken = isSlotTaken(selectedDay, slot, selectedStylist);
      const active = !taken && selectedTime === slot;
      return `
        <button type="button" class="time-chip ${active ? 'is-active' : ''}" data-slot="${slot}" ${taken ? 'disabled title="Booked on staff calendar"' : ''}>
          ${slot}
        </button>
      `;
    }).join('');

    timeSlotPicker.querySelectorAll('[data-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedTime = btn.getAttribute('data-slot');
        renderTimeSlots();
      });
    });
  }

  function renderConfirmation(appt, wasRescheduled) {
    if (!appt) return;
    confirmationCard.classList.add('is-visible');
    confirmRefBadge.textContent = `REF #${appt.ref}`;
    const stylistObj = STYLISTS.find((s) => s.id === appt.stylist);
    const headerNote = wasRescheduled
      ? `<p style="color:var(--s1-terracotta); font-weight:700;">↻ Updated by Reception Desk — Reschedule Confirmed</p>`
      : `<p style="color:var(--s1-sage); font-weight:700;">✓ Confirmed — See you at Atelier Maris!</p>`;

    confirmMsgBody.innerHTML = `
      ${headerNote}
      <p>Hi <strong>${escapeHtml(appt.client)}</strong>, your appointment for <strong>${escapeHtml(appt.service)}</strong> (₱${appt.price.toLocaleString()} · ${appt.duration}) is set with <strong>${stylistObj ? stylistObj.full : appt.stylist}</strong> on <strong>${appt.day} at ${appt.time}</strong>.</p>
      <p style="font-size:12px; color:var(--s1-muted);">Source: ${escapeHtml(appt.source)} · Reply to ${escapeHtml(appt.phone)} or tap here if you need to adjust your time.</p>
    `;
  }

  function renderDeskMetrics() {
    const dayAppts = appointments.filter((a) => a.day === deskDay);
    const totalSlots = TIME_SLOTS.length * STYLISTS.length;
    const openSlots = Math.max(0, totalSlots - dayAppts.length);
    const promoCount = appointments.filter((a) => a.isPromo).length;
    const totalRevenue = appointments.reduce((sum, a) => sum + a.price, 0);

    deskMetrics.innerHTML = `
      <div class="desk-kpi">
        <span>Bookings on ${deskDay}</span>
        <strong>${dayAppts.length}</strong>
        <small>${openSlots} open chair slots left</small>
      </div>
      <div class="desk-kpi">
        <span>From “Weekday haircut” promo</span>
        <strong>${promoCount}</strong>
        <small>Attributed automatically</small>
      </div>
      <div class="desk-kpi">
        <span>Total week bookings</span>
        <strong>${appointments.length}</strong>
        <small>Across 3 stylists</small>
      </div>
      <div class="desk-kpi">
        <span>Scheduled service value</span>
        <strong>₱${totalRevenue.toLocaleString()}</strong>
        <small>Tue – Thu pipeline</small>
      </div>
    `;
  }

  function renderStaffCalendar() {
    deskDayTabs.querySelectorAll('.day-tab').forEach((tab) => {
      tab.classList.toggle('is-active', tab.getAttribute('data-day') === deskDay);
    });

    staffCalendarBody.innerHTML = TIME_SLOTS.map((slot) => {
      const cells = STYLISTS.map((st) => {
        const appt = appointments.find((a) => a.day === deskDay && a.time === slot && a.stylist === st.id);
        if (!appt) {
          return `<td><div class="cal-open">Open slot</div></td>`;
        }
        const badgeClass =
          appt.status === 'Rescheduled'
            ? 'appt-pill__badge appt-pill__badge--moved'
            : appt.isPromo
            ? 'appt-pill__badge'
            : 'appt-pill__badge appt-pill__badge--std';
        const badgeText =
          appt.status === 'Rescheduled'
            ? 'Moved'
            : appt.isPromo
            ? 'Promo'
            : appt.status;
        return `
          <td>
            <button type="button" class="appt-pill ${appt.isPromo ? 'is-promo' : ''} ${selectedApptRef === appt.ref ? 'is-selected' : ''}" data-appt-ref="${appt.ref}">
              <div class="appt-pill__top">
                <span class="appt-pill__client">${escapeHtml(appt.client)}</span>
                <span class="${badgeClass}">${badgeText}</span>
              </div>
              <div class="appt-pill__service">${escapeHtml(appt.service)}</div>
              <div class="appt-pill__ref">#${appt.ref} · ₱${appt.price.toLocaleString()}</div>
            </button>
          </td>
        `;
      }).join('');
      return `<tr><td>${slot}</td>${cells}</tr>`;
    }).join('');

    staffCalendarBody.querySelectorAll('[data-appt-ref]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedApptRef = btn.getAttribute('data-appt-ref');
        loadRescheduleDrawer();
        renderStaffCalendar();
      });
    });

    renderDeskMetrics();
  }

  function loadRescheduleDrawer() {
    const appt = appointments.find((a) => a.ref === selectedApptRef);
    if (!appt) return;
    reschedClientBox.innerHTML = `
      <strong>${escapeHtml(appt.client)}</strong> <span style="font-family:var(--s1-mono); font-size:11.5px; color:var(--s1-muted);">#${appt.ref}</span><br>
      <span>${escapeHtml(appt.service)} (${appt.duration})</span><br>
      <span style="font-size:12px; color:var(--s1-terracotta); font-weight:600;">Source: ${escapeHtml(appt.source)}</span>
    `;
    reschedStylist.value = appt.stylist;
    reschedDay.value = appt.day;
    reschedTime.value = appt.time;
    reschedStatus.value = appt.status;
  }

  /* ---------- Event Listeners ---------- */
  function activateWeekdayPromo() {
    promoActive = true;
    selectedServiceId = 'weekday-cut';
    progress.promo = true;
    updateTracker();
    renderServiceMenu();
    document.getElementById('mobile-services').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  const tapPromoBtn = document.getElementById('tapPromoBtn');
  const heroStartPromoBtn = document.getElementById('heroStartPromoBtn');
  const clearPromoBtn = document.getElementById('clearPromoBtn');

  if (tapPromoBtn) tapPromoBtn.addEventListener('click', activateWeekdayPromo);
  if (heroStartPromoBtn) heroStartPromoBtn.addEventListener('click', activateWeekdayPromo);
  if (clearPromoBtn) {
    clearPromoBtn.addEventListener('click', () => {
      promoActive = false;
      renderServiceMenu();
    });
  }

  if (bookDayEl) {
    bookDayEl.addEventListener('change', () => {
      selectedDay = bookDayEl.value;
      renderTimeSlots();
    });
  }

  if (salonBookingForm) {
    salonBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!selectedTime) {
        alert('All slots for this stylist on that day are booked. Please choose another stylist or day.');
        return;
      }
      const client = document.getElementById('clientName').value.trim() || 'Guest Client';
      const phone = document.getElementById('clientPhone').value.trim() || '+63 917 555 0100';
      const svc = getService(selectedServiceId);
      const price = getPrice(svc);
      const isPromoBooking = promoActive && svc.promoEligible;

      const newAppt = {
        ref: `AM-${refCounter++}`,
        client,
        phone,
        service: svc.name,
        price,
        duration: svc.duration,
        stylist: selectedStylist,
        day: selectedDay,
        time: selectedTime,
        source: isPromoBooking ? 'Weekday Haircut Promo' : 'Direct Website Menu',
        isPromo: isPromoBooking,
        status: 'Confirmed'
      };

      appointments.push(newAppt);
      latestCustomerRef = newAppt.ref;
      selectedApptRef = newAppt.ref;
      deskDay = newAppt.day;
      progress.booked = true;

      updateTracker();
      renderConfirmation(newAppt, false);
      renderTimeSlots();
      renderStaffCalendar();
      loadRescheduleDrawer();
    });
  }

  if (deskDayTabs) {
    deskDayTabs.querySelectorAll('.day-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        deskDay = tab.getAttribute('data-day');
        renderStaffCalendar();
      });
    });
  }

  if (rescheduleForm) {
    rescheduleForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const appt = appointments.find((a) => a.ref === selectedApptRef);
      if (!appt) return;

      const nextStylist = reschedStylist.value;
      const nextDay = reschedDay.value;
      const nextTime = reschedTime.value;
      const nextStatus = reschedStatus.value;

      if (isSlotTaken(nextDay, nextTime, nextStylist, appt.ref)) {
        reschedAlert.className = 'resched-alert is-err';
        reschedAlert.textContent = `Conflict: ${nextStylist} already has a booking on ${nextDay} at ${nextTime}. Pick another slot.`;
        return;
      }

      const moved = appt.day !== nextDay || appt.time !== nextTime || appt.stylist !== nextStylist;
      appt.stylist = nextStylist;
      appt.day = nextDay;
      appt.time = nextTime;
      appt.status = moved ? 'Rescheduled' : nextStatus;
      deskDay = appt.day;

      progress.rescheduled = true;
      updateTracker();
      renderTimeSlots();
      renderStaffCalendar();
      loadRescheduleDrawer();

      if (latestCustomerRef === appt.ref) {
        renderConfirmation(appt, true);
      }

      reschedAlert.className = 'resched-alert is-ok';
      reschedAlert.textContent = `✓ Saved #${appt.ref}: ${appt.client} moved to ${appt.stylist} on ${appt.day} at ${appt.time}. Updated confirmation sent.`;
    });
  }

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
  renderServiceMenu();
  renderStylistPicker();
  renderTimeSlots();
  renderStaffCalendar();
  loadRescheduleDrawer();
})();
