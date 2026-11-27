/* ==========================================================================
   SAMPLE 5 — Meridian Payroll Desk Calculation Engine
   ========================================================================== */

(function () {
  'use strict';

  const INITIAL_EMPLOYEES = [
    { id: 'EMP-101', name: 'Carla Mendoza', role: 'Store Operations Manager', bank: 'BPI •••• 4821', baseSemi: 24000, otHours: 4, bonus: 1500, email: 'carla.m@meridiancraft.ph' },
    { id: 'EMP-102', name: 'Paolo Reyes', role: 'Regional Sales Lead', bank: 'BDO •••• 7710', baseSemi: 22500, otHours: 2, bonus: 3000, email: 'paolo.r@meridiancraft.ph' },
    { id: 'EMP-103', name: 'Mina Dizon', role: 'Lead Cashier & Barista', bank: 'GCash •••• 9912', baseSemi: 13500, otHours: 6, bonus: 500, email: 'mina.d@meridiancraft.ph' },
    { id: 'EMP-104', name: 'Rico Villanueva', role: 'Senior Technician', bank: 'BPI •••• 3104', baseSemi: 16000, otHours: 5, bonus: 0, email: 'rico.v@meridiancraft.ph' },
    { id: 'EMP-105', name: 'Bianca Lim', role: 'Front Desk Coordinator', bank: 'BDO •••• 6055', baseSemi: 14000, otHours: 0, bonus: 800, email: 'bianca.l@meridiancraft.ph' },
    { id: 'EMP-106', name: 'Jayson Tan', role: 'Warehouse & Dispatch Lead', bank: 'GCash •••• 2248', baseSemi: 15000, otHours: 8, bonus: 500, email: 'jayson.t@meridiancraft.ph' }
  ];

  let employees = JSON.parse(JSON.stringify(INITIAL_EMPLOYEES));
  let selectedEmpId = 'EMP-101';
  let disbursed = false;
  let payPeriod = 'Nov 16 – Nov 30, 2026';

  // DOM refs
  const payrollKpis = document.getElementById('payrollKpis');
  const payPeriodSelect = document.getElementById('payPeriodSelect');
  const batchStatusBadge = document.getElementById('batchStatusBadge');
  const approveRunBtn = document.getElementById('approveRunBtn');
  const payrollTableBody = document.getElementById('payrollTableBody');
  const bankSummary = document.getElementById('bankSummary');

  const slipPeriod = document.getElementById('slipPeriod');
  const slipStatus = document.getElementById('slipStatus');
  const slipMeta = document.getElementById('slipMeta');
  const slipEarnings = document.getElementById('slipEarnings');
  const slipDeductions = document.getElementById('slipDeductions');
  const slipNetPay = document.getElementById('slipNetPay');
  const sendPayslipBtn = document.getElementById('sendPayslipBtn');
  const payslipToast = document.getElementById('payslipToast');
  const heroRunDemoBtn = document.getElementById('heroRunDemoBtn');
  const resetPayrollBtn = document.getElementById('resetPayrollBtn');

  function calcPay(emp) {
    // Hourly rate based on 11 working days (88 hrs) per semi-monthly cutoff, 1.25x OT
    const hourly = emp.baseSemi / 88;
    const otPay = Math.round(emp.otHours * hourly * 1.25);
    const gross = emp.baseSemi + otPay + emp.bonus;

    // Realistic semi-monthly statutory contributions & simplified withholding tax
    const sss = Math.min(675, Math.round(emp.baseSemi * 0.045));
    const philHealth = Math.round(emp.baseSemi * 0.025);
    const pagIbig = 100;
    const taxable = Math.max(0, gross - (sss + philHealth + pagIbig));
    const withholdingTax = taxable > 10417 ? Math.round((taxable - 10417) * 0.15) : 0;

    const totalDeductions = sss + philHealth + pagIbig + withholdingTax;
    const netPay = Math.max(0, gross - totalDeductions);

    return { otPay, gross, sss, philHealth, pagIbig, withholdingTax, totalDeductions, netPay };
  }

  function renderKpis() {
    let totalGross = 0;
    let totalDed = 0;
    let totalNet = 0;
    employees.forEach((e) => {
      const c = calcPay(e);
      totalGross += c.gross;
      totalDed += c.totalDeductions;
      totalNet += c.netPay;
    });

    payrollKpis.innerHTML = `
      <div class="pr-kpi">
        <span>Total Gross Payroll</span>
        <strong>₱${totalGross.toLocaleString()}</strong>
        <small>${employees.length} active employees</small>
      </div>
      <div class="pr-kpi">
        <span>Statutory &amp; Tax Withheld</span>
        <strong>₱${totalDed.toLocaleString()}</strong>
        <small>SSS, PhilHealth, Pag-IBIG, Tax</small>
      </div>
      <div class="pr-kpi">
        <span>Net Disbursement</span>
        <strong style="color:var(--pr-green);">₱${totalNet.toLocaleString()}</strong>
        <small>${disbursed ? 'Released to bank & e-wallets' : 'Ready for batch approval'}</small>
      </div>
      <div class="pr-kpi">
        <span>Batch Reference</span>
        <strong>PAY-26-22</strong>
        <small>${disbursed ? 'Disbursed ✓' : 'Draft Mode'}</small>
      </div>
    `;
  }

  function renderTable() {
    payrollTableBody.innerHTML = employees.map((emp) => {
      const c = calcPay(emp);
      const sel = emp.id === selectedEmpId;
      return `
        <tr class="${sel ? 'is-selected' : ''}" data-select-emp="${emp.id}">
          <td style="cursor:pointer;">
            <strong>${escapeHtml(emp.name)}</strong><br>
            <span style="font-size:11.5px; color:var(--pr-muted);">${emp.id} · ${escapeHtml(emp.role)}</span>
          </td>
          <td class="pr-mono">₱${emp.baseSemi.toLocaleString()}</td>
          <td>
            <input type="number" min="0" max="40" step="1" class="pr-num-input" value="${emp.otHours}" data-edit-ot="${emp.id}" ${disbursed ? 'disabled' : ''} aria-label="Overtime hours for ${escapeHtml(emp.name)}">
          </td>
          <td>
            <input type="number" min="0" max="50000" step="250" class="pr-num-input" value="${emp.bonus}" data-edit-bonus="${emp.id}" ${disbursed ? 'disabled' : ''} aria-label="Bonus for ${escapeHtml(emp.name)}">
          </td>
          <td class="pr-mono" style="color:var(--pr-muted);">-₱${c.totalDeductions.toLocaleString()}</td>
          <td class="pr-mono"><strong style="color:var(--pr-green);">₱${c.netPay.toLocaleString()}</strong></td>
        </tr>
      `;
    }).join('');

    payrollTableBody.querySelectorAll('[data-select-emp]').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.tagName === 'INPUT') return;
        selectedEmpId = row.getAttribute('data-select-emp');
        payslipToast.classList.remove('is-visible');
        renderTable();
        renderPayslip();
      });
    });

    payrollTableBody.querySelectorAll('[data-edit-ot]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const emp = employees.find((e) => e.id === inp.getAttribute('data-edit-ot'));
        if (!emp) return;
        emp.otHours = Math.max(0, parseInt(inp.value, 10) || 0);
        selectedEmpId = emp.id;
        updateCalculatedCells();
      });
    });

    payrollTableBody.querySelectorAll('[data-edit-bonus]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const emp = employees.find((e) => e.id === inp.getAttribute('data-edit-bonus'));
        if (!emp) return;
        emp.bonus = Math.max(0, parseInt(inp.value, 10) || 0);
        selectedEmpId = emp.id;
        updateCalculatedCells();
      });
    });

    renderBankSummary();
  }

  function updateCalculatedCells() {
    // Update row deduction & net cells without losing focus on active number inputs
    employees.forEach((emp) => {
      const row = payrollTableBody.querySelector(`[data-select-emp="${emp.id}"]`);
      if (!row) return;
      const c = calcPay(emp);
      const cells = row.querySelectorAll('td');
      cells[4].textContent = `-₱${c.totalDeductions.toLocaleString()}`;
      cells[5].innerHTML = `<strong style="color:var(--pr-green);">₱${c.netPay.toLocaleString()}</strong>`;
    });
    renderKpis();
    renderBankSummary();
    renderPayslip();
  }

  function renderBankSummary() {
    const channels = { BPI: 0, BDO: 0, GCash: 0 };
    employees.forEach((e) => {
      const net = calcPay(e).netPay;
      if (e.bank.startsWith('BPI')) channels.BPI += net;
      else if (e.bank.startsWith('BDO')) channels.BDO += net;
      else channels.GCash += net;
    });
    bankSummary.innerHTML = `
      <span>BPI Payroll: <strong>₱${channels.BPI.toLocaleString()}</strong></span>
      <span>BDO Payroll: <strong>₱${channels.BDO.toLocaleString()}</strong></span>
      <span>GCash Payroll: <strong>₱${channels.GCash.toLocaleString()}</strong></span>
    `;
  }

  function renderPayslip() {
    const emp = employees.find((e) => e.id === selectedEmpId) || employees[0];
    const c = calcPay(emp);

    slipPeriod.textContent = payPeriod;
    slipStatus.textContent = disbursed ? 'DISBURSED ✓' : 'DRAFT';
    slipStatus.className = 'batch-badge' + (disbursed ? ' batch-badge--done' : '');

    slipMeta.innerHTML = `
      <div><strong>${escapeHtml(emp.name)}</strong> (${emp.id})</div>
      <div style="color:var(--pr-muted);">${escapeHtml(emp.role)}</div>
      <div style="color:var(--pr-muted);">Payout channel: <strong>${escapeHtml(emp.bank)}</strong></div>
    `;

    slipEarnings.innerHTML = `
      <div class="payslip__row"><span>Basic Semi-Monthly Pay</span><strong>₱${emp.baseSemi.toLocaleString()}</strong></div>
      <div class="payslip__row"><span>Overtime Pay (${emp.otHours} hrs @ 1.25x)</span><strong>₱${c.otPay.toLocaleString()}</strong></div>
      <div class="payslip__row"><span>Bonus / Allowance</span><strong>₱${emp.bonus.toLocaleString()}</strong></div>
      <div class="payslip__row" style="border-top:1px solid var(--pr-line); padding-top:6px;"><span><strong>Gross Earnings</strong></span><strong>₱${c.gross.toLocaleString()}</strong></div>
    `;

    slipDeductions.innerHTML = `
      <div class="payslip__row"><span>SSS Contribution</span><strong>-₱${c.sss.toLocaleString()}</strong></div>
      <div class="payslip__row"><span>PhilHealth Contribution</span><strong>-₱${c.philHealth.toLocaleString()}</strong></div>
      <div class="payslip__row"><span>Pag-IBIG Fund</span><strong>-₱${c.pagIbig.toLocaleString()}</strong></div>
      <div class="payslip__row"><span>Withholding Tax</span><strong>-₱${c.withholdingTax.toLocaleString()}</strong></div>
    `;

    slipNetPay.textContent = `₱${c.netPay.toLocaleString()}`;
  }

  /* ---------- Events ---------- */
  payPeriodSelect.addEventListener('change', () => {
    payPeriod = payPeriodSelect.value;
    renderPayslip();
  });

  approveRunBtn.addEventListener('click', () => {
    disbursed = !disbursed;
    batchStatusBadge.textContent = disbursed ? 'DISBURSED · SENT TO BANK & WALLETS' : 'DRAFT · READY FOR APPROVAL';
    batchStatusBadge.className = 'batch-badge' + (disbursed ? ' batch-badge--done' : '');
    approveRunBtn.textContent = disbursed ? 'Re-open Draft for Edits' : 'Approve & Disburse Payroll Batch →';
    renderKpis();
    renderTable();
    renderPayslip();
  });

  sendPayslipBtn.addEventListener('click', () => {
    const emp = employees.find((e) => e.id === selectedEmpId);
    if (!emp) return;
    payslipToast.classList.add('is-visible');
    payslipToast.textContent = `✓ Payslip for ${payPeriod} sent to ${emp.email}`;
  });

  heroRunDemoBtn.addEventListener('click', () => {
    if (!disbursed) {
      employees[0].otHours = 8;
      employees[0].bonus = 2500;
      selectedEmpId = employees[0].id;
      renderKpis();
      renderTable();
      renderPayslip();
    }
    document.getElementById('payroll-run').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  resetPayrollBtn.addEventListener('click', () => {
    employees = JSON.parse(JSON.stringify(INITIAL_EMPLOYEES));
    disbursed = false;
    batchStatusBadge.textContent = 'DRAFT · READY FOR APPROVAL';
    batchStatusBadge.className = 'batch-badge';
    approveRunBtn.textContent = 'Approve & Disburse Payroll Batch →';
    payslipToast.classList.remove('is-visible');
    renderKpis();
    renderTable();
    renderPayslip();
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
  renderTable();
  renderPayslip();
})();
