'use strict';

const courses = [
  {
    id: 'editorial', title: 'The editorial eye', topic: 'Editing', cover: 'Editorial<br>Eye', theme: '', edition: 'A field guide to editing',
    summary: 'Turn a rough manuscript into a clear, consistent chapter while preserving the author’s voice.',
    lessons: [
      ['Write an editorial brief', 'Before editing a chapter, identify its reader, its purpose and one change the reader should be able to make afterward. These choices give you a reason to keep, move or cut each passage.\n\nTry it. A gardening guide opens with three pages of botanical history before explaining how to plant basil. For a first-time grower, move the planting steps forward and keep the history as an optional sidebar.'],
      ['Build a style sheet', 'A style sheet records repeated editorial decisions. For each term, note the preferred form and an example. Track spelling, capitalization, numbers and names as you work.\n\nTry it. A manuscript uses “e-book” and “ebook.” Choose one form, record it in the style sheet and apply it consistently outside direct quotations.']
    ],
    quiz: [{q:'Which detail belongs in an editorial brief?', options:['The intended reader and learning goal','The final invoice number','The printer’s delivery window'], answer:0},
      {q:'Where should you record a recurring spelling decision?',options:['In the cover artwork','In the style sheet','In the sales forecast'],answer:1}]
  },
  {
    id: 'design', title: 'Designing the page', topic: 'Book design', cover: 'Page<br>Form', theme: 'clay', edition: 'Notes on book design',
    summary: 'Use typographic hierarchy and spacing to make a printed spread easier to navigate.',
    lessons: [
      ['Set a reading hierarchy', 'Start with body text at a comfortable reading size. Define distinct styles for chapter titles, section headings and captions. Repeat each style wherever that level occurs.\n\nTry it. If a caption looks like a new section heading, reduce its emphasis and bring it closer to the illustration it describes.'],
      ['Proof the printed spread', 'Print two facing pages at their intended size. Check the distance from the binding, line length and the relationship between illustrations and captions.\n\nTry it. If text disappears into the fold, increase the inner margin and print the spread again before approving it.']
    ],
    quiz: [{q:'What makes the section structure easier to follow?',options:['Changing typeface on every page','Applying consistent heading styles','Centering all text'],answer:1},
      {q:'How should you check the inner margin?',options:['Count the chapters','Review the cover alone','Print a facing spread at final size'],answer:2}]
  },
  {
    id: 'launch', title: 'Planning a book launch', topic: 'Publishing', cover: 'Book<br>Launch', theme: 'blue', edition: 'A publisher’s playbook',
    summary: 'Define a book’s audience, write its listing and plan a release around a measurable goal.',
    lessons: [
      ['Find the reader promise', 'Write a one-sentence promise that names the reader and what the book offers. Use the promise to shape the description, sample chapter and launch messaging.\n\nTry it. For a beginner cookbook, “Make a balanced meal with one pan in half an hour” gives a first-time cook something concrete to expect.'],
      ['Choose a launch measure', 'Choose one outcome for launch week and decide how to measure it. For a sample-chapter campaign, track how many visitors request the chapter. Record visits as well as requests so you can compare conversion rates.\n\nTry it. If 80 visitors reach the sample page and 20 request a chapter, the request rate is 25%.']
    ],
    quiz: [{q:'What should a reader promise identify?',options:['The office location','The number of staff','The audience and benefit'],answer:2},
      {q:'Which measure fits a sample-chapter campaign?',options:['Sample requests divided by page visits','Number of editing meetings','Length of the printer contract'],answer:0}]
  }
];

const key = 'aces-folio-pilot-v1';
const main = document.querySelector('main');
const storeNote = document.querySelector('#storage-note');
const empty = () => ({ custom: [], records: {} });
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (data && Array.isArray(data.custom) && data.records && typeof data.records === 'object') return data;
  } catch { /* A private browser can still run the pilot in memory. */ }
  return empty();
}
let state = load();
function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); }
  catch { storeNote.hidden = false; storeNote.textContent = 'Browser storage is unavailable. Changes will last for this visit.'; }
}
const all = () => [...courses, ...state.custom];
const published = () => all().filter(c => c.published !== false);
function esc(value) {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
}
function art(c, hero = false) {
  const cover = courses.includes(c) ? c.cover : 'Course<br>Notes';
  return `<div class="art ${c.theme || ''} ${hero ? 'hero-art' : ''}" aria-hidden="true"><div class="book"><small>Folio Academy</small><b>${cover}</b><i>${esc(c.edition || 'Instructor edition')}</i></div></div>`;
}
function link(hash, label, secondary = false) {
  return `<a class="btn${secondary ? ' secondary' : ''}" href="#${hash}">${esc(label)}</a>`;
}
function card(c) {
  const r = state.records[c.id];
  return `<article class="card">${art(c)}<div class="card-body"><span class="kicker">${esc(c.topic)}</span><h3>${esc(c.title)}</h3><p class="desc">${esc(c.summary)}</p><p class="meta">${r ? status(c,r) : units(c)}</p><a href="#course/${c.id}">${r ? 'Open my course' : 'View course'} →</a></div></article>`;
}
function units(c) { return `${c.lessons.length} ${c.lessons.length === 1 ? 'lesson' : 'lessons'} · Knowledge check`; }
function status(c,r) { return r.passed ? 'Completed' : `${r.done.length} of ${c.lessons.length} lessons complete`; }
function catalog() {
  const list = published();
  return `<section class="hero"><div class="hero-copy"><p class="kicker">Publishing school</p><h1>The publishing<br>classroom.</h1><p>Learn to edit a manuscript, design a book and bring it to readers. Work through each short course at your own pace.</p>${link('course/editorial','Explore the editorial course →')}</div>${art(courses[0],true)}</section>
    <div class="row section-head"><h2>Course catalog</h2><span>${list.length} courses</span></div><div class="grid">${list.map(card).join('')}</div>`;
}
function learning() {
  const mine = published().filter(c => state.records[c.id]);
  return `<p class="kicker">Learner workspace</p><h1 class="heading">My learning</h1>${mine.length ? `<div class="grid">${mine.map(card).join('')}</div>` : `<div class="panel"><h2>Your reading list starts here.</h2><p>Enroll in a course to save your place and track your results.</p>${link('catalog','Browse courses')}</div>`}`;
}
function coursePage(c, step) {
  const r = state.records[c.id];
  const head = `<a class="back" href="#catalog">← Course catalog</a><p class="kicker" style="margin-top:24px">${esc(c.topic)}</p><h1 class="heading">${esc(c.title)}</h1><p class="desc">${esc(c.summary)}</p>`;
  const next = r ? c.lessons.findIndex((_,i) => !r.done.includes(i)) : 0;
  const current = step !== undefined && /^\d+$/.test(step) ? Number(step) : -1;
  const quizLink = `course/${c.id}/quiz`;
  const outline = `<aside class="panel"><h2>Course outline</h2><ol class="list">${c.lessons.map(([title],i) => `<li>${r ? `<a href="#course/${c.id}/${i}" ${current===i?'aria-current="step"':''}>${esc(title)}</a>${r.done.includes(i)?' ✓':''}` : esc(title)}</li>`).join('')}<li>${r && next<0 ? `<a href="#${quizLink}">Knowledge check</a>` : 'Knowledge check'}</li></ol></aside>`;
  let body;
  if (!r) {
    body = `<h2>Start this course</h2><p>${units(c)}. Complete the lessons, then pass the knowledge check to finish.</p><button class="btn" data-act="enroll">Enroll and start →</button>`;
  } else if (step === 'quiz' && next < 0) {
    body = r.passed ? `<p class="kicker">Course completed</p><h2>You finished ${esc(c.title)}.</h2><p>Knowledge check score: ${r.score}%. Your result is saved in My learning.</p>${link('learning','View my learning')}` :
      `<p class="kicker">Final assessment</p><h2>Knowledge check</h2><p>Answer every question correctly to complete the course.</p>${r.score!==null ? `<p class="note" role="status">Last score: ${r.score}%. Review the lessons and try again.</p>` : ''}<form id="quiz">${c.quiz.map((q,i) => `<fieldset><legend>${i+1}. ${esc(q.q)}</legend>${q.options.map((v,j)=>`<label class="choice"><input required type="radio" name="q${i}" value="${j}">${esc(v)}</label>`).join('')}</fieldset>`).join('')}<button class="btn">Submit answers</button></form>`;
  } else if (current >= 0 && current < c.lessons.length) {
    const [title, copy] = c.lessons[current];
    body = `<p class="kicker">Lesson ${current+1} of ${c.lessons.length}</p><h2>${esc(title)}</h2><p class="reading">${esc(copy)}</p><button class="btn" data-act="finish" data-index="${current}">${r.done.includes(current) ? 'Continue' : 'Mark complete and continue'} →</button>`;
  } else {
    body = `<p class="kicker">My progress</p><h2>${status(c,r)}</h2><p>${units(c)}</p>${link(next<0 ? quizLink : `course/${c.id}/${next}`, r.passed?'View result':next<0?'Take knowledge check':'Continue reading →')}`;
  }
  return head + `<div class="columns"><section class="panel">${body}</section>${outline}</div>`;
}
function studio() {
  const rows = all().filter(c => state.records[c.id]);
  return `<p class="kicker">Instructor workspace</p><h1 class="heading">Instructor studio</h1><div class="columns"><section class="panel"><div class="row"><h2>Courses</h2>${link('new','Create course')}</div>${all().map(c => `<div class="studio-item row"><div><strong>${esc(c.title)}</strong><div class="meta">${c.published===false?'Draft':'Published'} · ${units(c)}</div></div>${c.published===false ? link('edit/'+c.id,'Edit draft',true) : link('course/'+c.id,'View course',true)}</div>`).join('')}</section><section class="panel"><h2>Learner activity</h2><p class="desc">Enrollments and results for the demo learner in this browser.</p>${rows.length ? `<div class="scroll"><table class="report"><thead><tr><th>Course</th><th>Progress</th><th>Quiz</th></tr></thead><tbody>${rows.map(c=>{const r=state.records[c.id];return `<tr><td>${esc(c.title)}</td><td>${status(c,r)}</td><td>${r.score===null?'—':r.score+'%'}</td></tr>`;}).join('')}</tbody></table></div>` : '<p class="note">Enroll in a course to see learner activity here.</p>'}</section></div>`;
}
function editor(c) {
  function field(name,label,value='',multiline=false) {
    return `<label class="field">${label}${multiline?`<textarea name="${name}" maxlength="5000" required>${esc(value)}</textarea>`:`<input name="${name}" maxlength="180" value="${esc(value)}" required>`}</label>`;
  }
  return `<a class="back" href="#studio">← Instructor studio</a><h1 class="heading">${c?'Edit draft':'Create a course'}</h1><form id="editor" class="panel"><h2>Course details</h2>${field('title','Course title',c?.title)}${field('summary','Catalog description',c?.summary)}<h3>Lesson</h3>${field('lesson','Lesson title',c?.lessons[0][0])}${field('copy','Lesson content',c?.lessons[0][1],true)}<h3>Knowledge check</h3>${field('question','Question',c?.quiz[0].q)}${field('answer','Correct answer',c?.quiz[0].options[1])}${field('other','Alternative answer',c?.quiz[0].options[0])}<div class="actions"><button class="btn secondary" value="draft">Save draft</button><button class="btn" value="publish">Publish course</button></div></form>`;
}
function route() { return location.hash.slice(1).split('/'); }
function render(focus=false) {
  const [page,id,step] = route();
  const c = all().find(item => item.id === id);
  const editing = page==='edit' && c?.published===false;
  let active = 'catalog';
  if (page==='studio' || page==='new' || editing) active='studio';
  if (page==='learning' || (page==='course' && state.records[id])) active='learning';
  document.querySelectorAll('nav a').forEach(a => {
    if(a.hash === '#'+active) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  });
  if (page==='studio') main.innerHTML=studio();
  else if (page==='new' || editing) main.innerHTML=editor(editing ? c : null);
  else if (page==='learning') main.innerHTML=learning();
  else if (page==='course' && c && c.published!==false) main.innerHTML=coursePage(c,step);
  else main.innerHTML=catalog();
  if(focus){main.focus({preventScroll:true});window.scrollTo(0,0);}
}
function go(hash) {
  if(location.hash==='#'+hash) render(true);
  else location.hash=hash;
}
main.addEventListener('click', e => {
  const button=e.target.closest('[data-act]');
  if(!button) return;
  const [,id]=route();
  const c=published().find(item=>item.id===id);
  if(!c) return;
  if(button.dataset.act==='enroll'){
    state.records[id] ??= {done:[],score:null,passed:false};
    save(); go('course/'+id+'/0');
  } else if(button.dataset.act==='finish'){
    const i=Number(button.dataset.index), r=state.records[id];
    if(!r.done.includes(i)) r.done.push(i);
    const next=c.lessons.findIndex((_,index)=>!r.done.includes(index));
    save(); go('course/'+id+'/'+(next<0?'quiz':next));
  }
});
main.addEventListener('submit', e => {
  e.preventDefault();
  const data=new FormData(e.target);
  const [,id]=route();
  if(e.target.id==='quiz'){
    const c=published().find(item=>item.id===id), r=state.records[id];
    const right=c.quiz.filter((q,i)=>data.get('q'+i)===String(q.answer)).length;
    r.score=Math.round(100*right/c.quiz.length); r.passed=right===c.quiz.length;
    save(); render(true); return;
  }
  if(e.target.id!=='editor') return;
  for(const field of e.target.querySelectorAll('input,textarea')){
    field.setCustomValidity(field.value.trim()?'':'Enter some text.');
    if(!field.reportValidity()) return;
  }
  const val=k=>data.get(k).trim();
  if(val('answer').toLowerCase()===val('other').toLowerCase()){
    const field=e.target.elements.other; field.setCustomValidity('Choose two different answers.'); field.reportValidity(); return;
  }
  const draft = route()[0] === 'edit' ? state.custom.find(c => c.id === id && c.published === false) : null;
  if (route()[0] === 'edit' && !draft) { go('studio'); return; }
  const course={id:draft?.id || 'custom-'+crypto.randomUUID(),title:val('title'),summary:val('summary'),topic:'Instructor course',theme:'blue',
    lessons:[[val('lesson'),val('copy')]],quiz:[{q:val('question'),options:[val('other'),val('answer')],answer:1}],published:e.submitter?.value==='publish'};
  const index=state.custom.findIndex(c=>c.id===course.id);
  if(index<0) state.custom.push(course); else state.custom[index]=course;
  save(); go('studio');
});
main.addEventListener('input',e=>{if(e.target.form?.id==='editor') for(const field of e.target.form.querySelectorAll('input,textarea')) field.setCustomValidity('');});
window.addEventListener('hashchange',()=>render(true));
window.addEventListener('storage',e=>{if(e.key===key || e.key===null){state=load();if(!document.querySelector('#editor')) render();}});
render();
