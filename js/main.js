/* ==========================================================================
   ACES INTELLIGENCE FOR BUSINESS — Simplified Landing Page Interactions
   ========================================================================== */

(function () {
  'use strict';

  /* Mobile nav toggle */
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

  /* Detect visitor time zone */
  const visitorTz = (() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Manila';
    } catch {
      return 'Asia/Manila';
    }
  })();

  const tzNote = document.getElementById('visitorTzNote');
  if (tzNote) {
    tzNote.textContent = `Scheduling & replies matched to your time zone (${visitorTz}).`;
  }

  /* Inquiry form submission */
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

      const rows = [
        ['Contact', `${name} · ${business}`],
        ['Email', email],
        ['Interest', form.solution.value],
        ['Time zone', visitorTz],
        ['Notes', problem]
      ];

      summaryEl.innerHTML = rows
        .map(([k, v]) => `<div><span style="color:var(--muted);">${escapeHtml(k)}</span><strong style="text-align:right;">${escapeHtml(v)}</strong></div>`)
        .join('');

      form.style.display = 'none';
      confirmation.classList.add('is-visible');
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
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
