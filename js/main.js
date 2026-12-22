/* ==========================================================================
   ACES INTELLIGENCE FOR BUSINESS — Landing Page Interactive Motion Engine
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer =
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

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

  /* ---------- 2. Scroll Progress Hairline ---------- */
  const scrollProgress = document.getElementById('scrollProgress');
  if (scrollProgress) {
    let ticking = false;
    const updateProgress = () => {
      ticking = false;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateProgress);
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  /* ---------- 3. Hero Cursor-Reactive Light Field ---------- */
  const heroSection = document.getElementById('heroSection');
  if (heroSection && finePointer && !prefersReducedMotion) {
    let rafGlow = 0;
    let gx = 50;
    let gy = 24;
    heroSection.addEventListener(
      'pointermove',
      (e) => {
        const rect = heroSection.getBoundingClientRect();
        gx = ((e.clientX - rect.left) / rect.width) * 100;
        gy = ((e.clientY - rect.top) / rect.height) * 100;
        if (!rafGlow) {
          rafGlow = requestAnimationFrame(() => {
            rafGlow = 0;
            heroSection.style.setProperty('--mx', `${gx.toFixed(1)}%`);
            heroSection.style.setProperty('--my', `${gy.toFixed(1)}%`);
          });
        }
      },
      { passive: true }
    );
  }

  /* ---------- 4. Interactive Hero Workflow Motion Switcher ---------- */
  const WORKFLOWS = [
    {
      s1Label: 'Multi-Channel Discovery',
      s1Text: 'AI Auto-Hunter, 5-tier scraper & 1,000-row CSV',
      s2Label: 'ACES Leads · 15 Gemini Tools',
      s2Text: 'Go/Skip Fit Check, Decision-1 scoring & Deal Coach',
      s3Label: 'Outcome',
      s3Text: '7-stage Kanban, 4-touch sequences & Partner contracts',
      href: '/lead-generation-system',
      cta: 'Explore ACES Leads Pilot',
      external: false
    },
    {
      s1Label: 'Player Action',
      s1Text: 'Books Court 2 (6 PM) + 4 paddles',
      s2Label: 'Aces Intelligence',
      s2Text: 'Splits fee ÷ 4 & locks court schedule',
      s3Label: 'Outcome',
      s3Text: 'Instant court pass synced to front desk',
      href: '/sports-booking',
      cta: 'Open Sports Booking System',
      external: false
    },
    {
      s1Label: 'Promo Click',
      s1Text: 'Taps “Weekday haircut” social offer',
      s2Label: 'Aces Intelligence',
      s2Text: 'Checks stylist calendar & sends SMS',
      s3Label: 'Outcome',
      s3Text: 'Receptionist sees promo booking & reschedules',
      href: '/salon-booking',
      cta: 'Open Salon Booking System',
      external: false
    },
    {
      s1Label: 'Counter Sale',
      s1Text: 'Cashier rings 2x Benguet coffee bags',
      s2Label: 'Aces Intelligence',
      s2Text: 'Issues receipt #RCP-1049 & deducts stock',
      s3Label: 'Outcome',
      s3Text: 'Owner sees stock drop from 8 to 6 in daily report',
      href: '/retail-pos',
      cta: 'Open Retail POS & Inventory',
      external: false
    },
    {
      s1Label: 'Cutoff Input',
      s1Text: 'Manager updates overtime & bonus hours',
      s2Label: 'Aces Intelligence',
      s2Text: 'Computes SSS, PhilHealth, Pag-IBIG & tax',
      s3Label: 'Outcome',
      s3Text: 'Batch disbursed & payslips emailed instantly',
      href: '/payroll-system',
      cta: 'Open Payroll System',
      external: false
    },
    {
      s1Label: 'Export Inquiry',
      s1Text: 'Buyer requests 200 units to Singapore',
      s2Label: 'Aces Intelligence',
      s2Text: 'Routes to SEA rep & builds SGD quote',
      s3Label: 'Outcome',
      s3Text: 'Quote dispatched with Day-3 follow-up set',
      href: '/wholesale-b2b',
      cta: 'Open Wholesale & B2B Website',
      external: false
    },
    {
      s1Label: 'Select AI Provider',
      s1Text: 'Choose OpenAI, Claude, Gemini, DeepSeek, or Custom API',
      s2Label: 'Aces Intelligence Agents',
      s2Text: 'Booking, quotes, returns, reorders, shifts & campaigns',
      s3Label: 'Outcome',
      s3Text: '6 dedicated interactive AI agent demos live',
      href: 'https://agents.acesintelligence.xyz',
      cta: 'Explore Hire Your AI Employees',
      external: true
    },
    {
      s1Label: 'Student workspace',
      s1Text: 'Resume Science 9 in Grade 9 Narra',
      s2Label: 'Energy transfer quiz',
      s2Text: 'Answer two of three questions correctly to pass',
      s3Label: 'Teacher dashboard',
      s3Text: 'See updated progress and who needs follow-up',
      href: '/education-portal',
      cta: 'Try the Education Portal',
      external: false
    }
  ];

  const heroMotion = document.getElementById('heroMotion');
  const heroMotionStage = document.getElementById('heroMotionStage');
  const hmTabs = document.querySelectorAll('[data-hm-idx]');
  const hmProgressBar = document.getElementById('hmProgressBar');
  const hmTogglePlay = document.getElementById('hmTogglePlay');
  const hmLaunchLink = document.getElementById('hmLaunchLink');

  if (heroMotion && heroMotionStage && hmTabs.length) {
    let activeIdx = 0;
    let isPlaying = !prefersReducedMotion;
    let isHovering = false;
    let elapsed = 0;
    const DURATION = 4200;
    let lastTick = performance.now();

    function applyWorkflow(idx, animate) {
      activeIdx = (idx + WORKFLOWS.length) % WORKFLOWS.length;
      const wf = WORKFLOWS[activeIdx];
      elapsed = 0;

      hmTabs.forEach((tab) => {
        const match = Number(tab.getAttribute('data-hm-idx')) === activeIdx;
        tab.classList.toggle('is-active', match);
        tab.setAttribute('aria-selected', String(match));
      });

      const updateContent = () => {
        document.getElementById('hmStep1Label').textContent = wf.s1Label;
        document.getElementById('hmStep1Text').textContent = wf.s1Text;
        document.getElementById('hmStep2Label').textContent = wf.s2Label;
        document.getElementById('hmStep2Text').textContent = wf.s2Text;
        document.getElementById('hmStep3Label').textContent = wf.s3Label;
        document.getElementById('hmStep3Text').textContent = wf.s3Text;
        hmLaunchLink.href = wf.href;
        hmLaunchLink.textContent = wf.cta;
        if (wf.external) {
          hmLaunchLink.setAttribute('target', '_blank');
          hmLaunchLink.setAttribute('rel', 'noopener');
        } else {
          hmLaunchLink.removeAttribute('target');
          hmLaunchLink.removeAttribute('rel');
        }
      };

      if (animate && !prefersReducedMotion) {
        heroMotionStage.classList.add('is-switching');
        setTimeout(() => {
          updateContent();
          heroMotionStage.classList.remove('is-switching');
        }, 160);
      } else {
        updateContent();
      }
    }

    hmTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        applyWorkflow(Number(tab.getAttribute('data-hm-idx')), true);
      });
    });

    heroMotion.addEventListener('pointerenter', () => { isHovering = true; });
    heroMotion.addEventListener('pointerleave', () => { isHovering = false; });

    if (hmTogglePlay) {
      hmTogglePlay.textContent = isPlaying ? 'Pause' : 'Play';
      hmTogglePlay.addEventListener('click', () => {
        isPlaying = !isPlaying;
        hmTogglePlay.textContent = isPlaying ? 'Pause' : 'Play';
        hmTogglePlay.setAttribute('aria-label', isPlaying ? 'Pause auto-cycle' : 'Play auto-cycle');
        lastTick = performance.now();
      });
    }

    // Clicking the header <aces-logo> advances the workflow with a lively sync!
    const headerLogo = document.getElementById('headerLogo');
    if (headerLogo) {
      headerLogo.addEventListener('aces-logo-activate', () => {
        applyWorkflow(activeIdx + 1, true);
      });
    }

    function stepLoop(now) {
      const dt = Math.min(100, now - lastTick);
      lastTick = now;
      if (isPlaying && !isHovering && !document.hidden) {
        elapsed += dt;
        if (elapsed >= DURATION) {
          applyWorkflow(activeIdx + 1, true);
        }
      }
      if (hmProgressBar) {
        const pct = isPlaying ? Math.min(100, (elapsed / DURATION) * 100) : 0;
        hmProgressBar.style.width = `${pct.toFixed(1)}%`;
      }
      requestAnimationFrame(stepLoop);
    }

    applyWorkflow(0, false);
    if (!prefersReducedMotion) {
      requestAnimationFrame(stepLoop);
    }
  }

  /* ---------- 5. Sliding Pill Sample Filters ---------- */
  const filterWrap = document.getElementById('sampleFilters');
  const filterSlider = document.getElementById('filterSlider');
  const filterBtns = document.querySelectorAll('.sf-btn');
  const sampleCards = document.querySelectorAll('#samplesGrid .sample-card');

  function positionSlider(btn) {
    if (!filterSlider || !btn || !filterWrap) return;
    filterSlider.style.width = `${btn.offsetWidth}px`;
    filterSlider.style.transform = `translateX(${btn.offsetLeft}px)`;
  }

  if (filterWrap && filterBtns.length) {
    const initialActive = filterWrap.querySelector('.sf-btn.is-active') || filterBtns[0];
    requestAnimationFrame(() => positionSlider(initialActive));
    window.addEventListener('resize', () => {
      const current = filterWrap.querySelector('.sf-btn.is-active');
      if (current) positionSlider(current);
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-sf');
        filterBtns.forEach((b) => {
          const match = b === btn;
          b.classList.toggle('is-active', match);
          b.setAttribute('aria-selected', String(match));
        });
        positionSlider(btn);

        sampleCards.forEach((card, i) => {
          const cats = (card.getAttribute('data-sf-cat') || '').split(' ');
          const show = cat === 'all' || cats.includes(cat);
          card.classList.toggle('is-filtered-out', !show);
          if (show && !prefersReducedMotion) {
            card.classList.remove('is-filtering-in');
            void card.offsetWidth;
            card.style.animationDelay = `${i * 40}ms`;
            card.classList.add('is-filtering-in');
          }
        });
      });
    });
  }

  /* ---------- 6. Scroll-Triggered Staggered Reveals ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length && !prefersReducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-motion');
    const revealVisible = () => {
      const vh = window.innerHeight || 900;
      revealEls.forEach((el) => {
        if (el.classList.contains('is-revealed')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 120) {
          const delay = el.getAttribute('data-delay') || '0';
          el.style.transitionDelay = `${Math.min(Number(delay) || 0, 140)}ms`;
          el.classList.add('is-revealed');
        }
      });
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = el.getAttribute('data-delay') || '0';
            el.style.transitionDelay = `${Math.min(Number(delay) || 0, 140)}ms`;
            el.classList.add('is-revealed');
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 140px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
    revealVisible();
    let scrollRevealTick = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!scrollRevealTick) {
          scrollRevealTick = true;
          requestAnimationFrame(() => {
            scrollRevealTick = false;
            revealVisible();
          });
        }
      },
      { passive: true }
    );
  } else {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  }

  /* ---------- 7. Desktop 3D Micro-Tilt & Specular Sheen on Sample Cards ---------- */
  if (finePointer && !prefersReducedMotion) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        const rx = (0.5 - y) * 5.5;
        const ry = (x - 0.5) * 6.5;
        card.style.setProperty('--cx', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--cy', `${(y * 100).toFixed(1)}%`);
        card.style.transform = `perspective(900px) translateY(-4px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });

    /* Subtle magnetic pull on primary buttons */
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 4;
        const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 3;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ---------- 8. Visitor Time Zone Detection & Inquiry Form ---------- */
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

  const form = document.getElementById('projectInquiryForm');
  const confirmation = document.getElementById('inquiryConfirmation');
  const summaryEl = document.getElementById('inquirySummary');
  const resetBtn = document.getElementById('resetInquiryBtn');

  if (form && confirmation && summaryEl) {
    const sendButton = form.querySelector('button[type="submit"]');
    const buttonLabel = sendButton.textContent;
    const errorBox = document.getElementById('inquiryError');
    const errorMessage = document.getElementById('inquiryErrorMessage');
    const solutionSelect = document.getElementById('inqSolution');
    const extraFieldsBox = document.getElementById('automationExtraFields');
    const industryInput = document.getElementById('inqIndustry');
    let submissionId;
    let isSubmitting = false;

    const isAutomationSolution = () => solutionSelect && /social media|lead automation/i.test(solutionSelect.value);

    function syncAutomationFields() {
      if (!extraFieldsBox) return;
      const show = isAutomationSolution();
      extraFieldsBox.hidden = !show;
      if (industryInput) industryInput.required = show;
    }

    // Preselect from ?solution=<slug> and optional ?budget=starter|growth|custom
    const urlParams = new URLSearchParams(window.location.search);
    const urlSolution = (urlParams.get('solution') || '').toLowerCase();
    const listing = urlParams.get('listing');
    const propertyNotes = form.elements.namedItem('problem');
    if (urlSolution === 'virtual-tours' && listing && propertyNotes && !propertyNotes.value) {
      propertyNotes.value = listing.slice(0, propertyNotes.maxLength);
      urlParams.delete('listing');
      history.replaceState(history.state, '', location.pathname + '?' + urlParams.toString() + location.hash);
    }
    const urlBudget = (urlParams.get('budget') || '').toLowerCase();
    const budgetMap = {
      starter: 'Starter (₱14k–₱25k / $245–$450)',
      growth: 'Growth (₱35k–₱70k / $630–$1,250)',
      custom: 'Custom / Multi-channel (₱70k+ / $1,250+)',
      monthly: 'Monthly — Growth (₱9.9k–₱17.5k / $175–$300 per mo)',
      'monthly-starter': 'Monthly — Starter (₱3.9k–₱6.9k / $69–$119 per mo)',
      'monthly-growth': 'Monthly — Growth (₱9.9k–₱17.5k / $175–$300 per mo)',
      'monthly-custom': 'Monthly — Multi-channel (₱19.9k+ / $350+ per mo)',
    };
    const solutionMap = {
      'lead-generation-system': 'Lead Generation & CRM System (ACES Leads Pilot)',
      'aces-leads': 'Lead Generation & CRM System (ACES Leads Pilot)',
      leads: 'Lead Generation & CRM System (ACES Leads Pilot)',
      'education-portal': 'Education Portal & LMS',
      lms: 'Education Portal & LMS',
      education: 'Education Portal & LMS',
      'social-media-automation': 'Social Media & Lead Automation',
      social: 'Social Media & Lead Automation',
      'virtual-tours': 'ACES Spaces — Virtual Property Tours',
      'sports-booking': 'Sports Booking System',
      sports: 'Sports Booking System',
      'salon-booking': 'Salon Booking System',
      salon: 'Salon Booking System',
      'retail-pos': 'Retail POS & Inventory System',
      pos: 'Retail POS & Inventory System',
      'payroll-system': 'Payroll System',
      payroll: 'Payroll System',
      'wholesale-b2b': 'Wholesale & B2B Website',
      wholesale: 'Wholesale & B2B Website',
      b2b: 'Wholesale & B2B Website',
      'ai-operations': 'Hire AI Employees (Aces Agents)',
      'ai-employees': 'Hire AI Employees (Aces Agents)',
    };
    if (solutionSelect) {
      if (solutionMap[urlSolution]) {
        solutionSelect.value = solutionMap[urlSolution];
      } else if (budgetMap[urlBudget]) {
        solutionSelect.value = 'Social Media & Lead Automation';
      }
    }
    syncAutomationFields();
    const budgetSelect = document.getElementById('inqBudget');
    if (budgetSelect && budgetMap[urlBudget]) {
      budgetSelect.value = budgetMap[urlBudget];
    }
    if (solutionSelect) {
      solutionSelect.addEventListener('change', syncAutomationFields);
    }

    function clearFieldErrors() {
      form.querySelectorAll('.field-error').forEach((el) => {
        el.hidden = true;
        el.textContent = '';
      });
    }

    function setFieldError(name, msg) {
      const el = form.querySelector(`[data-err-for="${name}"]`);
      if (el) {
        el.textContent = msg;
        el.hidden = false;
      }
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting || sendButton.disabled) return;
      errorBox.hidden = true;
      clearFieldErrors();

      const nameEl = form.elements.namedItem('name');
      const bizEl = form.elements.namedItem('business');
      const emailEl = form.elements.namedItem('email');
      const probEl = form.elements.namedItem('problem');

      const name = (nameEl.value = nameEl.value.trim());
      const business = (bizEl.value = bizEl.value.trim());
      const email = (emailEl.value = emailEl.value.trim());
      const problem = (probEl.value = probEl.value.trim());
      const solution = solutionSelect ? solutionSelect.value : '';

      let firstInvalid = null;
      if (!name) { setFieldError('name', 'Please enter your name.'); firstInvalid ||= nameEl; }
      if (!business) { setFieldError('business', 'Please enter your business name.'); firstInvalid ||= bizEl; }
      if (!email || !/^[^\s<>@,;:]+@[^\s<>@,;:]+\.[^\s<>@,;:]+$/.test(email)) {
        setFieldError('email', 'Please enter a valid contact email address.');
        firstInvalid ||= emailEl;
      }

      const checkedServices = Array.from(form.querySelectorAll('input[name="requestedServices"]:checked')).map((i) => i.value);
      let industry = '';
      if (isAutomationSolution()) {
        industry = (industryInput.value = industryInput.value.trim());
        if (!industry) { setFieldError('industry', 'Please tell us your industry.'); firstInvalid ||= industryInput; }
        if (!checkedServices.length) {
          setFieldError('requestedServices', 'Select at least one automation service.');
          firstInvalid ||= form.querySelector('input[name="requestedServices"]');
        }
      }
      if (!problem) { setFieldError('problem', 'Please share a short note about what you want to automate.'); firstInvalid ||= probEl; }

      const consent = form.elements.namedItem('consent');
      if (!consent.checked) {
        setFieldError('consent', 'Please agree before sending your inquiry.');
        firstInvalid ||= consent;
      }
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const rawData = new FormData(form);
      const payloadObj = {
        consent: consent.checked,
        name,
        business,
        email,
        solution,
        problem,
        website: String(rawData.get('website') || ''),
        timeZone: visitorTz
      };
      if (isAutomationSolution()) {
        payloadObj.industry = industry;
        payloadObj.requestedServices = checkedServices.join(', ');
        payloadObj.facebookPage = String(rawData.get('facebookPage') || '').trim();
        payloadObj.instagramProfile = String(rawData.get('instagramProfile') || '').trim();
        payloadObj.inquiryVolume = String(rawData.get('inquiryVolume') || '').trim();
        payloadObj.currentTools = String(rawData.get('currentTools') || '').trim();
        payloadObj.budgetRange = String(rawData.get('budgetRange') || '').trim();
        payloadObj.additionalRequirements = String(rawData.get('additionalRequirements') || '').trim();
      }

      const body = JSON.stringify(payloadObj);
      if (!submissionId) {
        submissionId = crypto.randomUUID();
      }

      isSubmitting = true;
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
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.ok !== true || result.submissionId !== submissionId || !result.opportunityId) {
          errorMessage.textContent = result.error || 'We couldn’t send your inquiry. Please try again.';
          errorBox.hidden = false;
          return;
        }
      } catch {
        errorMessage.textContent = 'We couldn’t send your inquiry. Please try again.';
        errorBox.hidden = false;
        return;
      } finally {
        isSubmitting = false;
        sendButton.disabled = false;
        sendButton.textContent = buttonLabel;
      }

      const rows = [
        ['Contact', `${name} · ${business}`],
        ['Email', email],
        ['Interest', solution]
      ];
      if (payloadObj.industry) rows.push(['Industry', payloadObj.industry]);
      if (payloadObj.requestedServices) rows.push(['Services', payloadObj.requestedServices]);
      rows.push(['Time zone', visitorTz], ['Notes', problem]);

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
        syncAutomationFields();
        clearFieldErrors();
        submissionId = undefined;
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
