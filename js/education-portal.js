/* ==========================================================================
   Hiraya Academy and College · LMS Pilot Interactive Workspace Engine
   ========================================================================== */
(function () {
  'use strict';

  const sections = [
    {
      name: 'Grade 9 Narra',
      level: 'Junior high',
      teacher: 'Ms. Lara Villanueva',
      courses: ['Science 9', 'Mathematics 9', 'Filipino 9', 'English 9'],
      students: [
        ['Ana Reyes', [3, 4, 0, 1], 80, 0],
        ['Paolo Santos', [5, 4, 3, 4], 92, 1],
        ['Bea Dizon', [2, 2, 1, 2], 76, 5],
        ['Luis Mercado', [1, 1, 0, 1], 67, 2],
        ['Mika Flores', [4, 3, 2, 3], 88, 1],
        ['Enzo Bautista', [3, 3, 2, 2], 83, 3]
      ]
    },
    {
      name: 'BSIT 1-A',
      level: 'College',
      teacher: 'Mr. Carlo Agustin',
      courses: ['Introduction to Programming', 'College Algebra', 'Understanding the Self', 'Purposive Communication'],
      students: [
        ['Iya Ramos', [4, 3, 3, 2], 88, 1],
        ['Noel Garcia', [1, 1, 1, 1], 72, 3],
        ['Trina Lim', [5, 4, 3, 4], 94, 0],
        ['Gab Torres', [3, 2, 2, 2], 81, 6],
        ['Lea Navarro', [2, 3, 1, 2], 79, 2],
        ['Nico Cruz', [4, 4, 2, 3], 90, 1]
      ]
    }
  ];

  const coursePreviews = {
    1: {
      code: 'Ma',
      name: 'Mathematics 9',
      teacher: 'Mr. Rafael Soriano',
      unit: 'Unit 2 · Quadratic Functions & Parabolas',
      avg: '86%',
      note: 'Ana completed all 4 module checkpoints in Unit 2 and scored 18/20 on graphing vertex forms.',
      lessons: [
        ['Graphing quadratic equations', true],
        ['Finding vertex & axis of symmetry', true],
        ['Factoring & completing the square', true],
        ['Word problems & projectile height check', true]
      ]
    },
    2: {
      code: 'Fi',
      name: 'Filipino 9',
      teacher: 'Bb. Clarissa Bautista',
      unit: 'Yunit 2 · Maikling Kuwento at Tula ng Asya',
      avg: 'Not started',
      note: 'Unit 2 opens next week. Syllabus, reading anthology, and reflection prompts are ready for Grade 9 Narra.',
      lessons: [
        ['Pagbasa: Tanka at Haiku', false],
        ['Pagsusuri ng paksa at tono', false],
        ['Paglikha ng sariling maikling kuwento', false]
      ]
    },
    3: {
      code: 'En',
      name: 'English 9',
      teacher: 'Ms. Camille Tan',
      unit: 'Unit 2 · Literary Analysis & Rhetoric',
      avg: '82%',
      note: 'Essay outline is due in 3 days. Lesson 1 reading notes have been marked complete.',
      lessons: [
        ['Analyzing tone and imagery', true],
        ['Drafting a thesis claim (Due in 3 days)', false],
        ['Integrating textual evidence', false],
        ['Final analytical essay submission', false]
      ]
    }
  };

  const limits = [5, 4, 3, 4];

  const lessons = [
    {
      title: 'Parts of an ecosystem',
      text: 'In a school garden, grass, insects and soil microbes interact with light, water and soil. The living parts are biotic factors. Nonliving conditions, such as sunlight and temperature, are abiotic factors.',
      activity: 'Name one living and one nonliving part of a garden. Describe how one affects the other.'
    },
    {
      title: 'Producers and consumers',
      text: 'Grass makes sugars using sunlight, water and carbon dioxide. This makes it a producer. A grasshopper gets energy by eating grass, which makes it a consumer.',
      activity: 'Compare how a blade of grass and a grasshopper obtain energy. Which one could start a food chain?'
    },
    {
      title: 'Food chains and food webs',
      text: 'A food chain follows one feeding relationship at a time. Its arrows point from the organism being eaten to the organism receiving energy. A food web connects several chains in the same ecosystem.',
      activity: 'Follow the chain shown below. Imagine adding a maya bird that also eats grasshoppers to turn the chain into part of a food web.'
    },
    {
      title: 'Energy transfer',
      text: 'Sunlight supplies the energy that grass stores in sugars. When a grasshopper eats the grass, some stored energy reaches the grasshopper. It is the primary consumer because it eats the producer directly.',
      activity: 'A common estimate is that about 10% of the energy at one feeding level becomes available to the next. Organisms use much of the rest for life processes, and some energy leaves as heat or remains in waste.'
    },
    {
      title: 'Unit task: ecosystem report',
      text: 'Prepare a short report about a garden, pond or other ecosystem you know. Identify a producer and two consumers, trace the direction of energy transfer, and explain why less energy reaches the last consumer.',
      activity: 'Review or edit Ana’s sample ecosystem reflection below, then record her submission to update the Teacher and Admin views.'
    }
  ];

  const questions = [
    {
      q: 'What is the original source of energy in this garden food chain?',
      choices: ['The soil', 'The Sun', 'The grasshopper'],
      correct: 1,
      why: 'Grass captures sunlight and stores some of that energy in sugars.'
    },
    {
      q: 'About how much energy passes from one feeding level to the next?',
      choices: ['10%', '50%', '90%'],
      correct: 0,
      why: 'About 10% is a common estimate for the energy available at the next feeding level.'
    },
    {
      q: 'In grass → grasshopper → frog → snake, which organism is the primary consumer?',
      choices: ['Grass', 'Frog', 'Grasshopper'],
      correct: 2,
      why: 'The grasshopper eats the producer, placing it at the first consumer level.'
    }
  ];

  const chainLevels = [
    ['Grass', 'Producer', '1,000', 100, '100% baseline', 'Grass captures sunlight. In this example, 1,000 kJ are stored at the producer level.', 'leaf'],
    ['Grasshopper', 'Primary consumer', '100', 46, '10% retained', 'The grasshopper eats grass. About 100 kJ of the original 1,000 kJ are available; ~900 kJ leave as heat and life processes.', 'bug'],
    ['Frog', 'Secondary consumer', '10', 22, '1% retained', 'The frog eats the grasshopper. About 10 kJ of the 100 kJ at the previous level remain available here.', 'frog'],
    ['Snake', 'Tertiary consumer', '1', 10, '0.1% retained', 'The snake eats the frog. Only about 1 kJ of the original 1,000 kJ reaches the top consumer.', 'snake']
  ];

  const storageKey = 'aces-hiraya-pilot-v1';
  const defaultReportNote = 'Garden ecosystem: Bermuda grass (producer) captures sunlight, eaten by grasshoppers (primary consumer) and frogs (secondary consumer). Only ~10% transfers per level because organisms use most energy for movement, growth, and heat.';
  const total = (values) => values.reduce((a, b) => a + b, 0);
  const percent = (done, outOf) => Math.round((100 * done) / outOf);
  const initials = (name) => name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();

  const main = document.querySelector('#main');
  const nav = document.querySelector('.rail');
  const drawer = document.querySelector('#learner-detail');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const resetDemoBtn = document.getElementById('resetLmsDemoBtn');

  function loadProgress() {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey));
      if (
        value &&
        Array.isArray(value.answers) &&
        value.answers.length === 3 &&
        value.answers.every((v, i) => Number.isInteger(v) && v >= 0 && v < questions[i].choices.length)
      ) {
        return {
          answers: value.answers,
          submitted: value.submitted === true && score(value.answers) >= 2,
          reportNote: typeof value.reportNote === 'string' && value.reportNote.trim() ? value.reportNote : defaultReportNote,
          notes: value.notes && typeof value.notes === 'object' ? value.notes : {}
        };
      }
      if (value && value.notes && typeof value.notes === 'object') {
        return { answers: null, submitted: false, reportNote: defaultReportNote, notes: value.notes };
      }
    } catch {
      /* Storage restricted in private browsing */
    }
    return { answers: null, submitted: false, reportNote: defaultReportNote, notes: {} };
  }

  function score(answers) {
    return answers ? answers.filter((v, i) => v === questions[i].correct).length : 0;
  }

  let progress = loadProgress();
  let syllabusOpen = false;
  let activeClass = 0;
  let followOnly = false;
  let lesson = score(progress.answers) >= 2 ? 4 : 3;
  let reviewing = Boolean(progress.answers);
  let draftAnswers = [null, null, null];
  let energyLevel = 0;
  const adminFilters = { section: 'all', attention: 'all' };
  let inspectedId = null;
  let inspectedCourse = null;

  const passed = () => score(progress.answers) >= 2;
  const science = () => 3 + Number(passed()) + Number(progress.submitted);
  const counts = () => [science(), 4, 0, 1];
  const completed = () => total(counts());

  function quizAverage() {
    return passed() ? Math.round((4 * 80 + (score(progress.answers) * 100) / 3) / 5) : 80;
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch {
      const note = document.querySelector('#storage-note');
      if (note) note.hidden = false;
    }
  }

  const bar = (value, max, label) =>
    `<div class="progress ${value === max ? 'full' : ''}" role="progressbar" aria-label="${label}" aria-valuenow="${value}" aria-valuemax="${max}" aria-valuemin="0"><i style="width:${(100 * value) / max}%"></i></div>`;

  const pill = (label, type = '') => `<span class="pill ${type}">${label}</span>`;
  const heading = (eyebrow, title, extra = '') =>
    `<header class="page-title"><p class="lms-eyebrow">${eyebrow}</p><h1>${title}</h1>${extra}</header>`;

  function campusSvg() {
    return `<svg class="lms-campus-svg" viewBox="0 0 420 175" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="322" cy="48" r="24" fill="#E1B251" fill-opacity="0.9"/>
      <circle cx="322" cy="48" r="34" stroke="#E1B251" stroke-opacity="0.24" stroke-width="1.5"/>
      <path d="M16 146H404" stroke="rgba(255,255,255,0.45)" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M36 152H384" stroke="rgba(255,255,255,0.22)" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M52 145V88L72 72H188L198 88V145" fill="rgba(255,255,255,0.06)" stroke="#DCE8FF" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M226 145V82H328L354 94V145" fill="rgba(255,255,255,0.06)" stroke="#DCE8FF" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M52 88H196M228 94H354" stroke="#96BFFF" stroke-width="1.3"/>
      <rect x="66" y="98" width="12" height="16" rx="1.5" stroke="#BFD5FA" stroke-width="1.2"/>
      <rect x="92" y="98" width="12" height="16" rx="1.5" stroke="#BFD5FA" stroke-width="1.2"/>
      <rect x="118" y="98" width="12" height="16" rx="1.5" stroke="#BFD5FA" stroke-width="1.2"/>
      <rect x="144" y="98" width="12" height="16" rx="1.5" stroke="#BFD5FA" stroke-width="1.2"/>
      <rect x="66" y="121" width="12" height="16" rx="1.5" stroke="#BFD5FA" stroke-width="1.2"/>
      <rect x="92" y="121" width="12" height="16" rx="1.5" stroke="#BFD5FA" stroke-width="1.2"/>
      <rect x="118" y="121" width="12" height="16" rx="1.5" stroke="#BFD5FA" stroke-width="1.2"/>
      <rect x="144" y="121" width="12" height="16" rx="1.5" stroke="#BFD5FA" stroke-width="1.2"/>
      <rect x="258" y="102" width="12" height="16" rx="1.5" stroke="#BFD5FA" stroke-width="1.2"/>
      <rect x="284" y="102" width="12" height="16" rx="1.5" stroke="#BFD5FA" stroke-width="1.2"/>
      <rect x="310" y="102" width="12" height="16" rx="1.5" stroke="#BFD5FA" stroke-width="1.2"/>
      <rect x="258" y="123" width="12" height="16" rx="1.5" stroke="#BFD5FA" stroke-width="1.2"/>
      <rect x="284" y="123" width="12" height="16" rx="1.5" stroke="#BFD5FA" stroke-width="1.2"/>
      <rect x="310" y="123" width="12" height="16" rx="1.5" stroke="#BFD5FA" stroke-width="1.2"/>
      <path d="M168 145V74L210 46L252 74V145" fill="#0F234B" stroke="#FFFFFF" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M162 76L210 42L258 76" stroke="#F3D285" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="210" cy="64" r="7" stroke="#F3D285" stroke-width="1.5"/>
      <path d="M210 60V64L213 65" stroke="#F3D285" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M210 42V19H227L220 23.5L227 28H210" stroke="#F3D285" stroke-width="1.5" stroke-linejoin="round"/>
      <rect x="197" y="114" width="26" height="31" rx="2" fill="rgba(243,210,133,0.16)" stroke="#F3D285" stroke-width="1.5"/>
      <path d="M210 114V145M182 146H238" stroke="#F3D285" stroke-width="1.3"/>
      <path d="M32 145V126M23 128L32 110L41 128H23Z" stroke="#9DD4B4" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M372 145V126M363 128L372 110L381 128H363Z" stroke="#9DD4B4" stroke-width="1.4" stroke-linejoin="round"/>
    </svg>`;
  }

  function botanicalSvg() {
    return `<svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="92" cy="90" r="66" fill="#FFFFFF" fill-opacity="0.48"/>
      <path d="M90 156C90 120 82 76 50 40" stroke="#275845" stroke-width="2" stroke-linecap="round"/>
      <path d="M90 156C92 114 96 66 102 24" stroke="#275845" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M90 156C96 122 114 82 142 52" stroke="#275845" stroke-width="2" stroke-linecap="round"/>
      <path d="M77 110C62 104 54 96 48 86C61 88 71 95 77 110Z" fill="#3B8266" fill-opacity="0.22" stroke="#275845" stroke-width="1.4"/>
      <path d="M68 84C54 78 46 69 42 58C55 61 63 70 68 84Z" fill="#3B8266" fill-opacity="0.22" stroke="#275845" stroke-width="1.4"/>
      <path d="M94 96C110 86 122 83 134 84C124 95 110 100 94 96Z" fill="#3B8266" fill-opacity="0.22" stroke="#275845" stroke-width="1.4"/>
      <path d="M97 64C112 54 122 50 132 50C124 62 111 67 97 64Z" fill="#3B8266" fill-opacity="0.22" stroke="#275845" stroke-width="1.4"/>
      <path d="M96 68C81 56 72 48 67 36C80 41 89 51 96 68Z" fill="#3B8266" fill-opacity="0.22" stroke="#275845" stroke-width="1.4"/>
      <path d="M112 112C126 108 138 109 148 114C137 122 124 122 112 112Z" fill="#3B8266" fill-opacity="0.22" stroke="#275845" stroke-width="1.4"/>
      <circle cx="136" cy="36" r="9" fill="#E1B251" fill-opacity="0.55"/>
    </svg>`;
  }

  function trophicIcon(kind) {
    const icons = {
      leaf: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
      bug: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="6" width="8" height="14" rx="4"/><path d="m19 7-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/></svg>',
      frog: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="2"/><circle cx="16" cy="8" r="2"/><path d="M5 13c0-3 3-5 7-5s7 2 7 5c0 4-3 6-7 6s-7-2-7-6Z"/><path d="M4 17c1 1 2.5 2 4 2M20 17c-1 1-2.5 2-4 2"/></svg>',
      snake: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17c2-4 5-4 7 0s5 4 7 0c1.5-3 .5-7-2-8-2-.8-4 0-4 2"/><circle cx="14" cy="9" r="1"/></svg>'
    };
    return icons[kind] || icons.leaf;
  }

  function student() {
    const done = completed();
    const pct = percent(done, 16);
    const radius = 25;
    const circ = 2 * Math.PI * radius;
    const offset = circ * (1 - done / 16);
    const labels = ['In progress', 'Completed', 'Not started', 'Due in 3 days'];
    const types = ['info', 'success', '', 'warning'];
    if (science() === 5) {
      labels[0] = 'Completed';
      types[0] = 'success';
    }
    const next = passed() ? 4 : 3;
    const courseSubtitles = [
      'Ms. Lara Villanueva · Unit 2: Ecosystems',
      'Mr. Rafael Soriano · Unit 2: Quadratics',
      'Bb. Clarissa Bautista · Yunit 2: Panitikan',
      'Ms. Camille Tan · Unit 2: Literary Analysis'
    ];

    const rows = sections[0].courses
      .map(
        (name, i) => `<div class="course-row">
      <div class="course-name">
        <span class="subject-code" aria-hidden="true">${['Sc', 'Ma', 'Fi', 'En'][i]}</span>
        <div>
          <strong>${name}</strong>
          <small>${courseSubtitles[i]}</small>
        </div>
      </div>
      <div>
        <div class="progress-text"><span>${counts()[i]} of ${limits[i]} lessons</span><strong>${percent(counts()[i], limits[i])}%</strong></div>
        ${bar(counts()[i], limits[i], name + ' lessons')}
      </div>
      ${pill(labels[i], types[i])}
      ${
        i === 0
          ? `<a class="lms-btn lms-btn--sm" href="#course" data-resume>Open course →</a>`
          : `<button type="button" class="lms-btn alt lms-btn--sm" data-preview-course="${i}" aria-haspopup="dialog">Preview unit</button>`
      }
    </div>`
      )
      .join('');

    return `
      <section class="lms-hero">
        <div class="lms-hero__copy">
          <p class="lms-eyebrow">Student Workspace · Junior High</p>
          <h1>Magandang araw, <em>Ana</em></h1>
          <p class="lms-hero__meta">Grade 9 Narra · SY 2026–2027 · Advisor: Ms. Lara Villanueva</p>
          <div class="lms-snapshot-strip">
            <div class="lms-snap-chip"><span>Quiz Avg</span><strong>${quizAverage()}%</strong></div>
            <div class="lms-snap-chip"><span>Attendance</span><strong>96%</strong></div>
            <div class="lms-snap-chip"><span>Focus</span><strong>Science 9 · Unit 2</strong></div>
          </div>
          <div class="actions">
            <a class="lms-btn lms-btn--light" href="#course" data-resume>${progress.submitted ? 'Review Science 9' : 'Continue Science 9 →'}</a>
            <a class="lms-btn alt" style="background:rgba(255,255,255,0.1); color:#fff; border-color:rgba(255,255,255,0.28);" href="#admin">See live in Admin view</a>
          </div>
        </div>
        <div class="lms-campus-art">${campusSvg()}</div>
      </section>

      <div class="summary">
        <section class="lms-panel resume">
          <div class="resume-content">
            <p class="lms-eyebrow">${progress.submitted ? 'Unit Complete' : 'Continue Where You Left Off'}</p>
            <h2>${lessons[next].title}</h2>
            <p class="sub">Science 9 · Unit 2 · Lesson ${next + 1} of 5</p>
            <div class="resume-tags">
              <span class="resume-tag">~8 min read</span>
              <span class="resume-tag">Interactive Energy Lab</span>
              <span class="resume-tag">3-Item Check</span>
            </div>
            <div class="actions">
              <a class="lms-btn" href="#course" data-resume>${progress.submitted ? 'Review Science 9' : 'Continue lesson →'}</a>
            </div>
          </div>
          <div class="specimen" aria-hidden="true">${botanicalSvg()}</div>
        </section>

        <section class="lms-panel progress-card">
          <p class="lms-eyebrow">Overall Term Progress</p>
          <div class="spread">
            <p class="big">${done} <span class="unit">of 16 lessons</span></p>
            <div class="svg-gauge" aria-label="${pct}% overall completion">
              <svg viewBox="0 0 64 64">
                <circle class="svg-gauge__track" cx="32" cy="32" r="${radius}"></circle>
                <circle class="svg-gauge__fill ${done === 16 ? 'is-complete' : ''}" cx="32" cy="32" r="${radius}" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
              </svg>
              <span class="svg-gauge__label">${pct}%</span>
            </div>
          </div>
          ${bar(done, 16, 'Overall lesson completion')}
          <div class="progress-next-row">
            <span>${passed() ? 'Live synced with Admin & Teacher views' : 'Complete Science 9 quiz to sync live'}</span>
            <strong>${passed() ? pill('Synced', 'success') : 'English 9 · 3d'}</strong>
          </div>
        </section>
      </div>

      <section class="syllabus lms-panel">
        <button class="syllabus-toggle" aria-controls="student-syllabus" aria-expanded="${syllabusOpen}">
          <span>
            <strong>Science 9 syllabus · Unit 2: Energy in ecosystems</strong>
            <small>${science()} of 5 lessons completed · Click any lesson to jump straight in</small>
          </span>
          <span class="chevron" aria-hidden="true">⌄</span>
        </button>
        <div class="syllabus-grid" id="student-syllabus" ${syllabusOpen ? '' : 'inert'}>
          <div>
            <ol>
              ${lessons
                .map(
                  (item, i) => `<li>
                <a href="#course" data-jump="${i}">${item.title}</a>
                <span>${i < science() ? pill('Completed', 'success') : i === next ? pill('Current', 'info') : pill('Upcoming')}</span>
              </li>`
                )
                .join('')}
            </ol>
          </div>
        </div>
      </section>

      <section class="lms-section">
        <div class="section-title spread">
          <div>
            <h2 style="margin:0; font-family:var(--font-display); font-size:22px; font-weight:800;">Your subjects</h2>
            <p class="fine" style="margin:2px 0 0;">Open Science 9 interactively or inspect unit outlines across your full load.</p>
          </div>
          <span class="pill info">Grade 9 Narra</span>
        </div>
        <div class="ledger">${rows}</div>
      </section>`;
  }

  function outline() {
    return `<aside class="lms-panel outline">
      <p class="lms-eyebrow">Unit 2 · Science 9</p>
      <h2>Lessons</h2>
      <ol>
        ${lessons
          .map((l, i) => {
            const done = i < science();
            const current = i === lesson;
            return `<li>
              <button data-lesson="${i}" ${current ? 'aria-current="step"' : ''}>
                <span aria-hidden="true" class="marker ${done ? 'done' : current ? 'now' : ''}">${done ? '✓' : i + 1}</span>
                <span><span class="sr">Lesson ${i + 1}${done ? ', completed' : ''}. </span>${l.title}</span>
              </button>
            </li>`;
          })
          .join('')}
      </ol>
    </aside>`;
  }

  function quiz() {
    if ((reviewing || passed()) && progress.answers) {
      const result = score(progress.answers);
      return `<section class="stack quiz-result">
        <div class="result-summary ${passed() ? 'success' : 'warning'}">
          <p class="lms-eyebrow" style="color:inherit;">Knowledge Check · Result</p>
          <h3>${passed() ? 'Passed' : 'Try again'} · ${result} of 3 correct</h3>
          <p>${
            passed()
              ? `Energy transfer is complete. Ana has finished ${completed()} of 16 lessons and her Teacher/Admin records are updated.`
              : 'Two correct answers complete this lesson. Review your answers below.'
          }</p>
          ${passed() ? '<a class="result-link" href="#admin">Inspect Ana’s live update in Admin view →</a>' : ''}
        </div>
        ${questions
          .map((q, i) => {
            const answer = progress.answers[i];
            const correct = answer === q.correct;
            return `<div class="feedback ${correct ? 'success' : 'error'}">
              <strong>${i + 1}. ${correct ? 'Correct' : 'Incorrect'} · ${q.q}</strong>
              <p>Your answer: ${q.choices[answer]}.${correct ? '' : ` Correct answer: ${q.choices[q.correct]}.`}</p>
              <p>${q.why}</p>
            </div>`;
          })
          .join('')}
        <div class="actions">
          ${
            passed()
              ? '<button class="lms-btn" data-lesson="4">Next lesson: Unit Report →</button><a class="lms-btn alt" href="#student">Back to My Learning</a>'
              : '<button class="lms-btn" data-retry>Try again</button>'
          }
        </div>
      </section>`;
    }

    return `<form id="quiz">
      <p class="lms-eyebrow">Knowledge Check</p>
      <h3 style="margin:6px 0 6px; font-family:var(--font-display); font-size:21px; font-weight:800;">Energy transfer quiz</h3>
      <div class="quiz-meter">
        <span class="quiz-track" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="quiz-count" role="status"></span>
      </div>
      <p class="sub">Answer all three questions. Two correct answers complete this lesson and update the teacher roster.</p>
      ${questions
        .map(
          (q, i) => `<fieldset>
        <legend>${i + 1}. ${q.q}</legend>
        ${q.choices
          .map(
            (c, j) => `<label class="option">
          <input type="radio" name="q${i}" value="${j}" ${draftAnswers[i] === j ? 'checked' : ''} required>
          <span>${c}</span>
        </label>`
          )
          .join('')}
      </fieldset>`
        )
        .join('')}
      <button class="lms-btn" type="submit">Submit answers</button>
    </form>`;
  }

  function foodChain(showEnergy) {
    if (!showEnergy) {
      return `<figure class="food-chain">
        <figcaption>Garden food chain · Direction of energy flow</figcaption>
        <ol>${chainLevels.map(([name, role]) => `<li><strong>${name}</strong><small>${role}</small></li>`).join('')}</ol>
      </figure>`;
    }
    return `<figure class="energy-lab">
      <div class="energy-lab__head">
        <figcaption>Interactive Trophic Energy Pyramid (10% Rule)</figcaption>
        <span class="energy-lab__badge">Click any level to inspect energy retention</span>
      </div>
      <div class="energy-levels" role="group" aria-label="Feeding levels">
        ${chainLevels
          .map(
            ([name, role, kj, widthPct, pctLabel, , icon], i) => `<button type="button" data-energy="${i}" aria-pressed="${energyLevel === i}">
          <span class="energy-icon" aria-hidden="true">${trophicIcon(icon)}</span>
          <span class="energy-name"><strong>${name}</strong><small>${role}</small></span>
          <span class="energy-bar-track" aria-hidden="true"><span class="energy-bar-fill" style="display:block; width:${widthPct}%;"></span></span>
          <span class="energy-readout"><strong>${kj} kJ</strong><span>${pctLabel}</span></span>
        </button>`
          )
          .join('')}
      </div>
      <p class="energy-note" role="status">${chainLevels[energyLevel][5]}</p>
    </figure>`;
  }

  function refreshQuizMeter() {
    const form = main.querySelector('#quiz');
    if (!form) return;
    form.querySelectorAll('.quiz-track i').forEach((segment, i) => segment.classList.toggle('filled', draftAnswers[i] !== null));
    form.querySelector('.quiz-count').textContent = `${draftAnswers.filter((v) => v !== null).length} of 3 answered`;
  }

  function player() {
    const item = lessons[lesson];
    let action = '';
    if (lesson === 3) {
      action = quiz();
    } else if (lesson === 4) {
      if (progress.submitted) {
        action = `<div class="lms-receipt-card">
          <div class="spread"><strong>✓ Ecosystem Report Submitted</strong>${pill('Recorded · Science 9 Complete', 'success')}</div>
          <p style="margin:0; font-size:13.5px; color:var(--lms-ink);">"${escapeHtml(progress.reportNote)}"</p>
          <div class="actions" style="margin-top:4px;">
            <a class="lms-btn lms-btn--sm" href="#admin">Inspect in Admin View →</a>
            <a class="lms-btn alt lms-btn--sm" href="#student">Return to My Learning</a>
          </div>
        </div>`;
      } else if (passed()) {
        action = `<div class="lms-report-box">
          <label for="reportReflection" style="font-family:var(--font-display); font-weight:700; font-size:14px;">Ana’s ecosystem reflection summary</label>
          <textarea id="reportReflection" class="lms-report-textarea" maxlength="600">${escapeHtml(progress.reportNote)}</textarea>
          <div class="actions">
            <button type="button" class="lms-btn" data-submit-task>Submit Ecosystem Report →</button>
          </div>
        </div>`;
      } else {
        action = `<p class="sub">Pass the Energy transfer quiz (Lesson 4) to unlock and submit this unit report.</p>
          <div class="actions" style="margin-top:10px;"><button type="button" class="lms-btn" data-lesson="3">Go to Lesson 4 Quiz →</button></div>`;
      }
    } else {
      action = `<button type="button" class="lms-btn" data-lesson="${lesson + 1}">Next lesson →</button>`;
    }

    return (
      heading('Science 9 · Grade 9 Narra', 'Unit 2: Energy in ecosystems', `<p class="sub">Ms. Lara Villanueva · ${science()} of 5 lessons complete</p>`) +
      `<div class="player">
        ${outline()}
        <article class="lms-panel stack" id="lesson-content">
          <p class="lms-eyebrow">Lesson ${lesson + 1} of 5</p>
          <h2>${item.title}</h2>
          <p class="copy">${item.text}</p>
          ${lesson === 2 || lesson === 3 ? foodChain(lesson === 3) : ''}
          <p class="copy">${item.activity}</p>
          <hr class="rule">
          ${action}
        </article>
      </div>`
    );
  }

  const allLearners = () => sections.flatMap((_, index) => classLearners(index));
  const sampleScores = [null, 3, null, 1, 2, null];

  function classLearners(sectionIndex) {
    return sections[sectionIndex].students.map(([name, baseline, average, days], index) => {
      const ana = sectionIndex === 0 && index === 0;
      const byCourse = ana ? counts() : baseline;
      const done = total(byCourse);
      const reasons = [];
      if (days >= 5) reasons.push(`${days} days inactive`);
      if (done / 16 < 0.3) reasons.push('Below 30% complete');
      let attempt = null;
      if (sectionIndex === 0) attempt = ana ? (progress.answers ? score(progress.answers) : null) : sampleScores[index];
      return {
        id: `${sectionIndex}-${index}`,
        sectionIndex,
        name,
        byCourse,
        done,
        days,
        average: ana ? quizAverage() : average,
        attempt,
        reasons,
        follow: reasons.length > 0
      };
    });
  }

  function assessmentLabel(s) {
    if (s.sectionIndex !== 0) return 'Outside this course';
    if (s.attempt === null) return 'Not attempted';
    return `${s.attempt >= 2 ? 'Passed' : 'Review'} · ${s.attempt}/3`;
  }

  function kpiCard([value, label, detail, pct, icon]) {
    return `<div class="metric">
      <div class="metric__head"><span>${label}</span><span class="metric__icon" aria-hidden="true">${icon}</span></div>
      <strong class="kpi-value">${value}</strong>
      <small>${detail}</small>
      <div class="metric__bar" aria-hidden="true"><i style="width:${pct}%;"></i></div>
    </div>`;
  }

  function admin() {
    const all = allLearners();
    const group = all.filter((s) => adminFilters.section === 'all' || s.sectionIndex === Number(adminFilters.section));
    const visible = group.filter(
      (s) =>
        adminFilters.attention === 'all' ||
        (adminFilters.attention === 'follow' ? s.follow : s.attempt !== null && s.attempt < 2)
    );
    const attempted = group.filter((s) => s.attempt !== null);
    const checked = attempted.filter((s) => s.attempt >= 2).length;
    const done = total(group.map((s) => s.done));
    const scope = adminFilters.section === 'all' ? 'Both sections' : sections[Number(adminFilters.section)].name;
    const activeCount = group.filter((s) => s.days < 5).length;
    const followCount = group.filter((s) => s.follow).length;
    const compPct = percent(done, group.length * 16);

    function select(name, options) {
      return (
        `<select id="ops-${name}" data-ops="${name}">` +
        options.map(([v, s]) => `<option value="${v}" ${adminFilters[name] === v ? 'selected' : ''}>${s}</option>`).join('') +
        '</select>'
      );
    }

    const icons = {
      users: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
      alert: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
      award: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>'
    };

    const syncBanner = passed()
      ? `<div class="live-sync-banner">
          <span><strong>Live Sync Active:</strong> Ana Reyes’s Science 9 quiz (${score(progress.answers)}/3) and ${science()} of 5 lessons updated from Student view.</span>
          <button type="button" class="lms-btn lms-btn--sm" data-inspect="0-0">Inspect Ana’s Record →</button>
        </div>`
      : '';

    return (
      heading('Admin View · ' + scope, 'Pilot overview', '<p class="sub">Monitor lesson completion, Science 9 quiz results, and learners who need a teacher check-in.</p>') +
      syncBanner +
      `<div class="ops-scope"><label for="ops-section">Reporting scope</label>${select('section', [['all', 'Both sections'], ...sections.map((s, i) => [String(i), s.name])])}</div>
      <div class="metrics">
        ${[
          [activeCount, 'Active learners', 'Active in the past 5 days', percent(activeCount, group.length), icons.users],
          [`${compPct}%`, 'Assigned lessons complete', `${done} of ${group.length * 16} student lessons`, compPct, icons.check],
          [followCount, 'Need follow-up', 'Inactive 5+ days or below 30%', percent(followCount, group.length), icons.alert],
          [
            attempted.length ? `${checked} / ${attempted.length}` : '—',
            'Energy transfer passes',
            attempted.length ? `${attempted.length - checked} to review` : 'No attempts in this scope',
            attempted.length ? percent(checked, attempted.length) : 0,
            icons.award
          ]
        ]
          .map(kpiCard)
          .join('')}
      </div>
      <section class="lms-section">
        <div class="section-title spread">
          <div>
            <h2 style="margin:0; font-family:var(--font-display); font-size:21px; font-weight:800;">Learner status</h2>
            <p class="sub">Click any learner row to inspect subject progress and log a check-in note.</p>
          </div>
          <label class="ops-scope">Show ${select('attention', [['all', 'All learners'], ['follow', 'Needs follow-up'], ['review', 'Assessment review']])}</label>
        </div>
        <p class="fine roster-count" role="status">${visible.length} of ${group.length} learners</p>
        <div class="scroll-table" tabindex="0" role="region" aria-label="Pilot learner status">
          <table class="lms-table roster">
            <thead>
              <tr>${['Learner', 'Section', 'Lessons', 'Energy transfer', 'Status', 'Action'].map((t) => `<th scope="col">${t}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${visible
                .map(
                  (s) => `<tr data-inspect-row="${s.id}">
                <td>
                  <div class="learner-cell">
                    <span class="learner-avatar" aria-hidden="true">${initials(s.name)}</span>
                    <button type="button" class="inspect" data-inspect="${s.id}" aria-haspopup="dialog">${s.name}</button>
                  </div>
                </td>
                <td>${sections[s.sectionIndex].name}</td>
                <td>${s.done} of 16 · ${percent(s.done, 16)}%${bar(s.done, 16, s.name + ' progress')}</td>
                <td>${assessmentLabel(s)}</td>
                <td>${s.follow ? pill('Needs follow-up', 'warning') : s.done === 16 ? pill('Completed', 'success') : pill('On track', 'info')}</td>
                <td><button type="button" class="lms-btn alt lms-btn--sm" data-inspect="${s.id}">Inspect</button></td>
              </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
        ${visible.length ? '' : '<p class="lms-panel" style="margin-top:12px;">No learners match this filter in the selected section.</p>'}
      </section>`
    );
  }

  function paintDetail(id) {
    const s = allLearners().find((row) => row.id === id);
    if (!s) return;
    const section = sections[s.sectionIndex];
    const savedNote = progress.notes[id];
    drawer.querySelector('.drawer-body').innerHTML = `
      <div class="drawer-header-card">
        <div class="drawer-avatar" aria-hidden="true">${initials(s.name)}</div>
        <div>
          <p class="lms-eyebrow">${section.name} · Learner Record</p>
          <h2 id="detail-heading">${s.name}</h2>
          <p class="sub">${section.teacher}</p>
        </div>
      </div>
      <div class="detail-stats">
        <div><strong>${s.done}/16</strong><span>Lessons complete</span></div>
        <div><strong>${s.average}%</strong><span>Quiz average</span></div>
      </div>
      <h3>Subject progress</h3>
      <div class="stack">
        ${section.courses
          .map(
            (course, i) => `<div>
          <div class="progress-text"><strong>${course}</strong><span>${s.byCourse[i]} of ${limits[i]}</span></div>
          ${bar(s.byCourse[i], limits[i], course)}
        </div>`
          )
          .join('')}
      </div>
      <h3>Energy transfer quiz</h3>
      <p class="sub">${assessmentLabel(s)}</p>
      <h3>Follow-up status</h3>
      <p class="sub">${s.reasons.join(' · ') || 'On track'} · Last active ${s.days === 0 ? 'today' : s.days === 1 ? 'yesterday' : `${s.days} days ago`}.</p>
      <form class="checkin-box" id="checkinNoteForm" data-learner-id="${s.id}">
        <strong style="font-family:var(--font-display); font-size:14px;">Log Teacher Check-In Note</strong>
        <input type="text" id="checkinNoteInput" placeholder="e.g., Messaged parent via SMS about missing Science 9 check" value="${escapeHtml(savedNote || '')}" maxlength="200" required>
        <button type="submit" class="lms-btn lms-btn--sm">Save Check-In Note</button>
        ${savedNote ? `<div class="checkin-saved">Saved note: "${escapeHtml(savedNote)}"</div>` : ''}
      </form>`;
  }

  function paintCoursePreview(idx) {
    const c = coursePreviews[idx];
    if (!c) return;
    drawer.querySelector('.drawer-body').innerHTML = `
      <div class="drawer-header-card">
        <div class="drawer-avatar" aria-hidden="true">${c.code}</div>
        <div>
          <p class="lms-eyebrow">Grade 9 Narra · Course Outline</p>
          <h2 id="detail-heading">${c.name}</h2>
          <p class="sub">${c.teacher}</p>
        </div>
      </div>
      <div class="detail-stats">
        <div><strong>${counts()[idx]}/${limits[idx]}</strong><span>Lessons finished</span></div>
        <div><strong>${c.avg}</strong><span>Current standing</span></div>
      </div>
      <h3>${c.unit}</h3>
      <p class="sub">${c.note}</p>
      <h3>Unit lessons</h3>
      <div class="stack">
        ${c.lessons
          .map(
            ([title, done]) => `<div class="spread" style="padding:10px 12px; border:1px solid var(--lms-line); border-radius:10px; background:var(--lms-bg);">
          <span style="font-size:13.5px; font-weight:600;">${title}</span>
          ${done ? pill('Completed', 'success') : pill('Scheduled')}
        </div>`
          )
          .join('')}
      </div>
      <div class="actions" style="margin-top:20px;">
        <a class="lms-btn lms-btn--sm" href="#course" data-open-science>Try Interactive Science 9 Unit →</a>
      </div>`;
  }

  function openDetail(id) {
    inspectedCourse = null;
    inspectedId = id;
    paintDetail(id);
    drawer.showModal();
    drawer.querySelector('[data-close]').focus();
  }

  function openCoursePreview(idx) {
    inspectedId = null;
    inspectedCourse = idx;
    paintCoursePreview(idx);
    drawer.showModal();
    drawer.querySelector('[data-close]').focus();
  }

  function closeDetail(immediate = false) {
    if (!drawer.open) return;
    if (immediate || reduceMotion.matches) {
      drawer.close();
      return;
    }
    drawer.classList.add('leaving');
  }

  drawer.addEventListener('animationend', (e) => {
    if (e.target === drawer && drawer.classList.contains('leaving')) drawer.close();
  });
  reduceMotion.addEventListener('change', () => {
    if (drawer.open && drawer.classList.contains('leaving')) drawer.close();
  });
  drawer.addEventListener('close', () => {
    drawer.classList.remove('leaving');
    if (inspectedId) {
      main.querySelector(`[data-inspect="${inspectedId}"]`)?.focus({ preventScroll: true });
    } else if (inspectedCourse !== null) {
      main.querySelector(`[data-preview-course="${inspectedCourse}"]`)?.focus({ preventScroll: true });
    }
    inspectedId = null;
    inspectedCourse = null;
  });
  drawer.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeDetail();
  });
  drawer.querySelector('[data-close]').addEventListener('click', () => closeDetail());
  drawer.addEventListener('click', (e) => {
    if (e.target.hasAttribute('data-open-science')) {
      closeDetail(true);
      lesson = passed() ? 4 : 3;
      return;
    }
    if (e.target === drawer) {
      const r = drawer.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDetail();
    }
  });
  drawer.addEventListener('submit', (e) => {
    if (e.target.id !== 'checkinNoteForm') return;
    e.preventDefault();
    const id = e.target.dataset.learnerId;
    const val = document.getElementById('checkinNoteInput').value.trim();
    if (!id || !val) return;
    progress.notes[id] = val;
    save();
    paintDetail(id);
  });

  function teacher() {
    const section = sections[activeClass];
    const students = classLearners(activeClass);
    const done = total(students.map((s) => s.done));
    const roster = followOnly ? students.filter((s) => s.follow) : students;
    const avgPct = percent(done, students.length * 16);
    const completedAll = students.filter((s) => s.done === 16).length;
    const needFollow = students.filter((s) => s.follow).length;

    return `<div class="page-title spread">
      ${heading(`${section.level} · ${section.teacher}`, 'Teacher dashboard', `<p class="sub">Class progress and follow-up for ${section.name}</p>`)}
      <div class="switch" role="group" aria-label="Choose a class">
        ${sections.map((s, i) => `<button type="button" data-class="${i}" aria-pressed="${i === activeClass}">${s.name}</button>`).join('')}
      </div>
    </div>
    <div class="metrics">
      ${[
        [students.length, 'Students enrolled', section.name, 100, '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>'],
        [`${avgPct}%`, 'Average progress', `${done} of ${students.length * 16} lessons`, avgPct, '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>'],
        [completedAll, 'Finished every lesson', 'All 4 courses complete', percent(completedAll, students.length), '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'],
        [needFollow, 'Need follow-up', 'Inactive 5+ days or <30%', percent(needFollow, students.length), '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>']
      ]
        .map(kpiCard)
        .join('')}
    </div>
    <section class="lms-panel lms-section stack">
      <h2 style="margin:0; font-family:var(--font-display); font-size:20px; font-weight:800;">Lessons completed per course</h2>
      <p class="sub">Completed student lessons out of all assigned in ${section.name}.</p>
      <div class="bars">
        ${section.courses
          .map((c, i) => {
            const n = total(students.map((s) => s.byCourse[i]));
            const max = limits[i] * students.length;
            return `<div>
              <div class="progress-text"><span class="chartname">${c}</span><span>${n} / ${max} (${percent(n, max)}%)</span></div>
              ${bar(n, max, c + ' class completions')}
            </div>`;
          })
          .join('')}
      </div>
    </section>
    <section class="lms-section">
      <div class="section-title spread">
        <div>
          <h2 style="margin:0; font-family:var(--font-display); font-size:21px; font-weight:800;">Class roster</h2>
          <p class="sub">Follow up after 5+ days of inactivity or below 30% completion. Click any row to inspect.</p>
        </div>
        <button type="button" class="lms-btn alt follow-toggle" data-follow aria-pressed="${followOnly}">Follow-up only</button>
      </div>
      <p class="roster-count fine" role="status">${followOnly ? `${roster.length} students need follow-up` : `Showing all ${roster.length} students`}</p>
      <div class="scroll-table" role="region" aria-label="Student progress table" tabindex="0">
        <table class="lms-table roster">
          <thead>
            <tr>${['Name', 'Section', 'Progress', 'Quiz average', 'Last active', 'Status'].map((v) => `<th scope="col">${v}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${roster
              .map(
                (s) => `<tr data-inspect-row="${s.id}">
              <td>
                <div class="learner-cell">
                  <span class="learner-avatar" aria-hidden="true">${initials(s.name)}</span>
                  <button type="button" class="inspect" data-inspect="${s.id}" aria-haspopup="dialog">${s.name}</button>
                </div>
              </td>
              <td>${section.name}</td>
              <td><div class="progress-text"><span>${s.done} of 16</span><strong>${percent(s.done, 16)}%</strong></div>${bar(s.done, 16, s.name + ' progress')}</td>
              <td><strong>${s.average}%</strong></td>
              <td>${s.days === 0 ? 'Today' : s.days === 1 ? 'Yesterday' : `${s.days} days ago`}</td>
              <td>${s.follow ? pill('Needs follow-up', 'warning') : s.done === 16 ? pill('Completed', 'success') : pill('On track', 'info')}${s.follow ? `<small class="follow-reason">${s.reasons.join(' · ')}</small>` : ''}</td>
            </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>`;
  }

  function plan() {
    const phases = [
      ['Week 1', 'Set up', 'Collect syllabi, import class lists, apply school branding, train teachers and record the baseline.'],
      ['Weeks 2–3', 'Junior high live', 'Grade 9 Narra uses its four subjects. The teacher checks missing lessons and follows up.'],
      ['Weeks 4–5', 'College live', 'BSIT 1-A starts its four courses. Both teachers review progress with their coordinators.'],
      ['Week 6', 'Review & decide', 'Compare results with the baseline and decide whether to roll out to more sections.']
    ];
    const measures = [
      ['Lesson completion', 'At least 80% of students finish every assigned lesson.', '≥ 80%'],
      ['Quiz performance', 'The average quiz score meets or exceeds the school’s passing grade.', '≥ Passing'],
      ['Teacher time', 'Weekly time spent collecting and recording work is below the Week 1 baseline.', 'Time Saved'],
      ['Teacher rating', 'Average teacher satisfaction rating across the pilot period.', '≥ 4.0 / 5']
    ];
    const facts = [
      ['6', 'Weeks'],
      ['2', 'Classes'],
      ['12', 'Students'],
      ['2', 'Teachers'],
      ['8', 'Courses'],
      ['32', 'Lessons']
    ];

    return (
      heading('Hiraya Academy and College · Metro Manila', 'Six-week LMS pilot') +
      `<section class="lms-panel stack">
        <h2 style="margin:0; font-family:var(--font-display); font-size:22px; font-weight:800;">One place for lessons, work and results</h2>
        <p class="copy">Teachers often collect work through chat groups, paper, and separate spreadsheets while students ask where to find lessons and scores. This pilot brings lessons, quizzes, and live progress for two sections into one branded portal so teachers can spot who needs help while the term is still running.</p>
      </section>
      <div class="metrics plan-facts lms-section">
        ${facts
          .map(
            ([n, label]) => `<div class="metric">
          <strong class="kpi-value">${n}</strong>
          <small style="font-weight:700; color:var(--lms-body);">${label}</small>
        </div>`
          )
          .join('')}
      </div>
      <section class="lms-section">
        <h2 class="section-title" style="font-family:var(--font-display); font-size:21px; font-weight:800;">Pilot timeline</h2>
        <div class="lms-panel timeline">
          ${phases.map(([w, t, d]) => `<div class="phase"><p class="lms-eyebrow">${w}</p><h3>${t}</h3><p>${d}</p></div>`).join('')}
        </div>
      </section>
      <section class="lms-section">
        <h2 class="section-title" style="font-family:var(--font-display); font-size:21px; font-weight:800;">Proposed success measures</h2>
        <div class="scroll-table">
          <table class="lms-table">
            <thead><tr><th scope="col">Measure</th><th scope="col">Week 6 Target</th><th scope="col">Benchmark</th></tr></thead>
            <tbody>
              ${measures.map(([a, b, tag]) => `<tr><td><strong>${a}</strong></td><td>${b}</td><td>${pill(tag, 'info')}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>
      <div class="two lms-section">
        <section class="lms-panel">
          <h2 style="margin:0; font-family:var(--font-display); font-size:19px; font-weight:800;">What ACES delivers</h2>
          <ul class="plain">
            <li>A branded LMS with your school’s name, crest, and colors.</li>
            <li>Two course sets built from the school’s existing syllabi.</li>
            <li>Student workspace, interactive course player, and Teacher/Admin dashboards.</li>
            <li>Hands-on teacher onboarding and training session.</li>
            <li>Week 6 impact report and campus-wide rollout plan.</li>
          </ul>
        </section>
        <section class="lms-panel">
          <h2 style="margin:0; font-family:var(--font-display); font-size:19px; font-weight:800;">What the school provides</h2>
          <ul class="plain">
            <li>Course syllabi and existing lesson handouts.</li>
            <li>Student rosters for the two pilot sections.</li>
            <li>One coordinator for junior high and one for college.</li>
            <li>~30 minutes per week from each participating teacher.</li>
            <li>Parent consent for students under 18 under the Data Privacy Act.</li>
          </ul>
        </section>
      </div>
      <section class="lms-panel lms-section">
        <h2 style="margin:0; font-family:var(--font-display); font-size:19px; font-weight:800;">Optional school add-ons</h2>
        <div class="addons-grid">
          <div class="addon-tile"><strong>Weekly Parent Progress Digest</strong><span>Automated email/SMS summary of finished lessons &amp; quiz standings.</span></div>
          <div class="addon-tile"><strong>Admissions &amp; FAQ AI Assistant</strong><span>Answer tuition, enrollment, and calendar inquiries 24/7.</span></div>
          <div class="addon-tile"><strong>Consultation &amp; Campus Visit Booking</strong><span>Direct parent-teacher and admissions appointment scheduling.</span></div>
          <div class="addon-tile"><strong>Class Schedule &amp; Calendar Sync</strong><span>Unified section timetable links for students and faculty.</span></div>
        </div>
      </section>`
    );
  }

  const views = { student, course: player, admin, teacher, pilot: plan };

  function currentView() {
    const name = location.hash.slice(1);
    return Object.hasOwn(views, name) ? name : 'student';
  }

  function alignIndicator() {
    const tab = nav.querySelector('[aria-selected="true"]');
    const indicator = nav.querySelector('.route-indicator');
    if (!tab || !indicator) return;
    indicator.style.width = `${tab.offsetWidth}px`;
    indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
  }

  function render(effect = '') {
    const view = currentView();
    const isStudent = ['student', 'course'].includes(view);
    document.querySelectorAll('[data-role]').forEach((link) => {
      if (link.dataset.role === (isStudent ? 'student' : 'admin')) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    nav.querySelectorAll('[role="tab"]').forEach((tab) => {
      tab.hidden = ['#student', '#course'].includes(tab.hash) !== isStudent;
      const on = tab.hash === `#${view}`;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
    });
    main.setAttribute('aria-labelledby', `tab-${view}`);
    main.innerHTML = views[view]();
    main.dataset.effect = effect;
    alignIndicator();
    refreshQuizMeter();
  }

  function lessonFocus() {
    const title = main.querySelector('#lesson-content h2');
    if (!title) return;
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }

  function routeChange() {
    closeDetail(true);
    render('route');
    if (!nav.contains(document.activeElement)) main.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  nav.addEventListener('keydown', (e) => {
    const tabs = [...nav.querySelectorAll('a:not([hidden])')];
    const i = tabs.indexOf(e.target);
    if (i < 0) return;
    const dest = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
    if (dest === undefined) return;
    e.preventDefault();
    tabs[dest].focus();
    tabs[dest].click();
  });

  document.querySelector('.skip').addEventListener('click', (e) => {
    e.preventDefault();
    main.focus();
  });

  if (resetDemoBtn) {
    resetDemoBtn.addEventListener('click', () => {
      try {
        localStorage.removeItem(storageKey);
      } catch {
        /* ignore */
      }
      progress = { answers: null, submitted: false, reportNote: defaultReportNote, notes: {} };
      draftAnswers = [null, null, null];
      lesson = 3;
      reviewing = false;
      energyLevel = 0;
      render('route');
      document.querySelector('#announcement').textContent = 'Demo progress reset to starting state.';
    });
  }

  main.addEventListener('click', (e) => {
    const target = e.target.closest('button,a');
    if (target) {
      if (target.matches('.syllabus-toggle')) {
        syllabusOpen = !syllabusOpen;
        target.setAttribute('aria-expanded', String(syllabusOpen));
        document.querySelector('#student-syllabus').inert = !syllabusOpen;
        return;
      }
      if (target.hasAttribute('data-jump')) {
        lesson = Number(target.dataset.jump);
        return;
      }
      if (target.hasAttribute('data-preview-course')) {
        openCoursePreview(Number(target.dataset.previewCourse));
        return;
      }
      if (target.hasAttribute('data-inspect')) {
        openDetail(target.dataset.inspect);
        return;
      }
      if (target.hasAttribute('data-energy')) {
        energyLevel = Number(target.dataset.energy);
        const lab = target.closest('.energy-lab');
        lab.querySelectorAll('button').forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === energyLevel)));
        lab.querySelector('.energy-note').textContent = chainLevels[energyLevel][5];
        return;
      }
      if (target.hasAttribute('data-resume')) {
        lesson = passed() ? 4 : 3;
        return;
      }
      if (target.hasAttribute('data-follow')) {
        followOnly = !followOnly;
        render('filter');
        main.querySelector('[data-follow]')?.focus({ preventScroll: true });
        return;
      }
      if (target.hasAttribute('data-class')) {
        followOnly = false;
        activeClass = Number(target.dataset.class);
        render('class');
        main.querySelector('[data-class][aria-pressed="true"]')?.focus({ preventScroll: true });
        return;
      }
      if (target.hasAttribute('data-lesson')) {
        lesson = Number(target.dataset.lesson);
        render('lesson');
        lessonFocus();
        return;
      }
      if (target.hasAttribute('data-retry')) {
        reviewing = false;
        draftAnswers = [null, null, null];
        render('lesson');
        main.querySelector('input')?.focus();
        return;
      }
      if (target.hasAttribute('data-submit-task') && passed()) {
        const area = main.querySelector('#reportReflection');
        if (area && area.value.trim()) progress.reportNote = area.value.trim();
        progress.submitted = true;
        save();
        render('submitted');
        lessonFocus();
        document.querySelector('#announcement').textContent = 'Report submitted. Science 9 is complete.';
        return;
      }
    }

    const row = e.target.closest('tr[data-inspect-row]');
    if (row) {
      openDetail(row.dataset.inspectRow);
    }
  });

  main.addEventListener('change', (e) => {
    if (e.target.matches('[data-ops]')) {
      const field = e.target.dataset.ops;
      adminFilters[field] = e.target.value;
      render('filter');
      document.getElementById(`ops-${field}`)?.focus({ preventScroll: true });
      return;
    }
    if (!e.target.matches('#quiz input[type="radio"]')) return;
    const question = Number(e.target.name.slice(1));
    draftAnswers[question] = Number(e.target.value);
    refreshQuizMeter();
  });

  main.addEventListener('submit', (e) => {
    if (e.target.id !== 'quiz') return;
    e.preventDefault();
    if (passed()) return;
    const data = new FormData(e.target);
    const answers = questions.map((q, i) => data.get(`q${i}`));
    if (answers.some((a) => a === null)) return;
    progress.answers = answers.map(Number);
    reviewing = true;
    save();
    render('result');
    const result = main.querySelector('#lesson-content h3');
    if (result) {
      result.tabIndex = -1;
      result.focus();
    }
    document.querySelector('#announcement').textContent = passed()
      ? 'Lesson complete. Student and teacher progress updated.'
      : 'Review the answers, then try again.';
  });

  window.addEventListener('storage', (e) => {
    if (e.key !== storageKey && e.key !== null) return;
    progress = loadProgress();
    reviewing = Boolean(progress.answers);
    render();
    if (drawer.open && inspectedId) paintDetail(inspectedId);
  });

  window.addEventListener('hashchange', routeChange);
  window.addEventListener('resize', alignIndicator);
  if (document.fonts) document.fonts.ready.then(alignIndicator);
  if (!Object.hasOwn(views, location.hash.slice(1))) history.replaceState(null, '', '#student');
  render();

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
})();
