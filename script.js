'use strict';
/* ========== Helpers (all defined BEFORE data loads) ========== */
const KEY = 'bookWiseData_v1', AUTH = 'bookWiseAdmin';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const iso = d => d.toLocaleDateString('en-CA');
const todayISO = () => iso(new Date());
const shift = (s, n) => { const d = new Date(s + 'T00:00'); d.setDate(d.getDate() + n); return iso(d); };
const diffDays = (a, b) => Math.round((new Date(a + 'T00:00') - new Date(b + 'T00:00')) / 864e5);
const fmt = s => new Date(s + 'T00:00').toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'});
const CATS = ['Science & Tech', 'Mathematics', 'History & Biography', 'Literature & Fiction', 'General Knowledge & Exam Prep'];
const CAT_ICON = {'Science & Tech': '🔬', 'Mathematics': '📐', 'History & Biography': '🏛', 'Literature & Fiction': '📚', 'General Knowledge & Exam Prep': '🎓'};
const CAT_COLOR = {'Science & Tech': 'linear-gradient(135deg,#312E81,#4F46E5)', 'Mathematics': 'linear-gradient(135deg,#0F766E,#14B8A6)', 'History & Biography': 'linear-gradient(135deg,#9A3412,#EA580C)', 'Literature & Fiction': 'linear-gradient(135deg,#9D174D,#DB2777)', 'General Knowledge & Exam Prep': 'linear-gradient(135deg,#4D7C0F,#84CC16)'};
const QUIZ = [
  {q: 'What is your favorite subject or theme?', key: 'subject', opts: [['Science & Coding', 'Science & Tech'], ['Stories & Fiction', 'Literature & Fiction'], ['History & Leaders', 'History & Biography'], ['Math & Logic', 'Mathematics'], ['Exam & Study Skills', 'General Knowledge & Exam Prep']]},
  {q: 'What is your reading style?', key: 'style', opts: [['Concept & Fact-Focused', 'Concept'], ['Engaging Story / Narrative', 'Story'], ['Step-by-Step Practical Guide', 'Practical']]},
  {q: 'How long should the book be?', key: 'len', opts: [['Quick & Crisp (under 200 pages)', 'short'], ['Balanced Deep Dive (200–350 pages)', 'mid'], ['Comprehensive Reference (350+ pages)', 'long']]}
];

/* ========== Default data (dates are relative to today) ========== */
function defaults() {
  const t = todayISO();
  // [title, author, category, pages, rating, style, description, featured, dueOffset|null, borrower, studentId]
  const R = [
    ['A Brief History of Time', 'Stephen Hawking', 'Science & Tech', 256, 4.6, 'Concept', 'A clear journey from the Big Bang to black holes, explaining space and time without heavy maths.', true, null],
    ['The C Programming Language', 'Kernighan & Ritchie', 'Science & Tech', 272, 4.7, 'Practical', 'The classic hands-on guide to C with short exercises that build real programming skill.', false, 5, 'Ali Raza', 'FB-1021'],
    ['Eloquent JavaScript', 'Marijn Haverbeke', 'Science & Tech', 472, 4.5, 'Practical', 'Learn JavaScript step by step, from basic loops to building small browser projects.', false, null],
    ['How to Solve It', 'George Pólya', 'Mathematics', 288, 4.5, 'Practical', 'A famous four-step method for attacking any maths problem, with worked examples.', false, null],
    ['Matric Mathematics Problem Bank', 'Prof. Tariq Mehmood', 'Mathematics', 380, 4.2, 'Practical', 'Hundreds of graded Federal Board problems with solutions, from algebra to trigonometry.', false, 2, 'Sara Khan', 'FB-1034'],
    ['Wings of Fire', 'A.P.J. Abdul Kalam', 'History & Biography', 180, 4.7, 'Story', 'The inspiring life story of a scientist who rose from a small town to lead his nation.', true, null],
    ['Long Walk to Freedom', 'Nelson Mandela', 'History & Biography', 656, 4.6, 'Story', 'Mandela’s own account of struggle, imprisonment and the long road to a free nation.', false, -1, 'Hamza Tariq', 'FB-1008'],
    ['The Alchemist', 'Paulo Coelho', 'Literature & Fiction', 208, 4.4, 'Story', 'A shepherd boy follows his dream across the desert in this gentle tale about purpose.', false, null],
    ['Animal Farm', 'George Orwell', 'Literature & Fiction', 112, 4.5, 'Story', 'A short, sharp fable about power, where the farm animals take over and things go wrong.', false, null],
    ['Pride and Prejudice', 'Jane Austen', 'Literature & Fiction', 432, 4.6, 'Story', 'A witty classic of manners, family and misjudged first impressions.', false, 6, 'Ayesha Noor', 'FB-1050'],
    ['Atomic Habits', 'James Clear', 'General Knowledge & Exam Prep', 320, 4.6, 'Practical', 'Small daily habits that build better study routines, with a clear step-by-step system.', true, null],
    ['Federal Board Matric Exam Success Guide', 'Ms. Ayesha Khan', 'General Knowledge & Exam Prep', 240, 4.3, 'Concept', 'Key concepts, paper patterns and time-management tips for Class 9 and 10 board exams.', false, null]
  ];
  const books = [], log = []; let n = 0;
  R.forEach(r => {
    const b = {id: uid() + n, title: r[0], author: r[1], category: r[2], pages: r[3], rating: r[4], style: r[5], desc: r[6], featured: r[7], added: Date.now() - (R.length - n) * 1000, loan: null};
    if (r[8] !== null) { const due = shift(t, r[8]); b.loan = {name: r[9], sid: r[10], issued: shift(due, -7), due}; log.push({id: uid() + n, type: 'Issued', title: b.title, name: r[9], sid: r[10], date: b.loan.issued, ts: Date.now() - (10 - n) * 1000}); }
    books.push(b); n++;
  });
  log.push({id: uid() + 'x', type: 'Returned', title: 'The Alchemist', name: 'Bilal Ahmed', sid: 'FB-1012', date: shift(t, -2), ts: Date.now() - 500});
  log.push({id: uid() + 'y', type: 'Returned', title: 'Animal Farm', name: 'Maryam Iqbal', sid: 'FB-1027', date: shift(t, -3), ts: Date.now() - 600});
  return {books, log, settings: {loanDays: 7}};
}
let db = load();
function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && Array.isArray(d.books) && d.settings) return d; } catch (e) {}
  const d = defaults(); localStorage.setItem(KEY, JSON.stringify(d)); return d;
}
function save() { localStorage.setItem(KEY, JSON.stringify(db)); }
function toast(m) { const t = $('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400); }
const isAdmin = () => sessionStorage.getItem(AUTH) === '1';
const book = id => db.books.find(b => b.id === id);
const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
const initials = t => t.split(' ').filter(w => w.length > 2).slice(0, 3).map(w => w[0]).join('').toUpperCase() || t[0];
function loanState(l) { const d = diffDays(l.due, todayISO()); return d < 0 ? {k: 'late', t: `Overdue by ${-d} day${d === -1 ? '' : 's'}`} : d <= 2 ? {k: 'soon', t: d === 0 ? 'Due Today' : `Due Soon (${d}d)`} : {k: 'ok', t: 'On Time'}; }

/* ========== Router ========== */
const PAGES = ['catalog', 'recommender', 'loans', 'about', 'admin'];
function route() {
  let h = location.hash.slice(1); if (!PAGES.includes(h)) h = 'catalog';
  PAGES.forEach(p => $('page-' + p).classList.toggle('active', p === h));
  document.querySelectorAll('#navLinks a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + h));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);

/* ========== Issue / Return ========== */
function openIssue(id) {
  const b = book(id); if (!b || b.loan) return;
  $('issueId').value = id; $('issueBook').textContent = `“${b.title}” by ${b.author}`;
  $('issueDue').textContent = `Due date will be ${fmt(shift(todayISO(), db.settings.loanDays))} (${db.settings.loanDays} days).`;
  $('iName').value = ''; $('iSid').value = ''; $('modal').hidden = false; $('iName').focus();
}
$('issueCancel').onclick = () => $('modal').hidden = true;
$('modal').onclick = e => { if (e.target === $('modal')) $('modal').hidden = true; };
$('issueForm').onsubmit = e => {
  e.preventDefault(); const b = book($('issueId').value); if (!b || b.loan) return;
  const t = todayISO(), name = $('iName').value.trim(), sid = $('iSid').value.trim();
  b.loan = {name, sid, issued: t, due: shift(t, db.settings.loanDays)};
  db.log.unshift({id: uid(), type: 'Issued', title: b.title, name, sid, date: t, ts: Date.now()});
  save(); $('modal').hidden = true; renderAll(); toast(`Issued to ${name} — due ${fmt(b.loan.due)}`);
};
function returnBook(id, forced) {
  const b = book(id); if (!b || !b.loan) return;
  db.log.unshift({id: uid(), type: 'Returned', title: b.title, name: b.loan.name, sid: b.loan.sid, date: todayISO(), ts: Date.now()});
  b.loan = null; save(); renderAll(); toast(forced ? 'Book force-returned' : 'Book returned ✔');
}

/* ========== Catalog ========== */
let f = {cat: 'All', avail: 'all', sort: 'featured', q: ''};
function bookCard(b, extra) {
  const st = b.loan ? loanState(b.loan) : null;
  const status = !b.loan ? '<div class="status avail">✔ Available</div>' : `<div class="status ${st.k === 'late' ? 'late' : 'out'}">Issued (Due: ${b.loan.due})${st.k === 'late' ? ' — Overdue' : ''}</div>`;
  const btn = b.loan ? `<button class="btn amber" data-ret="${b.id}">Return Book</button>` : `<button class="btn indigo" data-iss="${b.id}">Issue Book</button>`;
  return `<div class="card book"><div class="cover" style="background:${CAT_COLOR[b.category] || CAT_COLOR[CATS[0]]}">${extra || ''}${b.featured ? '<span class="feat">★ FEATURED</span>' : ''}<span class="ico">${CAT_ICON[b.category] || '📘'}</span><span class="cinit">${esc(initials(b.title))}</span></div>
    <div class="bbody"><span class="tag">${esc(b.category)}</span><h4>${esc(b.title)}</h4><div class="author">by ${esc(b.author)}</div><p class="sum">${esc(b.desc)}</p>
    <div class="meta"><span>📄 ${b.pages} pages • ${esc(b.style)}</span><span class="stars" title="${b.rating}">${stars(b.rating)} ${Number(b.rating).toFixed(1)}</span></div>${status}${extra ? '<!--reco-->' : ''}${btn}</div></div>`;
}
function renderMetrics() {
  const total = db.books.length, out = db.books.filter(b => b.loan).length, avg = total ? (db.books.reduce((a, b) => a + Number(b.rating), 0) / total).toFixed(1) : '0.0';
  $('strip').innerHTML = `📚 Total Books: <b>${total}</b> | Available Now: <b>${total - out}</b> | Active Loans: <b>${out}</b> | Standard Loan Period: <b>${db.settings.loanDays} Days</b>`;
  $('metrics').innerHTML = [['Total Collection', total], ['Available to Issue', total - out], ['Currently Issued', out], ['Average Rating', '★ ' + avg]].map(m => `<div class="card metric"><b>${m[1]}</b><span>${m[0]}</span></div>`).join('');
  $('navRight').innerHTML = `<span class="pill">${total - out} Available</span>` + (isAdmin() ? '<a href="#admin" class="btn amber sm">Librarian Panel (Active)</a><button class="btn red sm" id="logout1">Logout</button>' : '<a href="#admin" class="btn amber sm">🔒 Librarian Login</a>');
  if ($('logout1')) $('logout1').onclick = logout;
  $('footDays').textContent = db.settings.loanDays; $('ruleDays').textContent = db.settings.loanDays;
}
function renderCatalog() {
  $('catPills').innerHTML = ['All', ...CATS].map(c => `<button class="${c === f.cat ? 'active' : ''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
  const q = f.q.toLowerCase().trim();
  let l = db.books.filter(b => (f.cat === 'All' || b.category === f.cat) && (f.avail === 'all' || (f.avail === 'avail') === !b.loan) && (!q || (b.title + ' ' + b.author + ' ' + b.category + ' ' + b.desc).toLowerCase().includes(q)));
  if (f.sort === 'title') l.sort((a, b) => a.title.localeCompare(b.title));
  else if (f.sort === 'rating') l.sort((a, b) => b.rating - a.rating);
  else if (f.sort === 'new') l.sort((a, b) => b.added - a.added);
  else l.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  $('resultCount').textContent = `Showing ${l.length} of ${db.books.length} books`;
  $('bookGrid').innerHTML = l.map(b => bookCard(b)).join('') || '<div class="card empty" style="grid-column:1/-1">No books match your search. Try different keywords or filters.</div>';
  const w = [...db.books].sort((a, b) => b.rating - a.rating)[0];
  $('spotlight').innerHTML = w ? `<div class="card spot"><div class="cover" style="background:${CAT_COLOR[w.category]}"><span class="ico">${CAT_ICON[w.category]}</span><span class="cinit">${esc(w.title)}</span></div>
    <div class="spot-body"><span class="tag">${esc(w.category)}</span><h3>${esc(w.title)}</h3><div class="author">by ${esc(w.author)} • ${w.pages} pages</div><p class="sum">${esc(w.desc)}</p><div class="stars">${stars(w.rating)} ${Number(w.rating).toFixed(1)}</div>
    <div class="btn-row">${w.loan ? `<span class="status out">Issued (Due: ${w.loan.due})</span>` : `<button class="btn indigo" data-iss="${w.id}">Issue Book</button>`}</div></div></div>` : '';
}
$('search').oninput = e => { f.q = e.target.value; renderCatalog(); };
$('availSel').onchange = e => { f.avail = e.target.value; renderCatalog(); };
$('sortSel').onchange = e => { f.sort = e.target.value; renderCatalog(); };
$('catPills').onclick = e => { const b = e.target.closest('button'); if (b) { f.cat = b.dataset.c; renderCatalog(); } };
document.addEventListener('click', e => {
  const i = e.target.closest('[data-iss]'), r = e.target.closest('[data-ret]');
  if (i) openIssue(i.dataset.iss); if (r) returnBook(r.dataset.ret);
});

/* ========== Recommender ========== */
let step = 0, ans = {};
const lenOf = p => p < 200 ? 'short' : p <= 350 ? 'mid' : 'long';
function scoreBook(b, a) {
  let s = 0; const why = [], L = ['short', 'mid', 'long'];
  if (b.category === a.subject) { s += 45; why.push('matches your favorite subject'); }
  if (b.style === a.style) { s += 30; why.push('fits your ' + a.style.toLowerCase() + ' reading style'); }
  const gap = Math.abs(L.indexOf(lenOf(b.pages)) - L.indexOf(a.len));
  if (gap === 0) { s += 20; why.push(`has the right length (${b.pages} pages)`); } else if (gap === 1) s += 8;
  s += Math.round(Number(b.rating));
  return {pct: Math.min(100, s), why};
}
function renderQuiz() {
  const Q = QUIZ[step];
  $('quizSteps').innerHTML = QUIZ.map((_, i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('');
  $('quizQ').textContent = `Question ${step + 1} of 3 — ${Q.q}`;
  $('quizOpts').innerHTML = Q.opts.map(o => `<button class="opt ${ans[Q.key] === o[1] ? 'sel' : ''}" data-v="${esc(o[1])}">${esc(o[0])}</button>`).join('');
  $('quizBack').style.visibility = step ? 'visible' : 'hidden';
  $('quizNext').textContent = step === 2 ? '✨ Get My Recommendations' : 'Next →';
}
$('quizOpts').onclick = e => { const b = e.target.closest('.opt'); if (b) { ans[QUIZ[step].key] = b.dataset.v; renderQuiz(); } };
$('quizBack').onclick = () => { if (step) { step--; renderQuiz(); } };
$('quizNext').onclick = () => {
  if (!ans[QUIZ[step].key]) return toast('Please choose an option first');
  if (step < 2) { step++; renderQuiz(); } else showReco();
};
function showReco() {
  const top = db.books.map(b => ({b, ...scoreBook(b, ans)})).sort((x, y) => y.pct - x.pct).slice(0, 3);
  $('quizCard').hidden = true; $('recoArea').hidden = false;
  $('recoGrid').innerHTML = top.map(r => bookCard(r.b, `<span class="match">${r.pct}% Match</span>`).replace('<!--reco-->', `<div class="why">💡 Why it fits: this book ${r.why.length ? r.why.join(', ') : 'is one of the highest-rated books in our library'}.</div>`)).join('');
}
$('retake').onclick = () => { step = 0; ans = {}; $('quizCard').hidden = false; $('recoArea').hidden = true; renderQuiz(); };

/* ========== Loans ========== */
function renderLoans() {
  const l = db.books.filter(b => b.loan).sort((a, b) => a.loan.due.localeCompare(b.loan.due));
  $('loanBody').innerHTML = l.map(b => { const s = loanState(b.loan); return `<tr class="${s.k === 'late' ? 'late' : ''}"><td><b>${esc(b.title)}</b></td><td>${esc(b.loan.name)}</td><td>${esc(b.loan.sid)}</td><td>${fmt(b.loan.issued)}</td><td>${fmt(b.loan.due)}</td><td><span class="chip ${s.k}">${s.t}</span></td><td><button class="btn green sm" data-ret="${b.id}">Return Now</button></td></tr>`; }).join('') || '<tr><td colspan="7" class="empty">No books are currently issued.</td></tr>';
  $('logList').innerHTML = db.log.slice().sort((a, b) => b.ts - a.ts).slice(0, 15).map(x => `<div class="log-item"><span class="chip ${x.type === 'Issued' ? 'soon' : 'ok'}">${x.type}</span><span><b>${esc(x.title)}</b> — ${esc(x.name)} (${esc(x.sid)})</span><small>${fmt(x.date)}</small></div>`).join('') || '<div class="empty">No activity yet.</div>';
}

/* ========== Admin ========== */
$('lBtn').onclick = () => {
  if ($('lUser').value.trim() === 'admin' && $('lPass').value === 'library123') { sessionStorage.setItem(AUTH, '1'); $('lErr').textContent = ''; $('lPass').value = ''; renderAll(); toast('Welcome, Librarian!'); }
  else $('lErr').textContent = '❌ Incorrect username or password.';
};
[$('lUser'), $('lPass')].forEach(i => i.addEventListener('keydown', e => e.key === 'Enter' && $('lBtn').click()));
$('pwToggle').onclick = () => { const p = $('lPass'); p.type = p.type === 'password' ? 'text' : 'password'; };
function logout() { sessionStorage.removeItem(AUTH); renderAll(); toast('Logged out'); }
$('logout2').onclick = logout;
function resetBF() { $('bookForm').reset(); $('bId').value = ''; $('bfTitle').textContent = '➕ Add New Book to Catalog'; $('bSubmit').textContent = 'Add Book'; $('bCancel').hidden = true; }
$('bookForm').onsubmit = e => {
  e.preventDefault(); const id = $('bId').value;
  const o = {title: $('bTitle').value.trim(), author: $('bAuthor').value.trim(), category: $('bCat').value, style: $('bStyle').value, pages: +$('bPages').value, rating: Math.min(5, Math.max(1, +$('bRating').value)), desc: $('bDesc').value.trim()};
  if (id) { Object.assign(book(id), o); toast('Book updated'); }
  else { db.books.push({id: uid(), featured: false, added: Date.now(), loan: null, ...o}); toast('Book added to catalog & recommender 📚'); }
  save(); resetBF(); renderAll();
};
$('bCancel').onclick = resetBF;
$('inventory').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const bk = book(b.dataset.id);
  if (b.dataset.a === 'ret') returnBook(bk.id, true);
  if (b.dataset.a === 'del' && confirm(`Delete “${bk.title}”?`)) { db.books = db.books.filter(x => x !== bk); save(); renderAll(); toast('Book deleted'); }
  if (b.dataset.a === 'edit') { $('bId').value = bk.id; $('bTitle').value = bk.title; $('bAuthor').value = bk.author; $('bCat').value = bk.category; $('bStyle').value = bk.style; $('bPages').value = bk.pages; $('bRating').value = bk.rating; $('bDesc').value = bk.desc; $('bfTitle').textContent = '✏ Edit Book'; $('bSubmit').textContent = 'Update Book'; $('bCancel').hidden = false; $('bTitle').focus(); }
};
$('saveDays').onclick = () => { const n = Math.round(+$('loanDays').value); if (!(n >= 1 && n <= 60)) return toast('Enter 1–60 days'); db.settings.loanDays = n; save(); renderAll(); toast(`Loan period set to ${n} days (applies to new issues)`); };
$('resetBtn').onclick = () => { if (confirm('Restore all default books and loans?')) { db = defaults(); save(); resetBF(); renderAll(); toast('Demo data restored'); } };
function renderAdmin() {
  $('loginView').hidden = isAdmin(); $('adminView').hidden = !isAdmin();
  $('bCat').innerHTML = CATS.map(c => `<option>${esc(c)}</option>`).join('');
  $('loanDays').value = db.settings.loanDays;
  $('inventory').innerHTML = db.books.map(b => `<div class="inv-item"><div><b>${esc(b.title)}</b><small>${esc(b.author)} • ${esc(b.category)} • ${b.loan ? 'Issued to ' + esc(b.loan.name) : 'Available'}</small></div><div class="acts"><button class="btn indigo sm" data-a="edit" data-id="${b.id}">Edit</button>${b.loan ? `<button class="btn amber sm" data-a="ret" data-id="${b.id}">Force Return</button>` : ''}<button class="btn red sm" data-a="del" data-id="${b.id}">Delete</button></div></div>`).join('') || '<div class="empty">No books.</div>';
}

/* ========== Init ========== */
function renderAll() { renderMetrics(); renderCatalog(); renderLoans(); renderAdmin(); route(); }
$('yr').textContent = new Date().getFullYear();
renderQuiz(); renderAll();


/* ========== Responsive menu ========== */
const navbar = document.querySelector('.navbar');
function setMenu(open) { navbar.classList.toggle('open', open); $('menuBtn').setAttribute('aria-expanded', open); }
$('menuBtn').onclick = () => setMenu(!navbar.classList.contains('open'));
navbar.addEventListener('click', e => { if (e.target.closest('a, #logout1')) setMenu(false); });
window.addEventListener('hashchange', () => setMenu(false));
window.addEventListener('resize', () => { if (window.innerWidth > 1000) setMenu(false); });
