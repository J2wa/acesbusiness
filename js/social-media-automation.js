/* ==========================================================================
   ACES Business — Social Media & Lead Automation Interactive Demo Engine
   Single-source-of-truth simulated state across all 6 dashboard views.
   Zero external API calls; purely client-side sample data.
   ========================================================================== */

(function () {
  'use strict';

  const MINS_SAVED_PER_AUTO_STEP = 6;

  function createInitialState() {
    return {
      activeTab: 'overview',
      overviewChannel: 'all',
      overviewPeriod: '7d',
      inboxChannel: 'all',
      inboxOwner: 'all',
      selectedThreadId: 'thr-salon',
      campaignChannel: 'all',
      salonStep: 0, // 0=idle, 1=inquiry, 2=replied, 3=booked, -1=handover
      processedEvents: {},
      wfTrigger: 'ig_dm_booking',
      wfAction: 'offer_slots_book',
      wfTrace: null,
      threads: [
        {
          id: 'thr-realestate',
          customer: 'Marco Tan',
          handle: 'FB Messenger',
          channel: 'Facebook Messenger',
          period: '7d',
          owner: 'Automated',
          paused: false,
          handoverNote: null,
          leadId: 'lead-re',
          messages: [
            { from: 'in', who: 'Marco Tan', time: '09:14', text: 'Hi, how much is the 2BR Makati condo in your ad?' },
            { from: 'out', who: 'ACES Specialist (Simulated)', time: '09:14', text: 'Hi Marco! Our 2BR Makati units start at ₱9.4M (bank financing available). What target budget and viewing day work best for you?' },
            { from: 'in', who: 'Marco Tan', time: '09:16', text: 'Budget around ₱10M. Prefer Sunday afternoon viewing.' }
          ]
        },
        {
          id: 'thr-cleaning',
          customer: 'Liza Uy',
          handle: '@lizauy',
          channel: 'FB Comment-to-DM',
          period: '30d',
          owner: 'Sales team',
          paused: true,
          handoverNote: {
            assignedTo: 'Rico · Cleaning Estimator',
            request: '2BR BGC condo deep clean (68 sqm) on Friday morning',
            nextAction: 'Approve ₱3,850 draft quote and send booking confirmation link'
          },
          leadId: 'lead-clean',
          messages: [
            { from: 'in', who: 'Liza Uy', time: 'Yesterday', text: 'Commented "How much?" on Deep Cleaning reel -> moved to DM.' },
            { from: 'out', who: 'ACES Specialist (Simulated)', time: 'Yesterday', text: 'Hi Liza! We sent our sample condo cleaning rates. Could you share your unit size, location, and preferred date?' },
            { from: 'in', who: 'Liza Uy', time: 'Yesterday', text: '68 sqm 2BR in BGC, Friday 9 AM please.' }
          ]
        }
      ],
      leads: [
        {
          id: 'lead-re',
          threadId: 'thr-realestate',
          name: 'Marco Tan',
          businessContext: '2BR Makati Condo Buyer',
          channel: 'Facebook Messenger',
          period: '7d',
          stage: 'Qualified',
          reason: 'Budget ₱10M matches ₱9.4M+ inventory; Sunday viewing requested',
          details: 'Budget: ₱10M · Pref: Sunday PM viewing',
          crmRecord: 'CRM-2041 (Simulated)',
          bookedSlot: null
        },
        {
          id: 'lead-clean',
          threadId: 'thr-cleaning',
          name: 'Liza Uy',
          businessContext: 'BGC Condo Deep Clean',
          channel: 'FB Comment-to-DM',
          period: '30d',
          stage: 'Handover',
          reason: 'Complete unit specs collected (68 sqm, BGC, Fri 9 AM); draft quote ready',
          details: '68 sqm · BGC · Fri 9:00 AM · Draft ₱3,850',
          crmRecord: 'CRM-2039 (Simulated)',
          bookedSlot: null
        }
      ],
      calendar: [
        {
          id: 'cal-1',
          leadId: null,
          title: 'Initial Color Consult — Hannah Lim',
          slot: 'Fri · 4:00 PM',
          channel: 'Instagram DM',
          period: '7d',
          tag: 'Simulated calendar entry'
        }
      ],
      posts: [
        {
          id: 'post-1',
          title: 'Weekend HydraGlow Facial Slots Open',
          channel: 'Instagram',
          date: 'Thu · 10:00 AM',
          status: 'Draft',
          caption: 'Two Saturday facial consultation slots left. Comment GLOW or DM us to reserve.'
        },
        {
          id: 'post-2',
          title: 'Makati 2BR Condo Walkthrough Reel',
          channel: 'Facebook',
          date: 'Fri · 6:00 PM',
          status: 'Scheduled',
          caption: 'Sunlight, 2 bedrooms, and flexible payment terms. Message us "2BR" for sample pricing.'
        },
        {
          id: 'post-3',
          title: 'BGC Condo Move-Out Cleaning Checklist',
          channel: 'Instagram',
          date: 'Mon · 9:00 AM',
          status: 'Published',
          caption: 'Moving out this month? Comment CLEAN for an instant unit-size estimate.'
        }
      ],
      campaigns: [
        { name: 'Saturday Facial DM Offer', channel: 'Instagram DM', inquiries: 24, qualified: 16, booked: 9 },
        { name: 'Makati 2BR Lead Ad', channel: 'Facebook Messenger', inquiries: 31, qualified: 18, booked: 6 },
        { name: 'Condo Cleaning Comment-to-DM', channel: 'FB Comment-to-DM', inquiries: 19, qualified: 12, booked: 5 }
      ],
      activity: [
        { time: 'Demo ready', text: 'Loaded simulated sample workspace. Click "Run salon scenario" to trace a full Instagram DM booking or handover.' }
      ],
      autoReplyCount: 3
    };
  }

  let state = createInitialState();

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function logActivity(text) {
    const now = new Date();
    const stamp = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    state.activity.unshift({ time: stamp, text });
    if (state.activity.length > 30) state.activity.pop();
  }

  function findSalonThread() {
    return state.threads.find((t) => t.id === 'thr-salon');
  }

  // Reference Scenario Step 1-4 (Idempotent!)
  function ensureSalonInquiry() {
    if (state.processedEvents['salon-inquiry']) return findSalonThread();
    state.processedEvents['salon-inquiry'] = true;
    const thread = {
      id: 'thr-salon',
      customer: 'Bea Santos',
      handle: '@beasantos.ph',
      channel: 'Instagram DM',
      period: '7d',
      owner: 'Automated',
      paused: false,
      handoverNote: null,
      leadId: null,
      messages: [
        {
          from: 'in',
          who: 'Bea Santos (@beasantos.ph)',
          time: 'Just now',
          text: 'Hi! Is a facial consultation available this Saturday?'
        }
      ]
    };
    state.threads.unshift(thread);
    state.selectedThreadId = 'thr-salon';
    state.salonStep = 1;
    logActivity('Inbox received 1 Instagram DM from Bea Santos asking about a Saturday facial consultation.');
    return thread;
  }

  function runSalonReply() {
    const thread = ensureSalonInquiry();
    if (state.processedEvents['salon-reply']) return thread;
    state.processedEvents['salon-reply'] = true;
    thread.messages.push({
      from: 'out',
      who: 'ACES Specialist (Simulated)',
      time: 'Just now',
      text: 'Hi Bea! Yes—our HydraGlow Facial Consultation (₱1,500 · 45 min) has two open Saturday slots: 11:00 AM or 2:30 PM. Which time do you prefer?'
    });
    state.autoReplyCount += 1;
    state.salonStep = 2;
    logActivity('Specialist answered from salon service list and offered Saturday 11:00 AM and 2:30 PM.');
    return thread;
  }

  function runSalonBookingPath() {
    const thread = runSalonReply();
    if (state.processedEvents['salon-handover']) {
      logActivity('Thread already handed over to sales team. Reset demo to replay the booking path.');
      renderAll();
      return;
    }
    if (state.processedEvents['salon-booked']) {
      logActivity('Salon booking already processed (idempotent check: no duplicate lead or booking created).');
      state.selectedThreadId = 'thr-salon';
      renderAll();
      return;
    }
    state.processedEvents['salon-booked'] = true;
    thread.messages.push({
      from: 'in',
      who: 'Bea Santos (@beasantos.ph)',
      time: 'Just now',
      text: '2:30 PM works great! Yes, you can contact me here or via SMS for the booking.'
    });
    thread.messages.push({
      from: 'out',
      who: 'ACES Specialist (Simulated)',
      time: 'Just now',
      text: 'You’re booked for Saturday at 2:30 PM for a HydraGlow Facial Consultation. Your simulated CRM & calendar entries are confirmed.'
    });
    state.autoReplyCount += 1;

    const leadId = 'lead-salon-bea';
    if (!state.leads.some((l) => l.id === leadId)) {
      state.leads.unshift({
        id: leadId,
        threadId: 'thr-salon',
        name: 'Bea Santos',
        businessContext: 'HydraGlow Facial Consultation',
        channel: 'Instagram DM',
        period: '7d',
        stage: 'Booked',
        reason: 'Selected Sat 2:30 PM slot and agreed to booking contact',
        details: 'IG: @beasantos.ph · Sat 2:30 PM · Contact consent: Yes',
        crmRecord: 'CRM-2045 (Simulated)',
        bookedSlot: 'Sat · 2:30 PM'
      });
    }
    thread.leadId = leadId;

    if (!state.calendar.some((c) => c.leadId === leadId)) {
      state.calendar.unshift({
        id: 'cal-salon-bea',
        leadId,
        title: 'HydraGlow Facial Consultation — Bea Santos',
        slot: 'Sat · 2:30 PM',
        channel: 'Instagram DM',
        period: '7d',
        tag: 'Simulated calendar entry'
      });
    }
    state.salonStep = 3;
    logActivity('Created 1 qualified lead (CRM-2045 · Simulated), booked Sat 2:30 PM in calendar, and moved Bea Santos to Booked.');
    renderAll();
  }

  function runSalonHandoverPath() {
    const thread = runSalonReply();
    if (state.processedEvents['salon-booked']) {
      logActivity('Salon inquiry is already booked. Reset demo to test the alternate handover path.');
      renderAll();
      return;
    }
    if (state.processedEvents['salon-handover']) {
      logActivity('Handover already active for Bea Santos (automated replies paused; no booking counted).');
      state.selectedThreadId = 'thr-salon';
      renderAll();
      return;
    }
    state.processedEvents['salon-handover'] = true;
    thread.messages.push({
      from: 'in',
      who: 'Bea Santos (@beasantos.ph)',
      time: 'Just now',
      text: 'Actually I have sensitive skin and want to ask a specialist directly before booking.'
    });
    thread.owner = 'Sales team';
    thread.paused = true;
    thread.handoverNote = {
      assignedTo: 'Carla · Salon Desk Lead',
      request: 'Saturday facial consultation inquiry with sensitive-skin questions',
      nextAction: 'Review sensitivity history and confirm safe facial option before booking'
    };

    const leadId = 'lead-salon-bea';
    if (!state.leads.some((l) => l.id === leadId)) {
      state.leads.unshift({
        id: leadId,
        threadId: 'thr-salon',
        name: 'Bea Santos',
        businessContext: 'Facial Consult (Sensitive Skin)',
        channel: 'Instagram DM',
        period: '7d',
        stage: 'Handover',
        reason: 'Customer requested a human specialist; automated replies paused',
        details: 'IG: @beasantos.ph · Asked for human · No booking created',
        crmRecord: 'CRM-2045 (Simulated)',
        bookedSlot: null
      });
    }
    thread.leadId = leadId;
    state.salonStep = -1;
    logActivity('Assigned Bea Santos to Carla (Sales team), paused automated replies, and logged handover note (0 bookings added).');
    renderAll();
  }

  function requestThreadHandover(threadId) {
    const thread = state.threads.find((t) => t.id === threadId);
    if (!thread) return;
    if (threadId === 'thr-salon' && !state.processedEvents['salon-booked']) {
      runSalonHandoverPath();
      return;
    }
    if (thread.paused) {
      logActivity(`${thread.customer} is already assigned to ${thread.owner} with automation paused.`);
      renderAll();
      return;
    }
    thread.owner = 'Sales team';
    thread.paused = true;
    thread.handoverNote = {
      assignedTo: 'Sales Representative',
      request: `Customer thread (${thread.channel}) escalated from unified inbox`,
      nextAction: 'Continue conversation directly with full thread history'
    };
    const lead = state.leads.find((l) => l.id === thread.leadId);
    if (lead && lead.stage !== 'Booked') {
      lead.stage = 'Handover';
    }
    logActivity(`Handed over ${thread.customer} to Sales team and paused automated replies.`);
    renderAll();
  }

  function updateLeadStage(leadId, newStage) {
    const lead = state.leads.find((l) => l.id === leadId);
    if (!lead || lead.stage === newStage) return;
    const prev = lead.stage;
    lead.stage = newStage;

    if (newStage === 'Booked') {
      if (!state.calendar.some((c) => c.leadId === lead.id)) {
        state.calendar.unshift({
          id: `cal-${lead.id}`,
          leadId: lead.id,
          title: `${lead.businessContext} — ${lead.name}`,
          slot: lead.bookedSlot || 'Scheduled slot (Simulated)',
          channel: lead.channel,
          period: lead.period,
          tag: 'Simulated calendar entry'
        });
      }
    } else if (prev === 'Booked') {
      state.calendar = state.calendar.filter((c) => c.leadId !== lead.id);
    }

    if (newStage === 'Handover') {
      const t = state.threads.find((th) => th.id === lead.threadId);
      if (t) {
        t.owner = 'Sales team';
        t.paused = true;
      }
    }
    logActivity(`Moved ${lead.name} from ${prev} to ${newStage} (synced pipeline, overview metrics & calendar).`);
    renderAll();
  }

  function scheduleDraftPost(postId) {
    const post = state.posts.find((p) => p.id === postId);
    if (!post || post.status !== 'Draft') return;
    post.status = 'Scheduled';
    logActivity(`Scheduled "${post.title}" for ${post.date} on ${post.channel} (distinct from Published).`);
    renderAll();
  }

  function runWorkflowSimulation() {
    const triggerLabels = {
      ig_dm_booking: 'Instagram DM asks for Saturday availability',
      fb_comment_price: 'Facebook comment asks "How much?"',
      meta_lead_ad: 'Meta Lead Ad form submitted'
    };
    const branchInfo = {
      offer_slots_book: {
        branch: 'Booking Branch',
        steps: [
          '1. Trigger matched: ' + triggerLabels[state.wfTrigger],
          '2. Intent classified as booking / service inquiry using sample business menu',
          '3. Sent 2 available times & captured confirmation consent (Simulated)',
          '4. Logged qualified lead + simulated calendar booking; prevented duplicate on replay'
        ],
        why: 'Customer selected an offered time slot and gave permission to be contacted.'
      },
      permitted_followup: {
        branch: 'Permitted Follow-Up Branch',
        steps: [
          '1. Trigger matched: ' + triggerLabels[state.wfTrigger],
          '2. Checked messaging window & opt-in consent flag before sending',
          '3. Sent sample price list and queued one permitted 24-hour reminder (Simulated)',
          '4. Updated CRM stage to Qualified with follow-up timestamp'
        ],
        why: 'Customer asked for pricing without picking a time yet; follow-up stays within permitted messaging rules.'
      },
      human_handover: {
        branch: 'Human Handover Branch',
        steps: [
          '1. Trigger matched: ' + triggerLabels[state.wfTrigger],
          '2. Detected complex question or explicit request for a person',
          '3. Paused automated replies and assigned conversation to Sales Team',
          '4. Attached handover summary (request + next action); no booking counted'
        ],
        why: 'Rule routes custom requests or human escalations directly to staff instead of guessing.'
      }
    };
    state.wfTrace = branchInfo[state.wfAction];
    logActivity(`Workflow builder ran "${state.wfTrace.branch}" for trigger "${triggerLabels[state.wfTrigger]}".`);
    renderAll();
  }

  /* ---------- Renderers ---------- */

  function renderStepper() {
    const el = document.getElementById('smaStepper');
    if (!el) return;
    const s = state.salonStep;
    const isHandover = s === -1;
    const steps = [
      { n: 'Step 1', t: 'Instagram DM arrives', cls: s >= 1 || isHandover ? 'is-done' : '' },
      { n: 'Step 2', t: 'Service reply + 2 times', cls: s >= 2 || isHandover ? 'is-done' : '' },
      { n: 'Step 3', t: isHandover ? 'Assigned to sales team' : 'Lead + CRM created', cls: isHandover ? 'is-handover' : (s >= 3 ? 'is-done' : '') },
      { n: 'Step 4', t: isHandover ? 'Automation paused (no booking)' : 'Booked in calendar', cls: isHandover ? 'is-handover' : (s >= 3 ? 'is-done' : '') }
    ];
    el.innerHTML = steps.map((st) => `<div class="sma-step ${st.cls}"><strong>${st.n}</strong>${esc(st.t)}</div>`).join('');

    const status = document.getElementById('smaDemoStatus');
    if (status) {
      if (s === 3) status.textContent = 'Salon booking completed (idempotent · replaying won’t duplicate).';
      else if (isHandover) status.textContent = 'Human handover active · Automated replies paused · 0 bookings added.';
      else status.textContent = 'Ready · Try the salon booking path or human handover path.';
    }
  }

  function renderActivityRail() {
    const list = document.getElementById('smaActivityList');
    if (!list) return;
    list.innerHTML = state.activity
      .map((a) => `<li class="sma-activity-item"><small>${esc(a.time)}</small>${esc(a.text)}</li>`)
      .join('');
  }

  function renderOverview() {
    const out = document.getElementById('smaOverviewBody');
    if (!out) return;
    const ch = state.overviewChannel;
    const per = state.overviewPeriod;

    if (per === 'empty') {
      out.innerHTML = `
        <div class="sma-empty">
          <strong>No sample inquiries in this period yet.</strong><br>
          Conversion rate: <strong>N/A</strong> (0 booked / 0 captured leads). Switch to Last 7 days or Last 30 days, or run the salon scenario.
        </div>`;
      return;
    }

    const matchItem = (item) => {
      const chOk = ch === 'all' || item.channel === ch;
      const perOk = per === '30d' || item.period === '7d';
      return chOk && perOk;
    };

    const threads = state.threads.filter(matchItem);
    const leads = state.leads.filter(matchItem);
    const booked = leads.filter((l) => l.stage === 'Booked').length;
    const qualified = leads.filter((l) => l.stage === 'Qualified' || l.stage === 'Booked').length;
    const captured = leads.length;
    const conv = captured > 0 ? `${Math.round((booked / captured) * 100)}%` : '0%';
    const hoursSaved = ((state.autoReplyCount * MINS_SAVED_PER_AUTO_STEP) / 60).toFixed(1);
    const calItems = state.calendar.filter(matchItem);

    out.innerHTML = `
      <div class="sma-kpi-grid">
        <div class="sma-kpi"><span>Total inquiries</span><strong>${threads.length}</strong><small>${esc(ch === 'all' ? 'All channels' : ch)}</small></div>
        <div class="sma-kpi"><span>Captured leads</span><strong>${captured}</strong><small>${qualified} qualified</small></div>
        <div class="sma-kpi"><span>Booked appointments</span><strong>${booked}</strong><small>Synced to calendar</small></div>
        <div class="sma-kpi"><span>Conversion rate</span><strong>${conv}</strong><small>Booked ÷ captured leads</small></div>
        <div class="sma-kpi"><span>Avg first response</span><strong>&lt; 25s</strong><small>Simulated auto-reply</small></div>
        <div class="sma-kpi"><span>Est. hours saved</span><strong>${hoursSaved} hrs</strong><small>${state.autoReplyCount} automated steps</small></div>
      </div>
      <div class="sma-assumption">
        <strong>Assumptions:</strong> Conversion rate = Booked leads ÷ Captured leads. Hours saved assumes ~${MINS_SAVED_PER_AUTO_STEP} minutes saved per automated reply and simulated CRM log.
      </div>
      <div class="sma-cal-list" aria-label="Simulated calendar entries">
        ${calItems.length
          ? calItems.map((c) => `<div class="sma-cal-item"><div><strong>${esc(c.title)}</strong><div class="sma-post-meta">${esc(c.slot)} · ${esc(c.channel)}</div></div><span class="sma-pill sma-pill--ok">${esc(c.tag)}</span></div>`).join('')
          : '<div class="sma-empty">No calendar bookings match this filter yet.</div>'}
      </div>`;
  }

  function renderInbox() {
    const listEl = document.getElementById('smaThreadList');
    const detailEl = document.getElementById('smaThreadDetail');
    if (!listEl || !detailEl) return;

    const filtered = state.threads.filter((t) => {
      const chOk = state.inboxChannel === 'all' || t.channel === state.inboxChannel;
      const ownOk = state.inboxOwner === 'all' || t.owner === state.inboxOwner;
      return chOk && ownOk;
    });

    if (!filtered.length) {
      listEl.innerHTML = '<div class="sma-empty">No threads match this filter.</div>';
      detailEl.innerHTML = '<div class="sma-empty">Select another channel or owner filter, or run the salon scenario.</div>';
      return;
    }

    if (!filtered.some((t) => t.id === state.selectedThreadId)) {
      state.selectedThreadId = filtered[0].id;
    }
    const active = filtered.find((t) => t.id === state.selectedThreadId) || filtered[0];

    listEl.innerHTML = filtered.map((t) => {
      const last = t.messages[t.messages.length - 1];
      const pillCls = t.paused ? 'sma-pill--warn' : 'sma-pill--blue';
      return `
        <button type="button" class="sma-thread-btn ${t.id === active.id ? 'is-active' : ''}" data-select-thread="${esc(t.id)}">
          <div class="sma-thread-top">
            <span>${esc(t.customer)}</span>
            <span class="sma-pill ${pillCls}">${esc(t.owner)}</span>
          </div>
          <div class="sma-post-meta">${esc(t.channel)}</div>
          <div class="sma-thread-preview">${esc(last ? last.text : '')}</div>
        </button>`;
    }).join('');

    const msgsHtml = active.messages.map((m) => `
      <div class="sma-msg ${m.from === 'in' ? 'sma-msg--in' : 'sma-msg--out'}">
        <small>${esc(m.who)} · ${esc(m.time)}</small>
        ${esc(m.text)}
      </div>`).join('');

    const handoverHtml = active.handoverNote ? `
      <div class="sma-msg sma-msg--note">
        <small>Human Handover Active · Automated Replies Paused</small>
        <strong>Assigned to:</strong> ${esc(active.handoverNote.assignedTo)}<br>
        <strong>Request:</strong> ${esc(active.handoverNote.request)}<br>
        <strong>Next action:</strong> ${esc(active.handoverNote.nextAction)}
      </div>` : '';

    detailEl.innerHTML = `
      <div class="sma-thread-top">
        <div><strong>${esc(active.customer)}</strong> <span class="sma-post-meta">(${esc(active.channel)})</span></div>
        <span class="sma-pill ${active.paused ? 'sma-pill--warn' : 'sma-pill--ok'}">${active.paused ? 'Paused · Human owned' : 'Automated active'}</span>
      </div>
      <div class="sma-msg-list">${msgsHtml}${handoverHtml}</div>
      <div class="sma-thread-actions">
        ${active.id === 'thr-salon' && !state.processedEvents['salon-booked'] && !state.processedEvents['salon-handover']
          ? '<button type="button" class="btn btn--primary btn--sm" data-action="book-salon">Confirm Sat 2:30 PM Booking</button>'
          : ''}
        <button type="button" class="btn btn--secondary btn--sm" data-handover-thread="${esc(active.id)}">
          ${active.paused ? 'Handed over to sales team' : 'Request human handover'}
        </button>
      </div>`;
  }

  function renderLeads() {
    const countsEl = document.getElementById('smaPipeCounts');
    const bodyEl = document.getElementById('smaLeadsTableBody');
    if (!countsEl || !bodyEl) return;

    const stages = ['New', 'Qualified', 'Booked', 'Handover'];
    countsEl.innerHTML = stages.map((st) => {
      const c = state.leads.filter((l) => l.stage === st).length;
      return `<div class="sma-pipe-col"><span>${st}</span><strong>${c}</strong></div>`;
    }).join('');

    bodyEl.innerHTML = state.leads.map((l) => `
      <tr>
        <td><strong>${esc(l.name)}</strong><div class="sma-post-meta">${esc(l.businessContext)} · ${esc(l.channel)}</div></td>
        <td>${esc(l.details)}<div class="sma-post-meta">${esc(l.crmRecord)}</div></td>
        <td>${esc(l.reason)}</td>
        <td>
          <select class="sma-select" aria-label="Pipeline stage for ${esc(l.name)}" data-lead-stage="${esc(l.id)}">
            ${stages.map((st) => `<option value="${st}" ${l.stage === st ? 'selected' : ''}>${st}</option>`).join('')}
          </select>
        </td>
      </tr>`).join('');
  }

  function renderWorkflow() {
    const out = document.getElementById('smaWfTrace');
    if (!out) return;
    if (!state.wfTrace) {
      out.innerHTML = '<div class="sma-empty">Pick a trigger and action above, then click <strong>Run test event</strong> to inspect which steps execute and which branch is taken.</div>';
      return;
    }
    out.innerHTML = `
      <div class="sma-wf-node is-branch"><strong>Branch taken:</strong> ${esc(state.wfTrace.branch)} — ${esc(state.wfTrace.why)}</div>
      ${state.wfTrace.steps.map((s) => `<div class="sma-wf-node is-ran">${esc(s)}</div>`).join('')}`;
  }

  function renderCalendarAndCampaigns() {
    const postsEl = document.getElementById('smaPostsList');
    const campEl = document.getElementById('smaCampaignBody');
    if (!postsEl || !campEl) return;

    postsEl.innerHTML = state.posts.map((p) => {
      const pill = p.status === 'Published' ? 'sma-pill--ok' : (p.status === 'Scheduled' ? 'sma-pill--blue' : 'sma-pill--muted');
      return `
        <div class="sma-post-row">
          <div>
            <strong>${esc(p.title)}</strong>
            <div class="sma-post-meta">${esc(p.channel)} · ${esc(p.date)}</div>
            <div class="sma-post-meta">${esc(p.caption)}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="sma-pill ${pill}">${esc(p.status)}</span>
            ${p.status === 'Draft' ? `<button type="button" class="btn btn--secondary btn--sm" data-schedule-post="${esc(p.id)}">Move to Scheduled</button>` : ''}
          </div>
        </div>`;
    }).join('');

    const camps = state.campaigns.filter((c) => state.campaignChannel === 'all' || c.channel === state.campaignChannel);
    campEl.innerHTML = camps.map((c) => {
      const rate = c.qualified ? `${Math.round((c.booked / c.qualified) * 100)}%` : '0%';
      return `<tr><td><strong>${esc(c.name)}</strong></td><td>${esc(c.channel)}</td><td>${c.inquiries}</td><td>${c.qualified}</td><td>${c.booked} (${rate})</td></tr>`;
    }).join('');
  }

  function setActiveTab(tabId, focus) {
    state.activeTab = tabId;
    document.querySelectorAll('[data-sma-tab]').forEach((btn) => {
      const on = btn.dataset.smaTab === tabId;
      btn.setAttribute('aria-selected', String(on));
      btn.tabIndex = on ? 0 : -1;
      if (on && focus) btn.focus();
    });
    document.querySelectorAll('[data-sma-view]').forEach((panel) => {
      panel.hidden = panel.dataset.smaView !== tabId;
    });
  }

  function renderAll() {
    renderStepper();
    renderActivityRail();
    renderOverview();
    renderInbox();
    renderLeads();
    renderWorkflow();
    renderCalendarAndCampaigns();
  }

  /* ---------- Event Wiring ---------- */
  const demoRoot = document.getElementById('automation-demo');
  if (!demoRoot) return;

  const tabs = Array.from(demoRoot.querySelectorAll('[data-sma-tab]'));
  tabs.forEach((btn, idx) => {
    btn.addEventListener('click', () => setActiveTab(btn.dataset.smaTab, false));
    btn.addEventListener('keydown', (e) => {
      let next;
      if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      else return;
      e.preventDefault();
      setActiveTab(tabs[next].dataset.smaTab, true);
    });
  });

  const runSalonBtn = document.getElementById('runSalonScenarioBtn');
  if (runSalonBtn) {
    runSalonBtn.addEventListener('click', () => {
      runSalonBookingPath();
      setActiveTab('inbox', false);
    });
  }

  const runHandoverBtn = document.getElementById('runSalonHandoverBtn');
  if (runHandoverBtn) {
    runHandoverBtn.addEventListener('click', () => {
      runSalonHandoverPath();
      setActiveTab('inbox', false);
    });
  }

  const resetBtn = document.getElementById('resetDemoBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state = createInitialState();
      const wfTrig = document.getElementById('wfTriggerSelect');
      const wfAct = document.getElementById('wfActionSelect');
      if (wfTrig) wfTrig.value = state.wfTrigger;
      if (wfAct) wfAct.value = state.wfAction;
      ['ovChannelFilter', 'ovPeriodFilter', 'inboxChannelFilter', 'inboxOwnerFilter', 'campChannelFilter'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.selectedIndex = 0;
      });
      renderAll();
      setActiveTab('overview', false);
    });
  }

  // Filters
  const bindSelect = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', () => { fn(el.value); renderAll(); });
  };
  bindSelect('ovChannelFilter', (v) => { state.overviewChannel = v; });
  bindSelect('ovPeriodFilter', (v) => { state.overviewPeriod = v; });
  bindSelect('inboxChannelFilter', (v) => { state.inboxChannel = v; });
  bindSelect('inboxOwnerFilter', (v) => { state.inboxOwner = v; });
  bindSelect('campChannelFilter', (v) => { state.campaignChannel = v; });
  bindSelect('wfTriggerSelect', (v) => { state.wfTrigger = v; });
  bindSelect('wfActionSelect', (v) => { state.wfAction = v; });

  const runWfBtn = document.getElementById('runWfTestBtn');
  if (runWfBtn) runWfBtn.addEventListener('click', runWorkflowSimulation);

  // Delegated actions inside panels
  demoRoot.addEventListener('click', (e) => {
    const threadBtn = e.target.closest('[data-select-thread]');
    if (threadBtn) {
      state.selectedThreadId = threadBtn.dataset.selectThread;
      renderInbox();
      return;
    }
    const handoverBtn = e.target.closest('[data-handover-thread]');
    if (handoverBtn) {
      requestThreadHandover(handoverBtn.dataset.handoverThread);
      return;
    }
    const bookBtn = e.target.closest('[data-action="book-salon"]');
    if (bookBtn) {
      runSalonBookingPath();
      return;
    }
    const schedBtn = e.target.closest('[data-schedule-post]');
    if (schedBtn) {
      scheduleDraftPost(schedBtn.dataset.schedulePost);
    }
  });

  demoRoot.addEventListener('change', (e) => {
    const stageSel = e.target.closest('[data-lead-stage]');
    if (stageSel) {
      updateLeadStage(stageSel.dataset.leadStage, stageSel.value);
    }
  });

  renderAll();
  setActiveTab('overview', false);
})();
