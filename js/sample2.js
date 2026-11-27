/* ==========================================================================
   SAMPLE 2 — Courtline Pickleball Club Booking Engine
   ========================================================================== */

(function () {
  'use strict';

  const COURTS = [
    { id: 1, name: 'Court 1', type: 'Indoor', rate: 900 },
    { id: 2, name: 'Court 2', type: 'Indoor', rate: 900 },
    { id: 3, name: 'Court 3', type: 'Indoor', rate: 900 },
    { id: 4, name: 'Court 4', type: 'Indoor', rate: 900 },
    { id: 5, name: 'Court 5', type: 'Covered', rate: 650 },
    { id: 6, name: 'Court 6', type: 'Covered', rate: 650 }
  ];

  const TIMES = ['4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'];

  let bookings = [
    { pass: 'PB-8835', day: 'Today', time: '5:00 PM', courtId: 1, player: 'Ramon & Crew', rentals: '2 Paddles', total: 1200, status: 'Checked In', mine: false },
    { pass: 'PB-8836', day: 'Today', time: '6:00 PM', courtId: 1, player: 'BGC Dinkers', rentals: 'Ball Tube', total: 980, status: 'Confirmed', mine: false },
    { pass: 'PB-8837', day: 'Today', time: '6:00 PM', courtId: 3, player: 'Coach Leo Clinic', rentals: 'Ball Machine', total: 1300, status: 'Checked In', mine: false },
    { pass: 'PB-8838', day: 'Today', time: '7:00 PM', courtId: 2, player: 'Sienna V.', rentals: '4 Paddles', total: 1500, status: 'Confirmed', mine: false },
    { pass: 'PB-8839', day: 'Today', time: '5:00 PM', courtId: 5, player: 'Ortigas Rally', rentals: 'None', total: 650, status: 'Checked In', mine: false },
    { pass: 'PB-8840', day: 'Tomorrow', time: '6:00 PM', courtId: 2, player: 'Weekend Smashers', rentals: '2 Paddles', total: 1200, status: 'Confirmed', mine: false }
  ];

  let openPlaySessions = [
    { id: 'op-1', title: 'Morning Social Doubles', level: '2.5 – 3.0 Beginner', time: 'Sat · 8:00 AM – 10:00 AM', court: 'Courts 5 & 6', price: 250, capacity: 12, joined: 9, userJoined: false },
    { id: 'op-2', title: 'After-Work All-Levels Mixer', level: '3.0 – 3.5 Intermediate', time: 'Today · 7:00 PM – 9:00 PM', court: 'Courts 4 & 5', price: 280, capacity: 16, joined: 13, userJoined: false },
    { id: 'op-3', title: 'Competitive King-of-the-Court', level: '4.0+ DUPR', time: 'Sun · 5:00 PM – 7:00 PM', court: 'Courts 1 & 2', price: 320, capacity: 12, joined: 10, userJoined: false }
  ];

  let activeDay = 'Today';
  let selectedCourtId = 2;
  let selectedTime = '6:00 PM';
  let passSeq = 8841;

  // DOM refs
  const dayTabs = document.getElementById('dayTabs');
  const courtTableBody = document.getElementById('courtTableBody');
  const selectedSlotBanner = document.getElementById('selectedSlotBanner');
  const pbPlayerName = document.getElementById('pbPlayerName');
  const pbPlayers = document.getElementById('pbPlayers');
  const paddleQty = document.getElementById('paddleQty');
  const addBalls = document.getElementById('addBalls');
  const addMachine = document.getElementById('addMachine');
  const pbTotalPrice = document.getElementById('pbTotalPrice');
  const splitPerPlayer = document.getElementById('splitPerPlayer');
  const courtBookingForm = document.getElementById('courtBookingForm');
  const courtPassCard = document.getElementById('courtPassCard');
  const passCode = document.getElementById('passCode');
  const passDetails = document.getElementById('passDetails');
  const openPlayGrid = document.getElementById('openPlayGrid');
  const pbKpis = document.getElementById('pbKpis');
  const deskBookingsBody = document.getElementById('deskBookingsBody');
  const quickBookDemoBtn = document.getElementById('quickBookDemoBtn');

  function getCourt(id) {
    return COURTS.find((c) => c.id === id) || COURTS[0];
  }

  function findBooking(day, time, courtId) {
    return bookings.find((b) => b.day === day && b.time === time && b.courtId === courtId);
  }

  function calcTotal() {
    const court = getCourt(selectedCourtId);
    const paddles = parseInt(paddleQty.value, 10) || 0;
    const ballsCost = addBalls.checked ? 80 : 0;
    const machineCost = addMachine.checked ? 400 : 0;
    return court.rate + paddles * 150 + ballsCost + machineCost;
  }

  function updateSummary() {
    const court = getCourt(selectedCourtId);
    const total = calcTotal();
    const players = parseInt(pbPlayers.value, 10) || 4;
    const each = Math.ceil(total / players);

    selectedSlotBanner.textContent = `Selected: ${court.name} (${court.type}) · ${activeDay} at ${selectedTime}`;
    pbTotalPrice.textContent = `₱${total.toLocaleString()}`;
    splitPerPlayer.textContent = `₱${each.toLocaleString()} per player (÷ ${players})`;
  }

  function renderCourtGrid() {
    dayTabs.querySelectorAll('.pb-tab').forEach((t) => {
      t.classList.toggle('is-active', t.getAttribute('data-day') === activeDay);
    });

    courtTableBody.innerHTML = TIMES.map((time) => {
      const cells = COURTS.map((c) => {
        const existing = findBooking(activeDay, time, c.id);
        if (existing) {
          const cls = existing.mine ? 'slot-cell is-mine' : 'slot-cell is-booked';
          return `<td><button type="button" class="${cls}" disabled>${existing.mine ? '✓ Yours' : 'Booked'}<br><span style="font-size:10px; font-weight:500;">${escapeHtml(existing.player)}</span></button></td>`;
        }
        const isSel = selectedCourtId === c.id && selectedTime === time;
        return `<td><button type="button" class="slot-cell ${isSel ? 'is-selected' : ''}" data-pick-court="${c.id}" data-pick-time="${time}">${isSel ? 'Selected' : `₱${c.rate}`}</button></td>`;
      }).join('');
      return `<tr><td>${time}</td>${cells}</tr>`;
    }).join('');

    courtTableBody.querySelectorAll('[data-pick-court]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedCourtId = parseInt(btn.getAttribute('data-pick-court'), 10);
        selectedTime = btn.getAttribute('data-pick-time');
        renderCourtGrid();
        updateSummary();
      });
    });
  }

  function renderOpenPlay() {
    openPlayGrid.innerHTML = openPlaySessions.map((s) => {
      const spotsLeft = Math.max(0, s.capacity - s.joined);
      return `
        <article class="op-card">
          <div class="op-card__top">
            <span class="op-level">${s.level}</span>
            <strong style="font-family:var(--pb-mono); font-size:13px; color:var(--pb-navy);">₱${s.price}/player</strong>
          </div>
          <h3>${s.title}</h3>
          <div style="font-size:13px; color:var(--pb-body);">${s.time} · ${s.court}</div>
          <div style="font-size:12.5px; color:var(--pb-muted);">${s.joined} / ${s.capacity} players booked (${spotsLeft} spots left)</div>
          <button type="button" class="pb-btn ${s.userJoined ? 'pb-btn--outline' : 'pb-btn--navy'} pb-btn--sm" data-join-op="${s.id}" ${!s.userJoined && spotsLeft === 0 ? 'disabled' : ''}>
            ${s.userJoined ? '✓ Spot Reserved (Leave)' : 'Reserve 1 Open Play Spot →'}
          </button>
        </article>
      `;
    }).join('');

    openPlayGrid.querySelectorAll('[data-join-op]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sess = openPlaySessions.find((x) => x.id === btn.getAttribute('data-join-op'));
        if (!sess) return;
        if (sess.userJoined) {
          sess.userJoined = false;
          sess.joined -= 1;
        } else if (sess.joined < sess.capacity) {
          sess.userJoined = true;
          sess.joined += 1;
        }
        renderOpenPlay();
        renderDesk();
      });
    });
  }

  function renderDesk() {
    const todayBookings = bookings.filter((b) => b.day === 'Today');
    const totalSlots = COURTS.length * TIMES.length;
    const util = Math.round((todayBookings.length / totalSlots) * 100);
    const courtRev = bookings.reduce((sum, b) => sum + b.total, 0);
    const opRev = openPlaySessions.reduce((sum, s) => sum + s.joined * s.price, 0);
    const checkedIn = bookings.filter((b) => b.status === 'Checked In').length;

    pbKpis.innerHTML = `
      <div class="pb-kpi">
        <span>Today's Court Utilization</span>
        <strong>${util}%</strong>
      </div>
      <div class="pb-kpi">
        <span>Active Reservations</span>
        <strong>${bookings.length}</strong>
      </div>
      <div class="pb-kpi">
        <span>Checked In at Gate</span>
        <strong>${checkedIn} / ${bookings.length}</strong>
      </div>
      <div class="pb-kpi">
        <span>Court + Open Play Revenue</span>
        <strong>₱${(courtRev + opRev).toLocaleString()}</strong>
      </div>
    `;

    deskBookingsBody.innerHTML = [...bookings].reverse().map((b) => {
      const court = getCourt(b.courtId);
      const isIn = b.status === 'Checked In';
      return `
        <tr style="${b.mine ? 'background:var(--pb-lime-soft);' : ''}">
          <td style="font-family:var(--pb-mono); font-weight:700;">${b.pass}</td>
          <td><strong>${escapeHtml(b.player)}</strong></td>
          <td>${b.day} · ${b.time}</td>
          <td>${court.name} (${court.type})</td>
          <td>${escapeHtml(b.rentals)}</td>
          <td style="font-family:var(--pb-mono); font-weight:700;">₱${b.total.toLocaleString()}</td>
          <td>
            <button type="button" class="pb-btn ${isIn ? 'pb-btn--outline' : 'pb-btn--primary'} pb-btn--sm" data-checkin="${b.pass}">
              ${isIn ? 'Checked In ✓' : 'Check In Player'}
            </button>
          </td>
        </tr>
      `;
    }).join('');

    deskBookingsBody.querySelectorAll('[data-checkin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const b = bookings.find((x) => x.pass === btn.getAttribute('data-checkin'));
        if (!b) return;
        b.status = b.status === 'Checked In' ? 'Confirmed' : 'Checked In';
        renderDesk();
      });
    });
  }

  /* ---------- Events ---------- */
  dayTabs.querySelectorAll('.pb-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeDay = tab.getAttribute('data-day');
      // Auto-select first open slot on the new day if current is taken
      if (findBooking(activeDay, selectedTime, selectedCourtId)) {
        outer: for (const t of TIMES) {
          for (const c of COURTS) {
            if (!findBooking(activeDay, t, c.id)) {
              selectedTime = t;
              selectedCourtId = c.id;
              break outer;
            }
          }
        }
      }
      renderCourtGrid();
      updateSummary();
    });
  });

  [pbPlayers, paddleQty, addBalls, addMachine].forEach((el) => {
    el.addEventListener('change', updateSummary);
  });

  quickBookDemoBtn.addEventListener('click', () => {
    activeDay = 'Today';
    if (!findBooking('Today', '6:00 PM', 2)) {
      selectedCourtId = 2;
      selectedTime = '6:00 PM';
    }
    paddleQty.value = '4';
    addBalls.checked = true;
    addMachine.checked = false;
    pbPlayers.value = '4';
    renderCourtGrid();
    updateSummary();
    document.getElementById('bookingPanel').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  courtBookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (findBooking(activeDay, selectedTime, selectedCourtId)) {
      alert('That court slot is already reserved. Tap any green open slot on the grid.');
      return;
    }

    const court = getCourt(selectedCourtId);
    const total = calcTotal();
    const player = pbPlayerName.value.trim() || 'Guest Player';
    const paddles = parseInt(paddleQty.value, 10) || 0;
    const rentalList = [];
    if (paddles > 0) rentalList.push(`${paddles} Paddles`);
    if (addBalls.checked) rentalList.push('Ball Tube');
    if (addMachine.checked) rentalList.push('Ball Machine');
    const rentalsText = rentalList.length ? rentalList.join(', ') : 'None';

    const newBooking = {
      pass: `PB-${passSeq++}`,
      day: activeDay,
      time: selectedTime,
      courtId: selectedCourtId,
      player,
      rentals: rentalsText,
      total,
      status: 'Confirmed',
      mine: true
    };

    bookings.push(newBooking);

    courtPassCard.classList.add('is-visible');
    passCode.textContent = newBooking.pass;
    passDetails.innerHTML = `
      <strong>${escapeHtml(player)}</strong> · ${court.name} (${court.type})<br>
      ${activeDay} at <strong>${selectedTime}</strong> · Rentals: ${escapeHtml(rentalsText)}<br>
      Paid: <strong>₱${total.toLocaleString()}</strong> — Live at Front Desk below.
    `;

    // Advance selection to next open slot so player can book again easily
    for (const c of COURTS) {
      if (!findBooking(activeDay, selectedTime, c.id)) {
        selectedCourtId = c.id;
        break;
      }
    }

    renderCourtGrid();
    updateSummary();
    renderDesk();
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
  renderCourtGrid();
  updateSummary();
  renderOpenPlay();
  renderDesk();
})();
