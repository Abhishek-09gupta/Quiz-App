// ===========================
//  DevQuiz — app.js
// ===========================

/* ---------- State ---------- */
let shuffled = [], current = 0, answers = [], playerName = '', isDark = false, diff = 'Easy', deferredPrompt = null;

/* ---------- PWA Install ---------- */
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
  document.getElementById('install-btn').classList.add('show');
});

window.addEventListener('appinstalled', () => {
  document.getElementById('install-btn').classList.remove('show');
  deferredPrompt = null;
});

function installApp() {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  deferredPrompt.userChoice.then(() => {
    deferredPrompt = null;
    document.getElementById('install-btn').classList.remove('show');
  });
}

/* ---------- Theme ---------- */
function toggleTheme() {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : '');
  document.getElementById('theme-icon').textContent = isDark ? '☀️' : '🌙';
  document.getElementById('theme-lbl').textContent  = isDark ? 'Light' : 'Dark';
  document.getElementById('theme-meta').content     = isDark ? '#6c8fff' : '#4466ff';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Apply saved theme on load
(function applySavedTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    isDark = true;
    document.documentElement.setAttribute('data-theme', 'dark');
    document.getElementById('theme-icon').textContent = '☀️';
    document.getElementById('theme-lbl').textContent  = 'Light';
    document.getElementById('theme-meta').content     = '#6c8fff';
  }
})();

/* ---------- Helpers ---------- */
function setDiff(btn, d) {
  diff = d;
  document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function show(id) {
  ['s-land', 's-quiz', 's-result'].forEach(s => {
    document.getElementById(s).classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

function initials(name) {
  const parts = name.trim().split(' ').filter(Boolean);
  return parts.length >= 2
    ? (parts[0][0] + parts[1][0]).toUpperCase()
    : name.slice(0, 2).toUpperCase() || '?';
}

/* ---------- Quiz Flow ---------- */
function beginQuiz() {
  playerName = document.getElementById('name-inp').value.trim();
  shuffled   = shuffle(QUESTIONS);
  current    = 0;
  answers    = new Array(shuffled.length).fill(null);

  const badge = document.getElementById('player-badge');
  if (playerName) {
    document.getElementById('player-av').textContent   = initials(playerName);
    document.getElementById('player-name').textContent = playerName;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }

  show('s-quiz');
  renderQ();
}

function renderQ() {
  const q     = shuffled[current];
  const total = shuffled.length;
  const isLast = current === total - 1;

  document.getElementById('q-counter').textContent  = `Question ${current + 1} of ${total}`;
  document.getElementById('prog-fill').style.width  = `${((current + 1) / total) * 100}%`;
  document.getElementById('q-text').textContent     = q.q;
  document.getElementById('change-hint').textContent =
    answers[current] !== null ? 'Answer selected — tap another to change it.' : 'Select an option — you can change it anytime.';

  const answered = answers.filter(a => a !== null).length;
  document.getElementById('q-ans-count').textContent = `${answered}/${total} answered`;

  // Next / Submit button
  const nextBtn = document.getElementById('btn-next');
  nextBtn.innerHTML = isLast
    ? 'Submit <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>'
    : 'Next <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>';

  document.getElementById('btn-prev').disabled = current === 0;

  const unanswered = answers.filter(a => a === null).length;
  document.getElementById('skip-note').textContent = (isLast && unanswered > 1) ? `${unanswered} unanswered` : '';

  // Render options
  const labels = ['A', 'B', 'C', 'D'];
  const opts   = document.getElementById('options');
  opts.innerHTML = '';

  q.opts.forEach((o, i) => {
    const sel = answers[current] === i;
    const btn = document.createElement('button');
    btn.className = 'opt-btn' + (sel ? ' selected' : '');
    btn.innerHTML = `<span class="opt-lbl" style="${sel ? 'background:var(--acc);color:#fff;border-color:var(--acc)' : ''}">${labels[i]}</span><span>${o}</span>`;
    btn.onclick = () => selectOpt(i);
    opts.appendChild(btn);
  });
}

function selectOpt(idx) {
  answers[current] = idx;
  document.getElementById('change-hint').textContent = 'Answer selected — tap another to change it.';

  document.querySelectorAll('.opt-btn').forEach((b, i) => {
    const sel = i === idx;
    b.classList.toggle('selected', sel);
    b.querySelector('.opt-lbl').style.cssText = sel
      ? 'background:var(--acc);color:#fff;border-color:var(--acc)'
      : '';
  });

  const answered = answers.filter(a => a !== null).length;
  document.getElementById('q-ans-count').textContent = `${answered}/${shuffled.length} answered`;
}

function prevQ() {
  if (current > 0) { current--; renderQ(); }
}

function nextQ() {
  if (current < shuffled.length - 1) {
    current++;
    renderQ();
  } else {
    const u = answers.filter(a => a === null).length;
    if (u > 0 && !confirm(`You have ${u} unanswered question${u > 1 ? 's' : ''}. Submit anyway?`)) return;
    showResult();
  }
}

function confirmQuit() {
  if (confirm('Quit the quiz? Progress will be lost.')) goHome();
}

/* ---------- Result ---------- */
function showResult() {
  show('s-result');

  let correct = 0, wrong = 0, skipped = 0;
  shuffled.forEach((q, i) => {
    if      (answers[i] === null)   skipped++;
    else if (answers[i] === q.ans)  correct++;
    else                            wrong++;
  });

  const total = shuffled.length;
  const pct   = Math.round((correct / total) * 100);

  document.getElementById('res-pct').textContent  = pct + '%';
  document.getElementById('st-c').textContent     = correct;
  document.getElementById('st-w').textContent     = wrong;
  document.getElementById('st-s').textContent     = skipped;
  document.getElementById('res-greeter').textContent = `Quiz complete${playerName ? ', ' + playerName : ''}!`;

  const arc  = document.getElementById('ring-arc');
  const circ = 289.0;
  const cfg  =
    pct >= 90 ? ['Outstanding! 🏆', 'You absolutely nailed it.',      '#1a5c2a'] :
    pct >= 70 ? ['Great job! 👏',   'Solid performance all around.',  '#185FA5'] :
    pct >= 50 ? ['Good effort! 💪', 'Keep practising to improve.',    '#854F0B'] :
                ['Keep at it! 📚',  'Every expert was once a beginner.', '#7a1f1f'];

  document.getElementById('res-msg').textContent = cfg[0];
  document.getElementById('res-sub').textContent = cfg[1];
  arc.setAttribute('stroke', cfg[2]);
  setTimeout(() => { arc.style.strokeDashoffset = circ - (circ * (pct / 100)); }, 120);

  buildReview('all');
  document.querySelectorAll('.rf-btn').forEach((b, i) => b.classList.toggle('active', i === 0));
}

/* ---------- Review ---------- */
function buildReview(filter) {
  const list   = document.getElementById('review-list');
  list.innerHTML = '';
  const labels = ['A', 'B', 'C', 'D'];

  shuffled.forEach((q, i) => {
    const chosen    = answers[i];
    const isCorrect = chosen === q.ans;
    const isSkipped = chosen === null;
    const status    = isSkipped ? 'skip' : isCorrect ? 'correct' : 'wrong';

    if (filter === 'correct' && status !== 'correct') return;
    if (filter === 'wrong'   && status !== 'wrong')   return;
    if (filter === 'skipped' && status !== 'skip')    return;

    const iconChar = isSkipped ? '—' : isCorrect ? '✓' : '✗';
    const optsHtml = q.opts.map((o, j) => {
      let cls = '', icon = '<span class="ri-opt-icon"></span>';
      if (j === q.ans)                 { cls = 'correct'; icon = '<span class="ri-opt-icon">✓</span>'; }
      else if (j === chosen && !isCorrect) { cls = 'wrong';   icon = '<span class="ri-opt-icon">✗</span>'; }
      return `<div class="ri-opt ${cls}">${icon}${labels[j]}. ${o}</div>`;
    }).join('');

    const skipNote = isSkipped
      ? '<p style="font-size:12px;color:var(--txt3);font-style:italic;margin-bottom:6px">You skipped this question.</p>'
      : '';

    const item = document.createElement('div');
    item.className = 'review-item';
    item.innerHTML = `
      <div class="ri-header" onclick="toggleRI(this)">
        <div class="ri-icon ${status === 'skip' ? 'skip' : status === 'correct' ? 'ok' : 'bad'}">${iconChar}</div>
        <span class="ri-qnum">Q${i + 1}</span>
        <span class="ri-qtxt">${q.q}</span>
        <span class="ri-chevron">▼</span>
      </div>
      <div class="ri-body">
        ${skipNote}${optsHtml}
        <div class="ri-exp">💡 ${q.exp}</div>
      </div>`;
    list.appendChild(item);
  });

  if (!list.children.length) {
    list.innerHTML = '<p style="font-size:13px;color:var(--txt3);text-align:center;padding:14px 0">No questions in this category.</p>';
  }
}

function toggleRI(header) {
  const body = header.nextElementSibling;
  const chev = header.querySelector('.ri-chevron');
  const open = body.classList.toggle('open');
  chev.classList.toggle('open', open);
  chev.textContent = open ? '▲' : '▼';
}

function filterReview(filter, btn) {
  document.querySelectorAll('.rf-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  buildReview(filter);
}

/* ---------- Navigation ---------- */
function goHome() {
  document.getElementById('player-badge').classList.add('hidden');
  show('s-land');
}

function restartQuiz() { beginQuiz(); }

/* ---------- Service Worker ---------- */
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
