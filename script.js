/* ═══════════════════════════════════════════════════════════════════
   AROGYAMSUTRA – COMPLETE JAVASCRIPT
   Features: Guided Session, Practice Mode, LocalStorage, Timer, Music
═══════════════════════════════════════════════════════════════════ */

// ─── State ────────────────────────────────────────────────────────
let currentIndex       = 0;   // 0-based index into yogaAsanas
let isGuidedMode       = true;
let practiceIndex      = 0;   // index when in practice mode
let timerInterval      = null;
let timerRemaining     = 0;
let timerTotal         = 0;
let timerRunning       = false;
let activeFilter       = 'All';

// Emoji map per part
const partEmojis = {
  "Centering & Warm-ups":    "🌿",
  "Standing Poses":          "🏔️",
  "Seated Poses":            "🧘",
  "Core & Balance":          "⚡",
  "Prone & Backbends":       "🌊",
  "Inversions & Relaxation": "✨"
};

const asanaEmojis = [
  "🧘","🙏","🌿","🐄","🐕","⛰️","🙌","🌳","🦅","🌲",
  "💺","⚔️","⚔️","⚔️","△","△","◁","◁","🌙","🦅",
  "🦵","📐","🌀","🌈","🙌","📏","📐","🦋","🌻","🦵",
  "🌀","🐄","🦸","🚢","⚙️","📋","◁","🏹","🦜","👣",
  "🐍","🦗","🏹","🐕","🐫","⭕","🏋️","🌾","🐟","🌉",
  "💨","💤"
];

// ─── Init ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('total-count').textContent = yogaAsanas.length;
  buildFilterBar();
  buildAsanaGrid();
  checkResumeCard();
});

// ─── PAGE NAVIGATION ──────────────────────────────────────────────
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById(pageId);
  page.classList.add('active');
  page.classList.add('page-enter');
  setTimeout(() => page.classList.remove('page-enter'), 500);
  window.scrollTo(0, 0);
}

function goHome() {
  stopTimer();
  showPage('page-home');
  checkResumeCard();
}

// ─── LOCAL STORAGE ────────────────────────────────────────────────
function saveProgress() {
  localStorage.setItem('yogaProgress', JSON.stringify({
    index: currentIndex,
    asanaId: yogaAsanas[currentIndex].id,
    asanaName: yogaAsanas[currentIndex].name,
    timestamp: Date.now()
  }));
}

function getProgress() {
  const raw = localStorage.getItem('yogaProgress');
  return raw ? JSON.parse(raw) : null;
}

function clearProgress() {
  localStorage.removeItem('yogaProgress');
}

// ─── RESUME CARD ──────────────────────────────────────────────────
function checkResumeCard() {
  const progress = getProgress();
  const section  = document.getElementById('resume-section');
  if (progress && progress.index > 0 && progress.index < yogaAsanas.length) {
    document.getElementById('resume-asana-name').textContent = progress.asanaName;
    document.getElementById('resume-progress-text').textContent =
      `Step ${progress.index + 1} of ${yogaAsanas.length}`;
    section.classList.remove('hidden');
  } else {
    section.classList.add('hidden');
  }
  buildAsanaGrid(); // refresh checkmarks
}

// ─── GUIDED SESSION ───────────────────────────────────────────────
function startGuidedSession() {
  isGuidedMode = true;
  currentIndex = 0;
  saveProgress();
  loadAsanaPage(currentIndex);
}

function continueSession() {
  const progress = getProgress();
  if (!progress) return startGuidedSession();
  isGuidedMode = true;
  currentIndex = progress.index;
  loadAsanaPage(currentIndex);
}

function restartSession() {
  clearProgress();
  closeModal();
  isGuidedMode = true;
  currentIndex = 0;
  saveProgress();
  loadAsanaPage(0);
}

function confirmRestart() {
  document.getElementById('modal-overlay').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
}

// ─── PRACTICE MODE ────────────────────────────────────────────────
function openAsana(id) {
  const idx = yogaAsanas.findIndex(a => a.id === id);
  if (idx === -1) return;
  isGuidedMode   = false;
  practiceIndex  = idx;
  currentIndex   = idx; // mirror for navigation in practice mode
  loadAsanaPage(idx, false);
}

function startFromHere() {
  isGuidedMode = true;
  saveProgress();
  updatePageUI();
}

// ─── LOAD ASANA PAGE ──────────────────────────────────────────────
function loadAsanaPage(index, guided) {
  if (index < 0 || index >= yogaAsanas.length) return;

  const effectiveGuided = (guided !== undefined) ? guided : isGuidedMode;
  currentIndex = index;
  const asana  = yogaAsanas[index];
  stopTimer();

  showPage('page-asana');
  updatePageUI(asana, effectiveGuided);
  restartMusic();
  showMusicPlayer();
}

function loadAsana(id) {
  const idx = yogaAsanas.findIndex(a => a.id === id);
  if (idx !== -1) loadAsanaPage(idx);
}

function updatePageUI(asana, guided) {
  if (!asana) asana = yogaAsanas[currentIndex];
  if (guided  === undefined) guided = isGuidedMode;

  // Mode badge
  const badge = document.getElementById('mode-badge');
  badge.textContent = guided ? '🧘 Guided Mode' : '🌿 Practice Mode';
  badge.className   = 'mode-badge' + (guided ? '' : ' practice');

  // "Start from here" button
  const btnFromHere = document.getElementById('btn-from-here');
  btnFromHere.style.display = guided ? 'none' : 'inline-flex';

  // Progress bar (only meaningful in guided mode)
  const progressWrap = document.getElementById('progress-bar-wrap');
  if (guided) {
    progressWrap.style.display = 'flex';
    const pct = ((currentIndex + 1) / yogaAsanas.length) * 100;
    document.getElementById('progress-bar-fill').style.width = pct + '%';
    document.getElementById('progress-label').textContent =
      `Step ${currentIndex + 1} / ${yogaAsanas.length}`;
  } else {
    progressWrap.style.display = 'none';
  }

  // Silhouette emoji
  document.getElementById('asana-silhouette').textContent =
    asanaEmojis[currentIndex] || '🧘';
  document.getElementById('asana-img-name').textContent = asana.name;

  // Header info
  document.getElementById('asana-name-large').textContent  = asana.name;
  document.getElementById('asana-english-name').textContent = asana.english;

  // Difficulty badge
  const diffBadge = document.getElementById('difficulty-badge');
  diffBadge.textContent = asana.difficulty;
  const dc = difficultyConfig[asana.difficulty] || {};
  diffBadge.style.background = dc.bg    || '';
  diffBadge.style.color      = dc.color || '';

  // Category tag
  document.getElementById('category-tag').textContent = asana.category;

  // Part tag
  document.getElementById('part-icon').textContent = partEmojis[asana.part] || '🌿';
  document.getElementById('part-name').textContent  = asana.part;

  // Steps
  renderList('steps-list', asana.steps, 'ol');

  // Breathing
  renderList('breathing-list', asana.breathing, 'ul');

  // Avoid
  renderList('avoid-list', asana.avoid, 'ul');

  // Benefits
  renderList('benefits-list', asana.benefits, 'ul');

  // Nav buttons
  document.getElementById('btn-prev').disabled = (currentIndex === 0);
  const btnNext = document.getElementById('btn-next');
  if (guided && currentIndex === yogaAsanas.length - 1) {
    btnNext.textContent = '🎉 Finish';
    btnNext.disabled = false;
  } else {
    btnNext.innerHTML = `Next <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
    btnNext.disabled = false;
  }

  // Dot Nav
  buildDotNav();

  // Timer
  setupTimer(asana.duration);

  // Save progress in guided mode
  if (guided) saveProgress();
}

// ─── LIST RENDERER ────────────────────────────────────────────────
function renderList(id, items, type) {
  const el = document.getElementById(id);
  el.innerHTML = '';
  (items || []).forEach((item, i) => {
    const li = document.createElement('li');
    li.textContent = item;
    li.style.animationDelay = (i * 0.06) + 's';
    el.appendChild(li);
  });
}

// ─── NAVIGATION ───────────────────────────────────────────────────
function nextAsana() {
  if (currentIndex >= yogaAsanas.length - 1) {
    if (isGuidedMode) showCompleteModal();
    return;
  }
  currentIndex++;
  if (!isGuidedMode) practiceIndex = currentIndex;
  updatePageUI(yogaAsanas[currentIndex], isGuidedMode);
  restartMusic();
  if (isGuidedMode) saveProgress();
}

function prevAsana() {
  if (currentIndex <= 0) return;
  currentIndex--;
  if (!isGuidedMode) practiceIndex = currentIndex;
  updatePageUI(yogaAsanas[currentIndex], isGuidedMode);
  restartMusic();
  if (isGuidedMode) saveProgress();
}

// ─── DOT NAV ──────────────────────────────────────────────────────
function buildDotNav() {
  const nav      = document.getElementById('dot-nav');
  const progress = getProgress();
  const doneIdx  = progress ? progress.index : -1;

  nav.innerHTML = '';
  // Show up to 15 dots for visual clarity
  const total  = yogaAsanas.length;
  const start  = Math.max(0, currentIndex - 7);
  const end    = Math.min(total - 1, start + 14);

  for (let i = start; i <= end; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot';
    if (i === currentIndex) dot.classList.add('active');
    else if (isGuidedMode && i <= doneIdx) dot.classList.add('completed');
    dot.title = yogaAsanas[i].name;
    const idx = i;
    dot.onclick = () => {
      currentIndex = idx;
      if (!isGuidedMode) practiceIndex = idx;
      updatePageUI(yogaAsanas[idx], isGuidedMode);
      restartMusic();
    };
    nav.appendChild(dot);
  }
}

// ─── TIMER ────────────────────────────────────────────────────────
function setupTimer(seconds) {
  stopTimer();
  timerTotal     = seconds;
  timerRemaining = seconds;
  timerRunning   = false;
  updateTimerDisplay();
  document.getElementById('timer-start-btn').textContent = '▶ Start';
  const circumference = 2 * Math.PI * 52; // r=52
  document.getElementById('timer-ring-progress').style.strokeDashoffset = 0;
}

function startTimer() {
  if (timerRunning) {
    // Pause
    clearInterval(timerInterval);
    timerRunning = false;
    document.getElementById('timer-start-btn').textContent = '▶ Resume';
    return;
  }
  if (timerRemaining <= 0) { resetTimer(); return; }
  timerRunning = true;
  document.getElementById('timer-start-btn').textContent = '⏸ Pause';

  timerInterval = setInterval(() => {
    timerRemaining--;
    updateTimerDisplay();
    updateTimerRing();
    if (timerRemaining <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      document.getElementById('timer-start-btn').textContent = '✓ Done';
      onTimerEnd();
    }
  }, 1000);
}

function resetTimer() {
  stopTimer();
  timerRemaining = timerTotal;
  timerRunning   = false;
  updateTimerDisplay();
  updateTimerRing();
  document.getElementById('timer-start-btn').textContent = '▶ Start';
}

function stopTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
}

function updateTimerDisplay() {
  const m = Math.floor(timerRemaining / 60).toString().padStart(2, '0');
  const s = (timerRemaining % 60).toString().padStart(2, '0');
  document.getElementById('timer-display').textContent = `${m}:${s}`;
}

function updateTimerRing() {
  const circumference = 2 * Math.PI * 52;
  const frac   = timerTotal > 0 ? timerRemaining / timerTotal : 1;
  const offset = circumference * (1 - frac);
  document.getElementById('timer-ring-progress').style.strokeDashoffset = offset;
  document.getElementById('timer-ring-progress').style.strokeDasharray  = circumference;
}

function onTimerEnd() {
  // Flash the timer card
  const card = document.getElementById('timer-card');
  card.style.borderColor = 'var(--sage)';
  setTimeout(() => card.style.borderColor = '', 2000);
}

// ─── MUSIC ────────────────────────────────────────────────────────
function showMusicPlayer() {
  document.getElementById('music-player').classList.remove('hidden');
}

function toggleMusic() {
  const music = document.getElementById('bg-music');
  const btn   = document.getElementById('music-toggle');
  const mini  = document.getElementById('mini-music-btn');

  if (!music.src || music.src === window.location.href) {
    // No music file loaded
    showNoMusicToast();
    return;
  }

  if (music.paused) {
    music.play().catch(() => {});
    btn.textContent  = '⏸ Pause';
    mini.textContent = '⏸';
  } else {
    music.pause();
    btn.textContent  = '▶ Play';
    mini.textContent = '🎵';
  }
}

function restartMusic() {
  const music = document.getElementById('bg-music');
  if (!music.src || music.src === window.location.href) return;
  music.currentTime = 0;
  music.play().catch(() => {});
  document.getElementById('music-toggle').textContent = '⏸ Pause';
  document.getElementById('mini-music-btn').textContent = '⏸';
}

function setVolume(val) {
  document.getElementById('bg-music').volume = parseFloat(val);
}

function showNoMusicToast() {
  // Show a small tooltip hint
  const toast = document.createElement('div');
  toast.style.cssText = `
    position:fixed; bottom:90px; right:24px; z-index:9999;
    background:var(--text); color:white; padding:10px 18px;
    border-radius:10px; font-size:0.8rem; font-family:'Jost',sans-serif;
    box-shadow:0 4px 16px rgba(0,0,0,0.2);
    animation: slideInUp 0.3s ease;
    max-width: 240px; line-height:1.5;
  `;
  toast.textContent = '🎵 Add your music file to <audio id="bg-music"> in index.html to enable playback.';
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

// ─── HOMEPAGE GRID ────────────────────────────────────────────────
function buildFilterBar() {
  const parts = ['All', ...new Set(yogaAsanas.map(a => a.part))];
  const bar   = document.getElementById('filter-bar');
  bar.innerHTML = '';
  parts.forEach(p => {
    const btn = document.createElement('button');
    btn.className   = 'filter-btn' + (p === activeFilter ? ' active' : '');
    btn.textContent = (partEmojis[p] || '') + ' ' + p;
    btn.onclick     = () => setFilter(p);
    bar.appendChild(btn);
  });
}

function setFilter(part) {
  activeFilter = part;
  buildFilterBar();
  buildAsanaGrid();
}

function buildAsanaGrid() {
  const grid     = document.getElementById('asana-grid');
  const progress = getProgress();
  const doneIdx  = progress ? progress.index : -1;

  const filtered = activeFilter === 'All'
    ? yogaAsanas
    : yogaAsanas.filter(a => a.part === activeFilter);

  grid.innerHTML = '';
  filtered.forEach((asana, fi) => {
    const globalIdx = yogaAsanas.findIndex(a => a.id === asana.id);
    const isDone    = isGuidedMode ? (globalIdx <= doneIdx) : false;

    const card = document.createElement('div');
    card.className = 'asana-card';
    card.style.animationDelay = (fi * 0.04) + 's';

    const partColor = partColors[asana.part] || { bg: '#F5F5F5', accent: '#888' };
    card.style.borderTop = `3px solid ${partColor.accent}`;

    card.innerHTML = `
      ${isDone ? '<div class="card-completed">✓</div>' : ''}
      <div class="card-number">No. ${String(asana.id).padStart(2,'0')}</div>
      <span class="card-emoji">${asanaEmojis[globalIdx] || '🧘'}</span>
      <h3 class="card-name">${asana.name}</h3>
      <p class="card-english">${asana.english}</p>
      <div class="card-tags">
        <span class="tag tag-diff">${asana.difficulty}</span>
        <span class="tag tag-dur">${formatDuration(asana.duration)}</span>
      </div>
      <button class="card-practice-btn" onclick="event.stopPropagation(); openAsana(${asana.id})">
        Practice Now →
      </button>
    `;
    card.onclick = () => openAsana(asana.id);
    grid.appendChild(card);
  });
}

function formatDuration(secs) {
  if (secs >= 60) return Math.round(secs / 60) + ' min';
  return secs + 's';
}

// ─── COMPLETE MODAL ───────────────────────────────────────────────
function showCompleteModal() {
  clearProgress();
  document.getElementById('modal-complete').classList.remove('hidden');
}

function closeCompleteModal() {
  document.getElementById('modal-complete').classList.add('hidden');
  goHome();
}

// ─── KEYBOARD SUPPORT ─────────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  const asanaPage = document.getElementById('page-asana');
  if (!asanaPage.classList.contains('active')) return;

  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    e.preventDefault();
    nextAsana();
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    e.preventDefault();
    prevAsana();
  }
  if (e.key === 'Escape') goHome();
  if (e.key === ' ') {
    e.preventDefault();
    startTimer();
  }
  if (e.key === 'm' || e.key === 'M') toggleMusic();
});

// ─── TIMER RING INIT ──────────────────────────────────────────────
(function initRing() {
  const circumference = 2 * Math.PI * 52;
  const ring = document.getElementById('timer-ring-progress');
  if (ring) {
    ring.style.strokeDasharray  = circumference;
    ring.style.strokeDashoffset = 0;
  }
})();