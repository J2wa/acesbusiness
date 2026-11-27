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
    const sendButton = form.querySelector('button[type="submit"]');
    const buttonLabel = sendButton.textContent;
    const errorBox = document.getElementById('inquiryError');
    const errorMessage = document.getElementById('inquiryErrorMessage');
    let lastRequestBody;
    let submissionId;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (sendButton.disabled) return;
      errorBox.hidden = true;

      for (const field of form.querySelectorAll('[required]')) {
        field.value = field.value.trim();
      }
      if (!form.reportValidity()) return;

      const fields = Object.fromEntries(new FormData(form));
      const { name, business, email, solution, problem } = fields;
      const body = JSON.stringify({ ...fields, timeZone: visitorTz });
      if (body !== lastRequestBody) {
        submissionId = crypto.randomUUID();
        lastRequestBody = body;
      }

      sendButton.disabled = true;
      sendButton.textContent = 'Sending…';
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Idempotency-Key': submissionId
          },
          body
        });
        const result = await response.json();
        if (!response.ok || result.ok !== true) {
          errorMessage.textContent = result.error || 'We couldn’t send your inquiry. Please try again.';
          errorBox.hidden = false;
          return;
        }
      } catch {
        errorMessage.textContent = 'We couldn’t send your inquiry. Please try again.';
        errorBox.hidden = false;
        return;
      } finally {
        sendButton.disabled = false;
        sendButton.textContent = buttonLabel;
      }

      const rows = [
        ['Contact', `${name} · ${business}`],
        ['Email', email],
        ['Interest', solution],
        ['Time zone', visitorTz],
        ['Notes', problem]
      ];

      summaryEl.innerHTML = rows
        .map(([k, v]) => `<div><span style="color:var(--muted);">${escapeHtml(k)}</span><strong style="text-align:right;">${escapeHtml(v)}</strong></div>`)
        .join('');

      form.style.display = 'none';
      confirmation.classList.add('is-visible');
      confirmation.focus();
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        lastRequestBody = undefined;
        errorBox.hidden = true;
        confirmation.classList.remove('is-visible');
        form.style.display = '';
        form.elements.namedItem('name').focus();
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
