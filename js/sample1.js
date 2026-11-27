/* ==========================================================================
   SAMPLE 1 — Lead Generator & AI Employees Company Management Engine
   ========================================================================== */

(function () {
  'use strict';

  const LEAD_POOLS = {
    hotels: [
      { id: 'LD-101', company: 'Solana Boutique Suites', contact: 'Elena Navarro', role: 'General Manager', email: 'elena@solanasuites.com', score: 95, pain: 'Manual WhatsApp & Instagram room inquiries', status: 'New' },
      { id: 'LD-102', company: 'Harborview Residences', contact: 'Daniel Chua', role: 'Operations Director', email: 'd.chua@harborview.sg', score: 91, pain: 'Slow direct booking follow-ups', status: 'New' },
      { id: 'LD-103', company: 'Casa Verde Resort Group', contact: 'Mia Villanueva', role: 'Marketing Head', email: 'mia@casaverderesorts.ph', score: 87, pain: 'No unified guest CRM across 3 branches', status: 'Outreach Sent' },
      { id: 'LD-104', company: 'Palm Coast Villas', contact: 'Owen Brooks', role: 'Owner', email: 'owen@palmcoastvillas.com', score: 84, pain: 'High OTA commissions, low direct bookings', status: 'New' }
    ],
    clinics: [
      { id: 'LD-201', company: 'ClearSmile Dental Studio', contact: 'Dr. Karen Lim', role: 'Clinic Director', email: 'drlim@clearsmile.ph', score: 96, pain: 'Missed recall reminders & chair no-shows', status: 'New' },
      { id: 'LD-202', company: 'Lumiere Skin & Laser', contact: 'Tricia Gomez', role: 'Branch Manager', email: 'tricia@lumiereskin.sg', score: 92, pain: 'Front desk overwhelmed by promo DMs', status: 'New' },
      { id: 'LD-203', company: 'Metro Ortho Care', contact: 'Dr. Paolo Cruz', role: 'Managing Partner', email: 'pcruz@metroortho.com', score: 88, pain: 'Manual patient intake forms & billing', status: 'Outreach Sent' },
      { id: 'LD-204', company: 'BrightLine Wellness Hub', contact: 'Rachel Tan', role: 'Operations Lead', email: 'rachel@brightline.au', score: 83, pain: 'Multi-doctor calendar conflicts', status: 'New' }
    ],
    logistics: [
      { id: 'LD-301', company: 'Pacific Fresh Exports', contact: 'Marcus Ong', role: 'Export Manager', email: 'm.ong@pacificfresh.sg', score: 94, pain: '48-hour delay quoting overseas buyers', status: 'New' },
      { id: 'LD-302', company: 'Apex Cold-Chain Supply', contact: 'Sophia Reyes', role: 'Sales Director', email: 'sreyes@apexcold.ph', score: 90, pain: 'Spreadsheet inventory mismatches', status: 'New' },
      { id: 'LD-303', company: 'Southern Star Provisions', contact: 'Luke Dawson', role: 'Procurement Lead', email: 'luke@southernstar.com.au', score: 86, pain: 'No multi-currency quote follow-ups', status: 'Outreach Sent' },
      { id: 'LD-304', company: 'Metroline Food Wholesale', contact: 'Hector Diaz', role: 'VP Operations', email: 'hdiaz@metrolinefood.com', score: 82, pain: 'Manual dispatch & dealer order sheets', status: 'New' }
    ]
  };

  let agents = [
    { id: 'aria', initials: 'AR', name: 'Aria', role: 'AI Lead Scout', desc: 'Scans target industries, verifies business contacts, and scores fit automatically.', active: true, completed: 42 },
    { id: 'ken', initials: 'KN', name: 'Ken', role: 'AI Sales & Outreach Rep', desc: 'Drafts personalized first-touch emails, handles replies, and books discovery calls.', active: true, completed: 31 },
    { id: 'mina', initials: 'MN', name: 'Mina', role: 'AI Operations Coordinator', desc: 'Tracks team deliverables, updates client status boards, and flags bottlenecks.', active: true, completed: 27 },
    { id: 'theo', initials: 'TH', name: 'Theo', role: 'AI Finance & KPI Analyst', desc: 'Reconciles daily revenue, invoice reminders, and weekly executive summaries.', active: true, completed: 19 }
  ];

  let tasks = [
    { id: 'TSK-01', title: 'Send 3-day follow-up to Casa Verde Resort Group', agent: 'Ken (AI Sales Rep)', status: 'Ready for Approval' },
    { id: 'TSK-02', title: 'Compile November weekly pipeline & cashflow digest', agent: 'Theo (AI Finance Analyst)', status: 'Ready for Approval' },
    { id: 'TSK-03', title: 'Enrich 12 new boutique hotel contacts in Singapore', agent: 'Aria (AI Lead Scout)', status: 'Completed' }
  ];

  let activityLog = [
    { time: 'Just now', actor: 'Aria · Lead Scout', text: 'Scored 4 high-fit prospects in Boutique Hotels & Resorts.' },
    { time: '12m ago', actor: 'Ken · Sales Rep', text: 'Drafted personalized outreach for Solana Boutique Suites.' },
    { time: '28m ago', actor: 'Theo · Finance Analyst', text: 'Prepared weekly executive cashflow digest for manager review.' }
  ];

  let activeLeads = LEAD_POOLS.hotels.map((l) => ({ ...l, market: 'Manila & Cebu' }));
  let selectedLeadId = activeLeads[0].id;
  let taskSeq = 4;

  // DOM refs
  const aiKpis = document.getElementById('aiKpis');
  const leadIndustry = document.getElementById('leadIndustry');
  const leadMarket = document.getElementById('leadMarket');
  const leadMinScore = document.getElementById('leadMinScore');
  const runDiscoveryBtn = document.getElementById('runDiscoveryBtn');
  const heroDiscoverBtn = document.getElementById('heroDiscoverBtn');
  const leadCountLabel = document.getElementById('leadCountLabel');
  const leadTableBody = document.getElementById('leadTableBody');
  const outreachPreview = document.getElementById('outreachPreview');
  const agentsGrid = document.getElementById('agentsGrid');
  const newTaskForm = document.getElementById('newTaskForm');
  const newTaskInput = document.getElementById('newTaskInput');
  const newTaskAgent = document.getElementById('newTaskAgent');
  const taskList = document.getElementById('taskList');
  const activityFeed = document.getElementById('activityFeed');

  function addLog(actor, text) {
    activityLog.unshift({ time: 'Just now', actor, text });
    if (activityLog.length > 10) activityLog.pop();
    renderActivity();
  }

  function renderKpis() {
    const activeCount = agents.filter((a) => a.active).length;
    const outreachCount = activeLeads.filter((l) => l.status !== 'New').length;
    const pendingApprovals = tasks.filter((t) => t.status === 'Ready for Approval').length;
    const totalDone = agents.reduce((sum, a) => sum + a.completed, 0);

    aiKpis.innerHTML = `
      <div class="ai-kpi">
        <span>Active AI Employees</span>
        <strong>${activeCount} / ${agents.length}</strong>
        <small>Running 24/7 workflows</small>
      </div>
      <div class="ai-kpi">
        <span>Qualified Leads Ready</span>
        <strong>${activeLeads.length}</strong>
        <small>${outreachCount} outreach launched</small>
      </div>
      <div class="ai-kpi">
        <span>Tasks Completed This Week</span>
        <strong>${totalDone}</strong>
        <small>Automated across sales &amp; ops</small>
      </div>
      <div class="ai-kpi">
        <span>Pending Manager Approvals</span>
        <strong>${pendingApprovals}</strong>
        <small>Human sign-off required</small>
      </div>
    `;
  }

  function renderLeads() {
    const minScore = parseInt(leadMinScore.value, 10) || 80;
    const visible = activeLeads.filter((l) => l.score >= minScore);
    leadCountLabel.textContent = `${visible.length} qualified leads`;

    if (visible.length && !visible.some((l) => l.id === selectedLeadId)) {
      selectedLeadId = visible[0].id;
    }

    leadTableBody.innerHTML = visible.map((l) => {
      const badgeCls =
        l.status === 'Meeting Booked'
          ? 'status-tag status-tag--booked'
          : l.status === 'Outreach Sent'
          ? 'status-tag status-tag--outreach'
          : 'status-tag';
      const actionLabel =
        l.status === 'New'
          ? 'Send AI Outreach'
          : l.status === 'Outreach Sent'
          ? 'Book Call ✓'
          : 'Booked';
      return `
        <tr style="${l.id === selectedLeadId ? 'background:var(--ai-blue-soft);' : ''}">
          <td>
            <button type="button" data-pick-lead="${l.id}" style="border:0; background:none; padding:0; text-align:left; cursor:pointer;">
              <strong style="color:var(--ai-ink); display:block;">${escapeHtml(l.company)}</strong>
              <span style="font-size:12px; color:var(--ai-muted);">${escapeHtml(l.contact)} · ${escapeHtml(l.role)}</span>
            </button>
          </td>
          <td>${escapeHtml(l.market)}</td>
          <td><span class="score-pill">${l.score}%</span></td>
          <td><span class="${badgeCls}">${l.status}</span></td>
          <td>
            <button type="button" class="ai-btn ${l.status === 'New' ? 'ai-btn--primary' : 'ai-btn--outline'} ai-btn--sm" data-advance-lead="${l.id}" ${l.status === 'Meeting Booked' ? 'disabled' : ''}>
              ${actionLabel}
            </button>
          </td>
        </tr>
      `;
    }).join('');

    leadTableBody.querySelectorAll('[data-pick-lead]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedLeadId = btn.getAttribute('data-pick-lead');
        renderLeads();
        renderOutreach();
      });
    });

    leadTableBody.querySelectorAll('[data-advance-lead]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-advance-lead');
        const lead = activeLeads.find((x) => x.id === id);
        if (!lead) return;
        selectedLeadId = id;

        if (lead.status === 'New') {
          lead.status = 'Outreach Sent';
          agents[1].completed += 1;
          tasks.unshift({
            id: `TSK-0${taskSeq++}`,
            title: `Follow up with ${lead.contact} at ${lead.company}`,
            agent: 'Ken (AI Sales Rep)',
            status: 'Ready for Approval'
          });
          addLog('Ken · Sales Rep', `Sent personalized outreach to ${lead.contact} (${lead.company}).`);
        } else if (lead.status === 'Outreach Sent') {
          lead.status = 'Meeting Booked';
          agents[2].completed += 1;
          addLog('Mina · Ops Coord', `Confirmed discovery call with ${lead.company} and added brief to manager calendar.`);
        }

        renderKpis();
        renderLeads();
        renderOutreach();
        renderAgents();
        renderTasks();
      });
    });
  }

  function renderOutreach() {
    const lead = activeLeads.find((l) => l.id === selectedLeadId) || activeLeads[0];
    if (!lead) return;
    outreachPreview.innerHTML = `
      <div style="font-size:12.5px; color:var(--ai-muted);">
        <strong>To:</strong> ${escapeHtml(lead.contact)} &lt;${escapeHtml(lead.email)}&gt;<br>
        <strong>Detected pain point:</strong> ${escapeHtml(lead.pain)}
      </div>
      <div class="outreach-box">Hi ${escapeHtml(lead.contact)},

I noticed ${escapeHtml(lead.company)} is growing across ${escapeHtml(lead.market)}. Many teams in your space lose hours every week to ${lead.pain.toLowerCase()}.

We build Aces Intelligence Powered workflows—combining automated customer booking/lead capture with AI employees that keep your team updated without extra headcount.

Open to a quick 15-minute walkthrough this week?

Best,
Ken · AI Sales Desk on behalf of your team</div>
      <button type="button" class="ai-btn ai-btn--primary ai-btn--sm" id="sendDraftBtn" ${lead.status === 'Meeting Booked' ? 'disabled' : ''}>
        ${lead.status === 'New' ? 'Approve & Send Outreach →' : lead.status === 'Outreach Sent' ? 'Simulate Prospect Reply & Book Call ✓' : '✓ Discovery Call Confirmed'}
      </button>
    `;

    const sendDraftBtn = document.getElementById('sendDraftBtn');
    if (sendDraftBtn) {
      sendDraftBtn.addEventListener('click', () => {
        const trigger = leadTableBody.querySelector(`[data-advance-lead="${lead.id}"]`);
        if (trigger) trigger.click();
      });
    }
  }

  function renderAgents() {
    agentsGrid.innerHTML = agents.map((a) => `
      <article class="agent-card ${a.active ? '' : 'is-paused'}">
        <div class="agent-top">
          <span class="agent-avatar">${a.initials}</span>
          <span class="agent-state ${a.active ? '' : 'agent-state--paused'}">${a.active ? 'ACTIVE' : 'PAUSED'}</span>
        </div>
        <h3>${a.name}</h3>
        <div class="agent-role">${a.role}</div>
        <p>${a.desc}</p>
        <div class="agent-foot">
          <span>${a.completed} tasks done</span>
          <button type="button" class="ai-btn ai-btn--outline ai-btn--sm" data-toggle-agent="${a.id}">
            ${a.active ? 'Pause' : 'Activate'}
          </button>
        </div>
      </article>
    `).join('');

    agentsGrid.querySelectorAll('[data-toggle-agent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const agent = agents.find((a) => a.id === btn.getAttribute('data-toggle-agent'));
        if (!agent) return;
        agent.active = !agent.active;
        addLog(`${agent.name} · ${agent.role}`, agent.active ? 'Resumed automated company schedule.' : 'Paused by manager.');
        renderKpis();
        renderAgents();
      });
    });
  }

  function renderTasks() {
    taskList.innerHTML = tasks.map((t) => `
      <div class="task-row">
        <div>
          <strong>${escapeHtml(t.title)}</strong>
          <span>${t.id} · Assigned to ${escapeHtml(t.agent)}</span>
        </div>
        <div>
          ${
            t.status === 'Completed'
              ? '<span class="status-tag status-tag--booked">Approved ✓</span>'
              : `<button type="button" class="ai-btn ai-btn--primary ai-btn--sm" data-approve-task="${t.id}">Approve Output</button>`
          }
        </div>
      </div>
    `).join('');

    taskList.querySelectorAll('[data-approve-task]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const task = tasks.find((t) => t.id === btn.getAttribute('data-approve-task'));
        if (!task) return;
        task.status = 'Completed';
        addLog('Manager', `Approved output for ${task.id}: "${task.title}".`);
        renderKpis();
        renderTasks();
      });
    });
  }

  function renderActivity() {
    activityFeed.innerHTML = activityLog.map((item) => `
      <div class="feed-item">
        <div class="feed-item__top">
          <span>${escapeHtml(item.actor)}</span>
          <span style="color:var(--ai-muted); font-weight:500;">${item.time}</span>
        </div>
        <div>${escapeHtml(item.text)}</div>
      </div>
    `).join('');
  }

  /* ---------- Event Listeners ---------- */
  function runDiscovery() {
    const industry = leadIndustry.value;
    const market = leadMarket.value;
    activeLeads = LEAD_POOLS[industry].map((l) => ({ ...l, market }));
    selectedLeadId = activeLeads[0].id;
    agents[0].completed += activeLeads.length;
    addLog('Aria · Lead Scout', `Discovered ${activeLeads.length} qualified ${industry} leads in ${market}.`);
    renderKpis();
    renderLeads();
    renderOutreach();
    renderAgents();
  }

  runDiscoveryBtn.addEventListener('click', runDiscovery);
  leadMinScore.addEventListener('change', () => { renderLeads(); renderOutreach(); });
  heroDiscoverBtn.addEventListener('click', () => {
    runDiscovery();
    document.getElementById('lead-gen').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  newTaskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = newTaskInput.value.trim();
    if (!title) return;
    const agentLabel = newTaskAgent.value;
    const id = `TSK-0${taskSeq++}`;
    tasks.unshift({ id, title, agent: agentLabel, status: 'Ready for Approval' });
    newTaskInput.value = '';
    addLog(agentLabel, `Executed delegated task (${id}): "${title}" — ready for manager approval.`);
    renderKpis();
    renderTasks();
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
  renderKpis();
  renderLeads();
  renderOutreach();
  renderAgents();
  renderTasks();
  renderActivity();
})();
