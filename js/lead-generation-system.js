/* ==========================================================================
   ACES Business — ACES Leads Pilot & Systems Portfolio Interactive Preview
   ========================================================================== */

(function () {
  'use strict';

  const statusEl = document.getElementById('lgDemoStatus');
  const tabs = Array.from(document.querySelectorAll('[data-lg-tab]'));
  const panels = Array.from(document.querySelectorAll('[data-lg-panel]'));

  function setStatus(msg) {
    if (statusEl) statusEl.textContent = msg;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function switchTab(tabId) {
    tabs.forEach((btn) => {
      const active = btn.getAttribute('data-lg-tab') === tabId;
      btn.setAttribute('aria-selected', String(active));
      btn.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => {
      const match = panel.getAttribute('data-lg-panel') === tabId;
      panel.hidden = !match;
    });
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-lg-tab');
      switchTab(id);
      setStatus(`Viewing ${btn.textContent.trim()} — click controls inside to test workflows.`);
    });
  });

  /* ---------- Simulated Workspace Data ---------- */
  const INITIAL_STATE = {
    queue: [
      {
        id: 'q1',
        company: 'Lute Robotics',
        opp: 'Vision + Tactile Sequence Labeling Pilot',
        owner: 'Joshua Dela Cruz',
        bucket: 'overdue',
        badge: 'Overdue · 2d',
        badgeClass: 'lg-pill--danger',
        nextAction: 'Send 500-clip calibration pilot proposal & IAA rubric',
        email: 'data@lute.ai',
        snoozed: false,
      },
      {
        id: 'q2',
        company: 'Deepslate Voice AI',
        opp: '27-Language Speech-to-Speech Prosody QA',
        owner: 'Camille Reyes',
        bucket: 'today',
        badge: 'Due Today',
        badgeClass: 'lg-pill--warn',
        nextAction: 'Follow up on 10-hour multilingual transcription sample',
        email: 'partnerships@deepslate.ai',
        snoozed: false,
      },
      {
        id: 'q3',
        company: 'Kestrel MedTech',
        opp: 'Clinical VLM Rubric Co-Design & Safety Review',
        owner: 'Paolo Santos',
        bucket: 'missing',
        badge: 'Missing Next Step',
        badgeClass: 'lg-pill--blue',
        nextAction: 'No dated follow-up scheduled yet',
        email: 'ml-eval@kestrelmed.io',
        snoozed: false,
      },
    ],
    sequenceTouch: 2,
    fitPreset: 'lute',
    huntChannels: { google: true, facebook: true, instagram: true },
    huntPromptIdx: 0,
    huntedLeads: [],
    deals: [
      {
        id: 'd1',
        company: 'Embo World Models',
        stage: 'new',
        priority: 'P0',
        service: 'Annotation & Data',
        value: '$48,000',
        owner: 'Joshua',
        funding: '$110M Seed (a16z / Nvidia)',
        sourceBadge: 'LinkedIn Signal',
        sourceTitle: 'Hiring Head of ML Data & Trajectory Labeling Lead',
        sourceExcerpt: 'Scaling fine-grained motor-skill video segmentation datasets across 12 robot embodiments.',
        sourceDate: 'Posted 2d ago',
        signal: 'Recent $110M Seed + active hiring for video trajectory QA.',
        lastInteraction: 'No team outreach yet — safe to initiate first touch.',
        contact: 'Head of ML Data · data@embo.com',
      },
      {
        id: 'd2',
        company: 'Lute Robotics',
        stage: 'qualified',
        priority: 'P0',
        service: 'Annotation & Data',
        value: '$32,000',
        owner: 'Joshua',
        funding: '$20M Pre-Seed & Seed',
        sourceBadge: 'Web Scraper',
        sourceTitle: 'Lute AI Careers — Perception & Tactile QA',
        sourceExcerpt: 'Building multimodal vision + tactile sequence labeling pipelines for dexterous manipulation.',
        sourceDate: 'Posted 4d ago',
        signal: 'Multimodal vision + tactile labeling bottleneck after $20M seed.',
        lastInteraction: 'Joshua emailed data@lute.ai 3d ago · Status: Awaiting reply (48-hr 500-clip pilot pitch).',
        contact: 'Paweł Budzianowski (CEO) · data@lute.ai',
      },
      {
        id: 'd3',
        company: 'Deepslate Voice AI',
        stage: 'contacted',
        priority: 'P0',
        service: 'Model Evaluation',
        value: '$24,000',
        owner: 'Camille',
        funding: '€7.7M Seed',
        sourceBadge: 'CSV Master Batch',
        sourceTitle: 'ACES Master Pipeline — Week 1 Wave',
        sourceExcerpt: 'Expanding European & SEA speech-to-speech prosody evaluation across 27 languages.',
        sourceDate: 'Found 5d ago',
        signal: 'Speech-to-speech prosody QA across 27 languages.',
        lastInteraction: 'Camille sent Touch 1 via Gmail 2d ago · Status: Positive reply (asked for 10-hr rate card).',
        contact: 'Paskal Paesler (CEO) · partnerships@deepslate.ai',
      },
      {
        id: 'd4',
        company: 'Solis Pacific Logistics',
        stage: 'in_discussion',
        priority: 'P1',
        service: 'Business Systems',
        value: '$18,500',
        owner: 'Paolo',
        funding: 'Profitable SME',
        sourceBadge: 'Instagram Business',
        sourceTitle: '@solispacific · Cold-chain B2B catalog post',
        sourceExcerpt: 'Regional distributors asking for multi-currency SGD/USD quote portal & CRM sync.',
        sourceDate: 'Posted 1d ago',
        signal: 'Manual spreadsheet quoting across 14 export markets.',
        lastInteraction: 'Paolo logged Discovery Call yesterday · Status: Meeting booked (scoping CRM + quote builder).',
        contact: 'Operations Desk · ops@solispacific.sg',
      },
      {
        id: 'd5',
        company: 'Veridian Legal AI',
        stage: 'proposal_pilot',
        priority: 'P0',
        service: 'Model Evaluation',
        value: '$60,000',
        owner: 'Joshua',
        funding: '$14M Series A',
        sourceBadge: 'Vendor Call / RFP',
        sourceTitle: 'Legal Reasoning Rubric & Red-Teaming RFP',
        sourceExcerpt: 'Seeking domain-expert attorney evaluators for contract clause verification & hallucination QA.',
        sourceDate: 'Posted 6d ago',
        signal: 'Published RFP for legal domain RLHF & rubric evaluation pod.',
        lastInteraction: 'Joshua sent 50-sample calibration SOW 1d ago · Status: Positive reply (legal review in progress).',
        contact: 'VP of Applied AI · vendors@veridianlegal.ai',
      },
    ],
    selectedDealId: 'd2',
    aiTool: 'scorer',
    outreachTone: 'founder_pitch',
    replyScenario: 'meeting',
    partners: [
      {
        id: 'p1',
        name: 'Veridian Legal AI',
        status: 'onboarding',
        rate: '$42 / expert hr · Monthly',
        contracts: [
          { title: 'Master Services Agreement (MSA)', status: 'active' },
          { title: 'Pilot SOW — 500 Legal Rubric Evals', status: 'pending_signature' },
        ],
        jobs: [
          { title: 'Contract Hallucination QA Pod', service: 'Model Evaluation', status: 'in_progress' },
        ],
        nextAction: 'Kickoff calibration workshop with 6 legal evaluators',
      },
      {
        id: 'p2',
        name: 'Northstar Audio Labs',
        status: 'active',
        rate: '$14,500 / mo · Retainer',
        contracts: [
          { title: 'Annual Speech Data MSA', status: 'completed' },
        ],
        jobs: [
          { title: 'Tagalog & English ASR Diarization Batch', service: 'Annotation & Data', status: 'delivered' },
        ],
        nextAction: 'All deliverables complete — ready to archive to Past Partners',
      },
    ],
    rescueDraftVisible: false,
  };

  let state = JSON.parse(JSON.stringify(INITIAL_STATE));

  const FIT_PRESETS = {
    lute: {
      name: 'Lute Robotics (lute.ai)',
      verdict: 'APPROACH',
      pillClass: 'lg-pill--ok',
      prob: 88,
      service: 'Annotation & Data Collection (91% confidence)',
      headline: 'Strong immediate pilot fit — active multimodal robotics data bottleneck post-Seed.',
      assessment: 'Lute raised $20M to train dexterous vision-tactile policies and has open perception data QA needs. ACES can deliver a 48-hour 500-clip calibration pilot with inter-annotator agreement (IAA) scoring.',
      needs: ['Frame-accurate vision + tactile sequence labeling', 'Strict IAA quality rubrics across edge-case grasps', 'Fast turnaround pod without full-time US hiring overhead'],
      offers: ['Dedicated Philippine multimodal annotation pod', '48-hour 500-clip calibration pilot + QA rubric report', 'Direct Slack & schema integration with Lute ML engineers'],
      pilot: '48-hr calibration pilot: 500 vision/tactile clips labeled + full IAA QA report.',
    },
    hotel: {
      name: 'Harborview Boutique Hotels',
      verdict: 'REVIEW',
      pillClass: 'lg-pill--warn',
      prob: 61,
      service: 'AI Agents / Business Systems (64% confidence)',
      headline: 'Plausible workflow fit — confirm direct DM/booking volume before pitching custom build.',
      assessment: 'Active on Instagram & Facebook with manual room inquiries, but website already uses a third-party booking engine. Worth a light discovery touch to verify whether inbox triage or lead follow-up is a real pain point.',
      needs: ['After-hours Instagram DM & Messenger inquiry coverage', 'Lead capture for group event & wedding inquiries'],
      offers: ['AI Booking Concierge agent with human desk handover', 'CRM sync for high-ticket event leads'],
      pilot: '14-day Instagram DM & event-inquiry triage pilot for front desk.',
    },
    competitor: {
      name: 'ScaleLabel Crowd Ops',
      verdict: 'SKIP',
      pillClass: 'lg-pill--danger',
      prob: 22,
      service: 'None — Direct Competitor / Low Fit',
      headline: 'Skip outreach — direct data-labeling vendor with in-house managed workforce.',
      assessment: 'Code-level safety gate flagged < 48% probability of ACES help. Prospect sells competing annotation services directly to AI labs; cold outreach risks wasting rep time.',
      needs: ['Enterprise AI lab buyers (same market as ACES)'],
      offers: ['No non-competing pilot offer recommended — mark Lost or archive.'],
      pilot: 'Recommended action: Click "Mark Lost (No ACES Fit)" to keep pipeline clean.',
    },
  };

  const HUNT_PROMPTS = [
    {
      label: 'Seed/Series A Robotics & Multimodal AI Labs',
      prompt: 'Find recently funded robotics and physical AI startups hiring ML data engineers or needing video/tactile annotation QA in US & Europe.',
      results: [
        {
          id: 'h1',
          company: 'Kinema Dexterous AI',
          priority: 'P0',
          service: 'Annotation & Data',
          value: '$42,000',
          channels: ['Google Search', 'LinkedIn'],
          email: 'ml-ops@kinema.ai',
          sourceTitle: 'Seed $18M announcement + Robotics Data Engineer posting',
          sourceExcerpt: 'Scaling egocentric bimanual video capture and human-in-the-loop failure tagging.',
          signal: 'Just closed $18M Seed and hiring for egocentric robot video QA.',
          liveCrawled: true,
        },
        {
          id: 'h2',
          company: 'Voxa SEA Speech',
          priority: 'P0',
          service: 'Model Evaluation',
          value: '$28,000',
          channels: ['Google Search', 'Facebook'],
          email: 'hello@voxasea.com',
          sourceTitle: 'Public post seeking Tagalog & Cebuano voice QA evaluators',
          sourceExcerpt: 'Expanding conversational voice agents for Philippine fintech & telecom support desks.',
          signal: 'Actively recruiting Tagalog/SEA speech QA and prosody testers.',
          liveCrawled: true,
        },
      ],
    },
    {
      label: 'Philippine & SEA Clinics Needing Lead Systems',
      prompt: 'Find multi-branch dental and aesthetic clinics in Metro Manila & Singapore running active Facebook/Instagram promos with manual DM inquiries.',
      results: [
        {
          id: 'h3',
          company: 'Lumina Derma Studio BGC',
          priority: 'P1',
          service: 'Business Systems',
          value: '$12,000',
          channels: ['Instagram', 'Facebook'],
          email: 'care@luminaderma.ph',
          sourceTitle: '@luminaderma.ph · 3-branch promo campaign with 140+ "How much?" comments',
          sourceExcerpt: 'High comment volume on facial & laser promo reels with delayed manual replies.',
          signal: '3 Metro Manila branches running paid IG/FB ads without CRM lead capture.',
          liveCrawled: true,
        },
        {
          id: 'h4',
          company: 'Apex Spine & Physio SG',
          priority: 'P1',
          service: 'AI Agents',
          value: '$16,000',
          channels: ['Google Search', 'Instagram'],
          email: 'bookings@apexphysio.sg',
          sourceTitle: 'apexphysio.sg/contact · WhatsApp & clinic intake workflow',
          sourceExcerpt: 'Growing 4-clinic rehabilitation group handling assessment bookings across WhatsApp & web forms.',
          signal: 'Multi-clinic intake & follow-up automation opportunity.',
          liveCrawled: true,
        },
      ],
    },
  ];

  /* ---------- Render Tab 1: My Work & Fit Check ---------- */
  function renderMyWork() {
    const queueEl = document.getElementById('lgQueueList');
    const seqEl = document.getElementById('lgSeqCard');
    const fitEl = document.getElementById('lgFitBox');
    if (!queueEl || !seqEl || !fitEl) return;

    queueEl.innerHTML = state.queue
      .map((item) => {
        const snoozeLabel = item.snoozed ? 'Resume' : 'Snooze 7d';
        return `
          <div class="lg-queue-item ${item.snoozed ? 'is-snoozed' : ''}">
            <div class="lg-queue-meta">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong>${escapeHtml(item.company)}</strong>
                <span class="lg-pill ${item.snoozed ? 'lg-pill--muted' : item.badgeClass}">${item.snoozed ? 'Paused / Snoozed' : escapeHtml(item.badge)}</span>
              </div>
              <span>${escapeHtml(item.opp)} · Owner: ${escapeHtml(item.owner)}</span>
              <span><strong>Next:</strong> ${escapeHtml(item.nextAction)} · <code>${escapeHtml(item.email)}</code></span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="lg-mini-btn" data-q-snooze="${item.id}">${snoozeLabel}</button>
              <button type="button" class="lg-mini-btn lg-mini-btn--solid" data-q-draft="${item.id}">Open AI Pitch</button>
            </div>
          </div>
        `;
      })
      .join('');

    queueEl.querySelectorAll('[data-q-snooze]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-q-snooze');
        const target = state.queue.find((q) => q.id === id);
        if (!target) return;
        target.snoozed = !target.snoozed;
        renderMyWork();
        setStatus(
          target.snoozed
            ? `Snoozed ${target.company} for 7 days — removed from urgent queue.`
            : `Resumed ${target.company} into active My Work queue.`
        );
      });
    });

    queueEl.querySelectorAll('[data-q-draft]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.aiTool = 'outreach';
        switchTab('ai-suite');
        renderAiSuite();
        setStatus('Opened Gemini Outreach Composer & Rephraser for selected prospect.');
      });
    });

    const touches = [
      { step: 1, day: 'Day 1', label: 'Initial Pitch' },
      { step: 2, day: 'Day 3', label: 'Soft Bump' },
      { step: 3, day: 'Day 7', label: 'Pilot Value-Add' },
      { step: 4, day: 'Day 14', label: 'Polite Breakup' },
    ];
    const doneAll = state.sequenceTouch > 4;
    const curTouch = touches.find((t) => t.step === state.sequenceTouch);

    seqEl.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div>
          <strong style="font-family:var(--font-display);font-size:14px;">Deepslate Voice AI · 4-Touch Email Cadence</strong>
          <div style="font-size:12.5px;color:var(--muted);margin-top:2px;">
            ${
              doneAll
                ? 'All 4 touches completed — sequence archived & opportunity next action updated.'
                : `Next pending: <strong>Touch ${curTouch.step} (${curTouch.day} · ${curTouch.label})</strong> — Gmail compose auto-copies ACES HTML logo signature.`
            }
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${
            doneAll
              ? '<button type="button" class="lg-mini-btn" id="lgSeqResetBtn">Reset Cadence</button>'
              : '<button type="button" class="lg-mini-btn lg-mini-btn--solid" id="lgSeqSendBtn">Mark Touch ' +
                curTouch.step +
                ' Sent</button>'
          }
        </div>
      </div>
    `;

    const sendBtn = document.getElementById('lgSeqSendBtn');
    if (sendBtn) {
      sendBtn.addEventListener('click', () => {
        state.sequenceTouch += 1;
        renderMyWork();
        setStatus(
          state.sequenceTouch > 4
            ? 'Completed 4-touch cadence for Deepslate Voice AI.'
            : `Marked Touch ${state.sequenceTouch - 1} sent — auto-advanced CRM next_action_date to Touch ${state.sequenceTouch}.`
        );
      });
    }
    const resetSeqBtn = document.getElementById('lgSeqResetBtn');
    if (resetSeqBtn) {
      resetSeqBtn.addEventListener('click', () => {
        state.sequenceTouch = 1;
        renderMyWork();
        setStatus('Reset 4-touch sequence preview to Touch 1.');
      });
    }

    const fp = FIT_PRESETS[state.fitPreset];
    fitEl.innerHTML = `
      <div class="lg-fit-controls">
        ${Object.entries(FIT_PRESETS)
          .map(
            ([key, val]) =>
              `<button type="button" class="lg-fit-preset ${key === state.fitPreset ? 'is-active' : ''}" data-fit-key="${key}">${escapeHtml(val.name)}</button>`
          )
          .join('')}
      </div>
      <div class="lg-fit-result">
        <div class="lg-fit-verdict">
          <div>
            <span class="lg-pill ${fp.pillClass}">Verdict: ${fp.verdict}</span>
            <span class="lg-pill lg-pill--blue" style="margin-left:6px;">Can ACES Help: ${fp.prob}%</span>
          </div>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--muted);">gemini-4 + Google Search → gemini-decision-1</span>
        </div>
        <div class="lg-prob-bar"><div class="lg-prob-bar__fill" style="width:${fp.prob}%;"></div></div>
        <strong style="font-family:var(--font-display);font-size:14.5px;color:var(--ink);">${escapeHtml(fp.headline)}</strong>
        <p style="margin:0;font-size:13px;color:var(--ink-secondary);line-height:1.55;">${escapeHtml(fp.assessment)}</p>
        <div style="font-size:12.5px;color:var(--ink);"><strong>Recommended Service Line:</strong> ${escapeHtml(fp.service)}</div>
        <div style="font-size:12.5px;color:var(--ink);"><strong>Pilot Offer:</strong> ${escapeHtml(fp.pilot)}</div>
      </div>
    `;

    fitEl.querySelectorAll('[data-fit-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fitPreset = btn.getAttribute('data-fit-key');
        renderMyWork();
        setStatus(`Evaluated ${FIT_PRESETS[state.fitPreset].name} with two-stage Go/Review/Skip Fit Check.`);
      });
    });
  }

  /* ---------- Render Tab 2: AI Auto-Hunter & Scraper ---------- */
  function renderHunter() {
    const controlsEl = document.getElementById('lgHunterControls');
    const resultsEl = document.getElementById('lgHunterResults');
    if (!controlsEl || !resultsEl) return;

    const activePrompt = HUNT_PROMPTS[state.huntPromptIdx];

    controlsEl.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        ${HUNT_PROMPTS.map(
          (p, i) =>
            `<button type="button" class="lg-fit-preset ${i === state.huntPromptIdx ? 'is-active' : ''}" data-hunt-preset="${i}">${escapeHtml(p.label)}</button>`
        ).join('')}
      </div>
      <div style="background:#FFFFFF;border:1px solid var(--line);border-radius:10px;padding:12px 14px;font-size:13.5px;color:var(--ink);margin-bottom:12px;">
        <span style="font-family:var(--font-mono);font-size:10.5px;font-weight:700;color:var(--aces-blue);display:block;margin-bottom:4px;">REQUIREMENT PROMPT</span>
        ${escapeHtml(activePrompt.prompt)}
      </div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${['google', 'facebook', 'instagram']
            .map(
              (ch) => `
                <label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;background:#FFFFFF;border:1px solid var(--line);padding:5px 10px;border-radius:8px;cursor:pointer;">
                  <input type="checkbox" data-hunt-ch="${ch}" ${state.huntChannels[ch] ? 'checked' : ''}>
                  ${ch.charAt(0).toUpperCase() + ch.slice(1)}
                </label>
              `
            )
            .join('')}
        </div>
        <button type="button" class="lg-mini-btn lg-mini-btn--solid" id="lgRunHuntBtn">Run Simulated Auto-Hunt</button>
      </div>
    `;

    controlsEl.querySelectorAll('[data-hunt-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.huntPromptIdx = Number(btn.getAttribute('data-hunt-preset'));
        state.huntedLeads = [];
        renderHunter();
      });
    });

    controlsEl.querySelectorAll('[data-hunt-ch]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const ch = cb.getAttribute('data-hunt-ch');
        state.huntChannels[ch] = cb.checked;
        if (!state.huntChannels.google && !state.huntChannels.facebook && !state.huntChannels.instagram) {
          state.huntChannels[ch] = true;
          cb.checked = true;
        }
      });
    });

    const runBtn = document.getElementById('lgRunHuntBtn');
    if (runBtn) {
      runBtn.addEventListener('click', () => {
        state.huntedLeads = activePrompt.results.map((r) => ({ ...r }));
        renderHunter();
        setStatus(`Auto-Hunt completed: ${state.huntedLeads.length} grounded leads found, live-crawled for emails, and deduped against CRM.`);
      });
    }

    if (!state.huntedLeads.length) {
      resultsEl.innerHTML = `
        <div style="padding:18px;border:1px dashed var(--line-strong);border-radius:12px;background:#FFFFFF;text-align:center;color:var(--muted);font-size:13.5px;">
          Click <strong>Run Simulated Auto-Hunt</strong> above to watch parallel Google / Facebook / Instagram grounded discovery + live website email crawl, then save any lead straight into Tab 3’s Pipeline.
        </div>
      `;
      return;
    }

    const existingNames = new Set(state.deals.map((d) => d.company.toLowerCase()));
    resultsEl.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
        <span class="lg-pill lg-pill--ok">Google: 1.8s · Grounded</span>
        <span class="lg-pill lg-pill--ok">Facebook: 2.1s · Grounded</span>
        <span class="lg-pill lg-pill--ok">Instagram: 2.4s · Grounded</span>
        <span class="lg-pill lg-pill--blue">Live Websites Crawled: ${state.huntedLeads.length}</span>
      </div>
      <div class="lg-queue-list">
        ${state.huntedLeads
          .map((lead) => {
            const alreadyAdded = existingNames.has(lead.company.toLowerCase());
            return `
              <div class="lg-queue-item">
                <div class="lg-queue-meta">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <strong>${escapeHtml(lead.company)}</strong>
                    <span class="lg-pill lg-pill--blue">${escapeHtml(lead.priority)} · ${escapeHtml(lead.service)}</span>
                    <span class="lg-pill lg-pill--ok">Live Email: ${escapeHtml(lead.email)}</span>
                  </div>
                  <span><strong>Source Evidence:</strong> ${escapeHtml(lead.sourceTitle)} — ${escapeHtml(lead.sourceExcerpt)}</span>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${
                    alreadyAdded
                      ? '<span class="lg-pill lg-pill--muted">Added to Pipeline ✓</span>'
                      : `<button type="button" class="lg-mini-btn lg-mini-btn--solid" data-save-lead="${lead.id}">Save to Pipeline</button>`
                  }
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    resultsEl.querySelectorAll('[data-save-lead]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-save-lead');
        const lead = state.huntedLeads.find((l) => l.id === id);
        if (!lead) return;
        const newId = 'deal-' + lead.id;
        if (!state.deals.some((d) => d.id === newId)) {
          state.deals.unshift({
            id: newId,
            company: lead.company,
            stage: lead.priority === 'P0' ? 'qualified' : 'new',
            priority: lead.priority,
            service: lead.service,
            value: lead.value,
            owner: 'Joshua',
            funding: 'Auto-Hunted Lead',
            sourceBadge: lead.channels.join(' + '),
            sourceTitle: lead.sourceTitle,
            sourceExcerpt: lead.sourceExcerpt,
            sourceDate: 'Found today',
            signal: lead.signal,
            lastInteraction: 'No team outreach yet — ready for AI-drafted initial pitch.',
            contact: `Team Inbox · ${lead.email}`,
          });
          state.selectedDealId = newId;
        }
        renderHunter();
        renderPipeline();
        setStatus(`Saved ${lead.company} straight into Pipeline (${lead.priority === 'P0' ? 'Qualified' : 'New'}) with verified contact & source evidence.`);
      });
    });
  }

  /* ---------- Render Tab 3: 7-Stage Pipeline & Company Drawer ---------- */
  const STAGES = [
    { id: 'new', label: '1. New' },
    { id: 'qualified', label: '2. Qualified' },
    { id: 'contacted', label: '3. Contacted' },
    { id: 'in_discussion', label: '4. In Discussion' },
    { id: 'proposal_pilot', label: '5. Proposal / Pilot' },
  ];

  function renderPipeline() {
    const boardEl = document.getElementById('lgKanbanBoard');
    const drawerEl = document.getElementById('lgDrawerPreview');
    if (!boardEl || !drawerEl) return;

    boardEl.innerHTML = STAGES.map((st) => {
      const colDeals = state.deals.filter((d) => d.stage === st.id);
      return `
        <div class="lg-kanban-col">
          <div class="lg-kanban-col__head">
            <span>${escapeHtml(st.label)}</span>
            <span class="lg-pill lg-pill--muted">${colDeals.length}</span>
          </div>
          ${colDeals
            .map(
              (d) => `
                <article class="lg-deal-card ${d.id === state.selectedDealId ? 'is-selected' : ''}" data-deal-select="${d.id}">
                  <div class="lg-deal-card__top">
                    <strong>${escapeHtml(d.company)}</strong>
                    <span class="lg-pill lg-pill--blue">${escapeHtml(d.priority)}</span>
                  </div>
                  <div class="lg-deal-card__sub">${escapeHtml(d.service)} · ${escapeHtml(d.sourceBadge)}</div>
                  <div class="lg-deal-card__foot">
                    <span>${escapeHtml(d.value)}</span>
                    <span>Owner: ${escapeHtml(d.owner)}</span>
                  </div>
                </article>
              `
            )
            .join('')}
        </div>
      `;
    }).join('');

    boardEl.querySelectorAll('[data-deal-select]').forEach((card) => {
      card.addEventListener('click', () => {
        state.selectedDealId = card.getAttribute('data-deal-select');
        renderPipeline();
        const selected = state.deals.find((d) => d.id === state.selectedDealId);
        if (selected) setStatus(`Inspecting ${selected.company} in Company Detail Drawer.`);
      });
    });

    const deal = state.deals.find((d) => d.id === state.selectedDealId) || state.deals[0];
    if (!deal) return;
    const stageIdx = STAGES.findIndex((s) => s.id === deal.stage);
    const nextStage = stageIdx >= 0 && stageIdx < STAGES.length - 1 ? STAGES[stageIdx + 1] : null;

    drawerEl.innerHTML = `
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
        <div>
          <span class="lg-eyebrow" style="margin-bottom:4px;">Company Detail Slide-Over Drawer · ${escapeHtml(deal.priority)} · ${escapeHtml(deal.funding)}</span>
          <h3 style="margin:0;font-size:20px;">${escapeHtml(deal.company)} <span style="font-size:13px;font-weight:600;color:var(--muted);">(${escapeHtml(deal.value)} · ${escapeHtml(deal.service)})</span></h3>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${
            nextStage
              ? `<button type="button" class="lg-mini-btn lg-mini-btn--solid" id="lgAdvanceStageBtn">Advance → ${escapeHtml(nextStage.label.replace(/^\d+\.\s*/, ''))}</button>`
              : '<button type="button" class="lg-mini-btn lg-mini-btn--solid" id="lgConvertPartnerBtn">Convert Won → Active Partner</button>'
          }
          <button type="button" class="lg-mini-btn" id="lgOpenAiToolsBtn">Open 5-Tab AI Tools Dock</button>
        </div>
      </div>

      <div class="lg-coord-banner">
        <strong>Latest Interaction Coordination Banner (Anti-Double-Pitch):</strong> ${escapeHtml(deal.lastInteraction)}
      </div>

      <div class="lg-split">
        <div class="lg-card-box lg-card-box--white">
          <h3>Source Evidence Box</h3>
          <p class="lg-sub">${escapeHtml(deal.sourceBadge)} · ${escapeHtml(deal.sourceDate)}</p>
          <div style="font-size:13.5px;color:var(--ink);font-weight:600;margin-bottom:4px;">${escapeHtml(deal.sourceTitle)}</div>
          <p style="margin:0;font-size:13px;color:var(--muted);line-height:1.5;">${escapeHtml(deal.sourceExcerpt)}</p>
        </div>
        <div class="lg-card-box lg-card-box--white">
          <h3>Qualification &amp; Decision-Maker</h3>
          <p class="lg-sub">Auto-archived from Company List once in Pipeline</p>
          <div style="font-size:13px;color:var(--ink-secondary);display:grid;gap:6px;">
            <div><strong>Buying Signal:</strong> ${escapeHtml(deal.signal)}</div>
            <div><strong>Primary Contact:</strong> ${escapeHtml(deal.contact)}</div>
            <div><strong>Account Owner:</strong> ${escapeHtml(deal.owner)} (Enforced dated next step)</div>
          </div>
        </div>
      </div>
    `;

    const advBtn = document.getElementById('lgAdvanceStageBtn');
    if (advBtn && nextStage) {
      advBtn.addEventListener('click', () => {
        deal.stage = nextStage.id;
        renderPipeline();
        setStatus(`Moved ${deal.company} to ${nextStage.label.replace(/^\d+\.\s*/, '')} and refreshed stage_entered_at timestamp.`);
      });
    }

    const partnerBtn = document.getElementById('lgConvertPartnerBtn');
    if (partnerBtn) {
      partnerBtn.addEventListener('click', () => {
        if (!state.partners.some((p) => p.name === deal.company)) {
          state.partners.unshift({
            id: 'p-' + deal.id,
            name: deal.company,
            status: 'onboarding',
            rate: `${deal.value} Pilot Scope · Monthly`,
            contracts: [{ title: 'Pilot SOW & Data Security Addendum', status: 'pending_signature' }],
            jobs: [{ title: `${deal.service} Calibration Delivery`, service: deal.service, status: 'scoping' }],
            nextAction: 'Finalize kickoff call & delivery rubric',
          });
        }
        switchTab('partners');
        renderPartners();
        setStatus(`Converted ${deal.company} to Active Partner with linked MSA/SOW & delivery job tracker.`);
      });
    }

    const aiBtn = document.getElementById('lgOpenAiToolsBtn');
    if (aiBtn) {
      aiBtn.addEventListener('click', () => {
        switchTab('ai-suite');
        renderAiSuite();
        setStatus(`Opened ACES Gemini AI Sales Suite for ${deal.company}.`);
      });
    }
  }

  /* ---------- Render Tab 4: Gemini AI Sales Suite ---------- */
  const OUTREACH_TONES = {
    founder_pitch: {
      label: 'Founder Pitch (Default)',
      subject: '500-clip vision + tactile QA calibration for Lute',
      body: `Hi Lute Robotics team,\n\nSaw your $20M seed announcement and the perception data QA role you opened for vision and tactile sequence labeling.\n\nWe run dedicated multimodal annotation and evaluation pods out of the Philippines with strict inter-annotator agreement rubrics. If useful, we can run a quick 48-hour, 500-clip calibration pilot so your ML team can inspect our label precision firsthand.\n\nWould you be open to testing a small sample batch next week?\n\nBest,\nJoshua Dela Cruz — Founder, ACES Intelligence\nacesintelligence.xyz`,
    },
    concise: {
      label: 'Concise',
      subject: 'Quick tactile + vision labeling pilot for Lute?',
      body: `Hi Lute Robotics team,\n\nNoticed you are scaling multimodal vision and tactile sequence datasets after your seed round.\n\nACES Intelligence runs managed robotics annotation pods with verified IAA QA. Happy to run a 48-hour 500-clip benchmark sample at zero long-term commitment.\n\nWorth sending over a 1-page pilot spec?\n\nBest,\nACES Intelligence Team · acesintelligence.xyz`,
    },
    executive: {
      label: 'Executive',
      subject: 'Dedicated multimodal data QA capacity for Lute Robotics',
      body: `Hi Lute Robotics team,\n\nFollowing your $20M financing, scaling high-precision vision and tactile sequence labels without bottlenecking core perception engineers is typically the first operational constraint.\n\nACES Intelligence provides dedicated Philippine data pods with rubric co-design and measurable inter-annotator agreement. We propose a bounded 48-hour 500-clip pilot to benchmark quality and turnaround.\n\nCould we align on a brief 15-minute scope review this week?\n\nRegards,\nACES Intelligence · acesintelligence.xyz`,
    },
    technical: {
      label: 'Technical',
      subject: 'Frame-level vision/tactile QA + IAA benchmark for Lute',
      body: `Hi Lute Robotics team,\n\nWe noticed your perception team is expanding multimodal vision + tactile sequence labeling for dexterous manipulation.\n\nOur annotation engineers support synchronized multi-view video, temporal grasp segmentation, and custom JSON/COCO schemas with dual-pass QA and Cohen’s kappa reporting. We can run a 500-clip calibration batch in 48 hours to validate edge-case consistency.\n\nOpen to sharing a sample schema so we can run a test slice?\n\nBest,\nACES Intelligence Data Engineering · acesintelligence.xyz`,
    },
    warm: {
      label: 'Warm',
      subject: 'Congrats on the $20M seed — quick robotics data note',
      body: `Hi Lute Robotics team,\n\nCongrats on the $20M seed round — exciting work pushing vision and tactile dexterity forward.\n\nWhen your perception team starts scaling sequence labeling and QA, we’d love to support you with a small dedicated pod. We usually start with a lightweight 48-hour 500-clip test batch so you can see our quality before committing to anything.\n\nWould it make sense to keep in touch or test a quick sample?\n\nWarmly,\nJoshua & the ACES Intelligence team · acesintelligence.xyz`,
    },
  };

  const REPLY_SCENARIOS = {
    meeting: {
      label: 'Interested / Meeting Request',
      incoming: '“Thanks for reaching out — our ML data lead is actually comparing vendors for a Q1 tactile labeling sprint. Can you share your pilot pricing and two times Thursday morning PT?”',
      status: 'Meeting Booked (94%)',
      stage: 'Proposal or Pilot (89%)',
      urgent: 'YES · Urgent Reply (96%)',
      draft: 'Hi Lute Robotics team,\n\nGlad the timing lines up for your Q1 tactile labeling sprint. I have attached our 500-clip calibration pilot rate card.\n\nWe are open Thursday at 9:00 AM PT or 11:00 AM PT — let us know which works best and we will send the invite.\n\nBest,\nACES Intelligence · acesintelligence.xyz',
    },
    objection: {
      label: 'Timing / In-House Objection',
      incoming: '“Appreciate the note, we are handling labeling internally for now and probably won’t look at external pods until next quarter.”',
      status: 'Objection / Timing (91%)',
      stage: 'Contacted (84%)',
      urgent: 'No · Follow up in 30 days (28%)',
      draft: 'Hi Lute Robotics team,\n\nCompletely makes sense while your internal pipeline is stabilizing. I will set a note to check back next quarter — in the meantime, feel free to reach out if a sudden edge-case QA backlog pops up.\n\nBest,\nACES Intelligence · acesintelligence.xyz',
    },
  };

  function renderAiSuite() {
    const outputEl = document.getElementById('lgAiSuiteOutput');
    const pills = document.querySelectorAll('[data-ai-tool]');
    if (!outputEl) return;

    pills.forEach((p) => {
      p.classList.toggle('is-active', p.getAttribute('data-ai-tool') === state.aiTool);
    });

    if (state.aiTool === 'scorer') {
      outputEl.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <span class="lg-pill lg-pill--ok">Triage: Auto-Qualify</span>
            <span class="lg-pill lg-pill--blue" style="margin-left:6px;">Priority: P0 (92%)</span>
            <span class="lg-pill lg-pill--blue" style="margin-left:6px;">Outreach Readiness: 91 / 100</span>
          </div>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--muted);">POST /api/ai/score-lead · gemini-decision-1 (8 parallel checks · PDF/Image RFP ready)</span>
        </div>
        <div class="lg-score-bars">
          ${[
            ['Annotation & Data Fit', 94],
            ['Model Evaluation Fit', 68],
            ['Worth Immediate Outreach', 91],
            ['Business Systems Fit', 24],
            ['AI Agents Fit', 19],
          ]
            .map(
              ([label, pct]) => `
                <div class="lg-score-row">
                  <strong style="font-size:12.5px;">${label}</strong>
                  <div class="lg-prob-bar"><div class="lg-prob-bar__fill" style="width:${pct}%;"></div></div>
                  <span style="font-family:var(--font-mono);font-size:12px;font-weight:700;text-align:right;">${pct}%</span>
                </div>
              `
            )
            .join('')}
        </div>
        <p style="margin:12px 0 0;font-size:12.5px;color:var(--muted);">Supports multimodal RFP PDFs or screenshots up to ~7.5 MB, plus <strong>Batch Calibrated Scoring</strong> for up to 20 companies in parallel with 1-click bulk apply.</p>
      `;
    } else if (state.aiTool === 'outreach') {
      const tone = OUTREACH_TONES[state.outreachTone];
      outputEl.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
          ${Object.entries(OUTREACH_TONES)
            .map(
              ([k, v]) =>
                `<button type="button" class="lg-fit-preset ${k === state.outreachTone ? 'is-active' : ''}" data-tone-key="${k}">${escapeHtml(v.label)}</button>`
            )
            .join('')}
        </div>
        <div class="lg-email-preview"><strong>Subject:</strong> ${escapeHtml(tone.subject)}\n\n${escapeHtml(tone.body)}</div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;">
          <span style="font-size:12px;color:var(--muted);">Enforces <strong>team greeting</strong> ("Hi Lute Robotics team,"), copies <strong>Rich HTML ACES Logo Signature</strong>, and opens pre-filled <strong>Gmail Compose</strong> + tracks sender inbox.</span>
          <span class="lg-pill lg-pill--blue">POST /api/ai/generate-email &amp; /rephrase-email</span>
        </div>
      `;
      outputEl.querySelectorAll('[data-tone-key]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.outreachTone = btn.getAttribute('data-tone-key');
          renderAiSuite();
          setStatus(`Switched AI Outreach tone to ${OUTREACH_TONES[state.outreachTone].label}.`);
        });
      });
    } else if (state.aiTool === 'sequence') {
      outputEl.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <strong style="font-family:var(--font-display);font-size:15px;">4-Touch Email Follow-Up Cadence (Day 1 → 3 → 7 → 14)</strong>
          <span class="lg-pill lg-pill--blue">POST /api/ai/sequence · Synced to My Work</span>
        </div>
        <div class="lg-seq-grid">
          <div class="lg-seq-step">
            <span>TOUCH 1 · DAY 1</span>
            <strong>Initial Pitch</strong>
            <p>References $20M Seed + vision/tactile labeling need and proposes a 48-hr 500-clip calibration slice.</p>
          </div>
          <div class="lg-seq-step">
            <span>TOUCH 2 · DAY 3</span>
            <strong>Soft Bump</strong>
            <p>Short 3-sentence check-in keeping the thread light and offering a 1-page IAA rubric sample.</p>
          </div>
          <div class="lg-seq-step">
            <span>TOUCH 3 · DAY 7</span>
            <strong>Pilot Value-Add</strong>
            <p>Shares benchmark metrics on dual-pass multimodal QA turnaround &amp; zero lock-in onboarding.</p>
          </div>
          <div class="lg-seq-step">
            <span>TOUCH 4 · DAY 14</span>
            <strong>Polite Breakup</strong>
            <p>Closes the loop cleanly while leaving the door open for future perception data sprints.</p>
          </div>
        </div>
      `;
    } else if (state.aiTool === 'reply') {
      const sc = REPLY_SCENARIOS[state.replyScenario];
      outputEl.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          ${Object.entries(REPLY_SCENARIOS)
            .map(
              ([k, v]) =>
                `<button type="button" class="lg-fit-preset ${k === state.replyScenario ? 'is-active' : ''}" data-reply-key="${k}">${escapeHtml(v.label)}</button>`
            )
            .join('')}
        </div>
        <div style="background:#FFFFFF;border:1px solid var(--line);border-radius:10px;padding:12px 14px;font-size:13px;color:var(--ink-secondary);margin-bottom:10px;">
          <strong>Inbound Prospect Reply:</strong> ${escapeHtml(sc.incoming)}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
          <span class="lg-pill lg-pill--ok">Status: ${escapeHtml(sc.status)}</span>
          <span class="lg-pill lg-pill--blue">Recommended Stage: ${escapeHtml(sc.stage)}</span>
          <span class="lg-pill lg-pill--warn">Urgency: ${escapeHtml(sc.urgent)}</span>
        </div>
        <div class="lg-email-preview">${escapeHtml(sc.draft)}</div>
      `;
      outputEl.querySelectorAll('[data-reply-key]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.replyScenario = btn.getAttribute('data-reply-key');
          renderAiSuite();
          setStatus(`Classified inbound reply with gemini-decision-1 + drafted Gmail response.`);
        });
      });
    } else if (state.aiTool === 'coach') {
      outputEl.innerHTML = `
        <div class="lg-split">
          <div class="lg-card-box lg-card-box--white">
            <h3>Stateful AI Deal Coach (SSE + Google Search)</h3>
            <p class="lg-sub">POST /api/ai/deal-coach · Multi-turn memory via previous_interaction_id</p>
            <div style="font-size:13px;display:grid;gap:8px;color:var(--ink-secondary);">
              <div style="background:#F4F7FC;padding:9px 11px;border-radius:8px;"><strong>Rep:</strong> “They asked how we guarantee label consistency on tactile slip events.”</div>
              <div style="background:#EBF1FC;padding:10px 12px;border-radius:8px;color:var(--ink);"><strong>Deal Coach:</strong> Propose a 2-stage calibration gate: 50 gold-standard clips reviewed jointly with their perception lead, dual-pass blind QA targeting Cohen’s κ ≥ 0.88, and a 48-hour pilot SLA before scaling pod hours.</div>
            </div>
          </div>
          <div class="lg-card-box lg-card-box--white">
            <h3>Deep Research Account Dossier</h3>
            <p class="lg-sub">deep-research-preview-04-2026 · Async background polling every 8s</p>
            <ul class="lg-feature-list">
              <li>1. Executive Buying Signal Summary (auto-saved to CRM)</li>
              <li>2. Recent Funding, Partnerships &amp; Launch Timeline</li>
              <li>3. Leadership, ML Data &amp; Procurement Buyers</li>
              <li>4. AI/Data Stack &amp; Open Hiring Signals</li>
              <li>5. Tailored ACES Pilot Offer &amp; Pricing Framing</li>
            </ul>
          </div>
        </div>
      `;
    } else if (state.aiTool === 'contacts') {
      outputEl.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
          <strong style="font-family:var(--font-display);font-size:15px;">AI Contact Email &amp; Form Finder (Google Search Grounded)</strong>
          <span class="lg-pill lg-pill--blue">POST /api/ai/find-contacts · 1-Click Save &amp; Use</span>
        </div>
        <div class="lg-queue-list">
          <div class="lg-queue-item">
            <div class="lg-queue-meta">
              <strong>data@lute.ai <span class="lg-pill lg-pill--ok">Verified on lute.ai/careers</span></strong>
              <span>Recommended primary route · Direct perception &amp; data partnerships inbox</span>
            </div>
            <span class="lg-pill lg-pill--blue">Saved to Contacts</span>
          </div>
          <div class="lg-queue-item">
            <div class="lg-queue-meta">
              <strong>https://lute.ai/partners <span class="lg-pill lg-pill--blue">Official Contact Form</span></strong>
              <span>Opens form URL &amp; auto-copies drafted pitch to clipboard for instant submission</span>
            </div>
            <span class="lg-pill lg-pill--muted">Open Form + Copy</span>
          </div>
          <div class="lg-queue-item">
            <div class="lg-queue-meta">
              <strong>linkedin.com/company/lute-ai <span class="lg-pill lg-pill--muted">Alternative Outreach</span></strong>
              <span>Cross-referenced decision-maker profiles &amp; vendor application links</span>
            </div>
            <span class="lg-pill lg-pill--muted">Alt Channel</span>
          </div>
        </div>
      `;
    }
  }

  document.querySelectorAll('[data-ai-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.aiTool = btn.getAttribute('data-ai-tool');
      renderAiSuite();
      setStatus(`Previewing ${btn.textContent.trim()} inside ACES Leads.`);
    });
  });

  /* ---------- Render Tab 5: Partners & Management KPIs ---------- */
  function renderPartners() {
    const listEl = document.getElementById('lgPartnersList');
    const rescueEl = document.getElementById('lgRescueBox');
    if (!listEl || !rescueEl) return;

    listEl.innerHTML = state.partners
      .map(
        (p) => `
          <div class="lg-card-box lg-card-box--white" style="margin-bottom:10px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
              <strong style="font-family:var(--font-display);font-size:15px;">${escapeHtml(p.name)}</strong>
              <span class="lg-pill ${p.status === 'active' ? 'lg-pill--ok' : 'lg-pill--blue'}">${escapeHtml(p.status.toUpperCase())}</span>
            </div>
            <div style="font-size:12.5px;color:var(--muted);margin-bottom:8px;"><strong>Rate &amp; Billing:</strong> ${escapeHtml(p.rate)}</div>
            <div style="font-size:12.5px;margin-bottom:6px;">
              <strong>Contracts:</strong>
              ${p.contracts
                .map((c) => `<span class="lg-pill lg-pill--muted" style="margin-left:4px;">${escapeHtml(c.title)} (${escapeHtml(c.status)})</span>`)
                .join('')}
            </div>
            <div style="font-size:12.5px;margin-bottom:8px;">
              <strong>Jobs:</strong>
              ${p.jobs
                .map((j) => `<span class="lg-pill lg-pill--blue" style="margin-left:4px;">${escapeHtml(j.title)} · ${escapeHtml(j.status)}</span>`)
                .join('')}
            </div>
            <div style="font-size:12.5px;color:var(--ink-secondary);padding-top:8px;border-top:1px solid var(--line);">
              <strong>Next Action:</strong> ${escapeHtml(p.nextAction)}
            </div>
          </div>
        `
      )
      .join('');

    rescueEl.innerHTML = `
      <div class="lg-queue-item" style="margin-bottom:10px;">
        <div class="lg-queue-meta">
          <strong>Kestrel MedTech · Sitting 14d in Contacted (threshold: 10d)</strong>
          <span>Pipeline Hygiene Watchlist flags stale stages &amp; missing next steps automatically.</span>
        </div>
        <button type="button" class="lg-mini-btn lg-mini-btn--solid" id="lgRescueBtn">
          ${state.rescueDraftVisible ? 'Hide Rescue Bump' : 'Tool: Rescue Bump'}
        </button>
      </div>
      ${
        state.rescueDraftVisible
          ? `<div class="lg-email-preview"><strong>AI Stale Deal Rescue (/api/ai/stale-rescue):</strong>\nSubject: Quick check-in on clinical VLM rubric QA\n\nHi Kestrel MedTech team,\n\nWanted to float this back up in case your clinical VLM evaluation rubric sprint shifted timelines. Happy to run a 25-case medical QA calibration sample whenever your review queue opens up.\n\nShould we revisit next month or test a small slice now?</div>`
          : ''
      }
    `;

    const rescueBtn = document.getElementById('lgRescueBtn');
    if (rescueBtn) {
      rescueBtn.addEventListener('click', () => {
        state.rescueDraftVisible = !state.rescueDraftVisible;
        renderPartners();
        if (state.rescueDraftVisible) {
          setStatus('Generated 65-word Stale Deal Rescue bump via /api/ai/stale-rescue.');
        }
      });
    }
  }

  /* ---------- Top Bar Quick Actions ---------- */
  const resetAllBtn = document.getElementById('lgResetDemoBtn');
  if (resetAllBtn) {
    resetAllBtn.addEventListener('click', () => {
      state = JSON.parse(JSON.stringify(INITIAL_STATE));
      switchTab('my-work');
      renderAll();
      setStatus('Reset simulated ACES Leads workspace to default sample data.');
    });
  }

  const jumpHuntBtn = document.getElementById('lgQuickHuntBtn');
  if (jumpHuntBtn) {
    jumpHuntBtn.addEventListener('click', () => {
      switchTab('hunter');
      state.huntedLeads = HUNT_PROMPTS[state.huntPromptIdx].results.map((r) => ({ ...r }));
      renderHunter();
      setStatus('Ran simulated multi-channel AI Auto-Hunt — click "Save to Pipeline" on any lead.');
    });
  }

  function renderAll() {
    renderMyWork();
    renderHunter();
    renderPipeline();
    renderAiSuite();
    renderPartners();
  }

  renderAll();
})();
