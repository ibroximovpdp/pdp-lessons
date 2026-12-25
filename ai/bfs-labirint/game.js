/* ============================================================================
   BFS LABIRINT — O'yin mantiqi (game.js)
   ----------------------------------------------------------------------------
   Qoidalar:
     • Siz labirint me'morisiz. Katak ustiga bosib devor qo'yasiz/olasiz.
     • Qahramon HAR DOIM BFS topgan ENG QISQA yo'l bo'ylab yuradi.
     • Maqsad: shunday devorlar qo'yish kerakki, eng qisqa yo'l
       BARCHA olmoslardan o'tib, G ga yetsin.
     • Qancha kam devor ishlatsangiz — shuncha ko'p yulduz.
   ========================================================================== */

(function () {
  'use strict';

  /* ======================================================================
     1. YORDAMCHI FUNKSIYALAR
     ====================================================================== */

  var $ = function (sel) { return document.querySelector(sel); };
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  var STORE_KEY = 'bfsLabirint.v1';

  /* Kutilmagan xatolar brauzer konsolida ko'rinadi. Qulaylik uchun ularni
     <body data-err="..."> ichiga ham yozib qo'yamiz (foydalanuvchiga xalaqit bermaydi). */
  window.addEventListener('error', function (ev) {
    try { document.body.setAttribute('data-err', String(ev.message || ev)); } catch (e) { /* */ }
  });
  window.addEventListener('unhandledrejection', function (ev) {
    try {
      var r = ev.reason;
      document.body.setAttribute('data-rej', String((r && (r.stack || r.message)) || r).slice(0, 900));
    } catch (e) { /* */ }
  });

  /* ======================================================================
     2. DOM
     ====================================================================== */

  var el = {
    screenMenu: $('#screen-menu'),
    screenGame: $('#screen-game'),
    levelGrid: $('#level-grid'),
    progressFill: $('#progress-fill'),
    progressText: $('#progress-text'),
    btnPlay: $('#btn-play'),
    btnHow: $('#btn-how'),
    btnBack: $('#btn-back'),
    btnSound: $('#btn-sound'),
    btnAnalysis: $('#btn-analysis'),
    levelNum: $('#level-num'),
    levelName: $('#level-name'),
    hudSteps: $('#hud-steps'),
    hudCoins: $('#hud-coins'),
    hudWalls: $('#hud-walls'),
    hudStars: $('#hud-stars'),
    board: $('#board'),
    grid: $('#grid'),
    hero: $('#hero'),
    cursor: $('#cursor'),
    status: $('#status'),
    statusIco: $('#status-ico'),
    statusText: $('#status-text'),
    btnRun: $('#btn-run'),
    btnClear: $('#btn-clear'),
    btnReset: $('#btn-reset'),
    btnHint: $('#btn-hint'),
    speedSeg: $('#speed-seg'),
    modal: $('#modal'),
    modalBody: $('#modal-body'),
    toast: $('#toast'),
    confetti: $('#confetti')
  };

  var HELPERS = { bfs: bfs, key: key, solve: solve, parseLevel: parseLevel, pathCollectsAll: pathCollectsAll };

  /* ======================================================================
     3. HOLAT
     ====================================================================== */

  var state = {
    levelIndex: 0,
    level: null,
    parsed: null,
    walls: new Set(),
    path: null,
    order: [],
    heroRC: [0, 0],
    cursorRC: [0, 0],
    showCursor: false,
    collected: new Set(),
    running: false,
    speed: 135,
    analysis: false,
    sound: true,
    hintUsed: false,
    progress: {},
    cellEls: []
  };

  /* ======================================================================
     4. OVOZ (Web Audio API — tashqi fayllarga bog'liq emas)
     ====================================================================== */

  var Sound = (function () {
    var ctx = null;

    function ensure() {
      if (!state.sound) return null;
      try {
        if (!ctx) {
          var AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          ctx = new AC();
        }
        if (ctx.state === 'suspended') ctx.resume();
        return ctx;
      } catch (e) { return null; }
    }

    function tone(freq, dur, type, vol, delay, slideTo) {
      var c = ensure();
      if (!c) return;
      var t = c.currentTime + (delay || 0);
      var osc = c.createOscillator();
      var gain = c.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(vol == null ? 0.08 : vol, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + dur + 0.04);
    }

    return {
      resume: ensure,
      click: function () { tone(520, 0.07, 'triangle', 0.055); },
      place: function () { tone(210, 0.15, 'square', 0.05, 0, 120); },
      remove: function () { tone(320, 0.11, 'triangle', 0.05, 0, 470); },
      tick: function () { tone(940, 0.03, 'sine', 0.016); },
      step: function () { tone(680, 0.05, 'sine', 0.03); },
      coin: function () { tone(940, 0.1, 'triangle', 0.07); tone(1420, 0.16, 'triangle', 0.055, 0.075); },
      deny: function () { tone(155, 0.2, 'sawtooth', 0.055, 0, 85); },
      win: function () {
        [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.24, 'triangle', 0.075, i * 0.1); });
      },
      lose: function () { tone(400, 0.18, 'sine', 0.055); tone(290, 0.3, 'sine', 0.055, 0.14); }
    };
  })();

  /* ======================================================================
     5. KONFETTI
     ====================================================================== */

  var Confetti = (function () {
    var canvas = el.confetti;
    var ctx = canvas.getContext('2d');
    var parts = [];
    var raf = null;
    var COLORS = ['#2ee6a8', '#38bdf8', '#fbbf24', '#fb7185', '#a78bfa', '#ffffff'];

    function resize() {
      var dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function loop() {
      raf = requestAnimationFrame(loop);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i];
        p.vy += 0.36;
        p.vx *= 0.995;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.life -= 0.006;

        if (p.life <= 0 || p.y > window.innerHeight + 70) { parts.splice(i, 1); continue; }

        ctx.save();
        ctx.globalAlpha = clamp(p.life * 1.5, 0, 1);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.62);
        ctx.restore();
      }

      if (!parts.length) {
        cancelAnimationFrame(raf);
        raf = null;
        canvas.classList.remove('is-on');
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }

    return {
      burst: function (n) {
        for (var i = 0; i < n; i++) {
          parts.push({
            x: window.innerWidth / 2 + (Math.random() - 0.5) * 100,
            y: window.innerHeight * 0.4 + (Math.random() - 0.5) * 60,
            vx: (Math.random() - 0.5) * 12,
            vy: -Math.random() * 13 - 3,
            s: 5 + Math.random() * 8,
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 0.34,
            c: COLORS[(Math.random() * COLORS.length) | 0],
            life: 1
          });
        }
        canvas.classList.add('is-on');
        if (!raf) loop();
      }
    };
  })();

  /* ======================================================================
     6. TOAST VA MODAL
     ====================================================================== */

  var toastTimer = null;
  function toast(msg, kind) {
    el.toast.textContent = msg;
    el.toast.className = 'toast is-show' + (kind ? ' is-' + kind : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.className = 'toast'; }, 2300);
  }

  function openModal(html) {
    el.modalBody.innerHTML = html;
    el.modal.classList.add('is-open');
  }
  function closeModal() {
    el.modal.classList.remove('is-open');
  }

  /* ======================================================================
     7. SAQLASH / YUKLASH
     ====================================================================== */

  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      state.progress = raw ? (JSON.parse(raw) || {}) : {};
      state.noStore = false;
    } catch (e) {
      /* file:// orqali ochilganda brauzer localStorage'ni bloklashi mumkin.
         Bunday holatda barcha bosqichlar ochiq bo'ladi va natija faqat
         shu sessiya davomida saqlanadi. */
      state.progress = {};
      state.noStore = true;
    }
  }

  function saveProgress(index, stars) {
    var cur = state.progress[index] || 0;
    if (stars > cur) state.progress[index] = stars;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state.progress)); } catch (e) { /* e'tiborsiz */ }
  }

  /* ======================================================================
     8. EKRANLAR
     ====================================================================== */

  function showScreen(name) {
    el.screenMenu.classList.toggle('is-active', name === 'menu');
    el.screenGame.classList.toggle('is-active', name === 'game');
    if (name === 'menu') renderMenu();
  }

  function renderMenu() {
    var done = 0;
    var totalStars = 0;

    el.levelGrid.innerHTML = '';

    LEVELS.forEach(function (lv, i) {
      var stars = state.progress[i] || 0;
      if (stars > 0) done++;
      totalStars += stars;

      var locked = !state.noStore && i > 0 && !(state.progress[i - 1] > 0);
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'level-card' + (locked ? ' is-locked' : '') + (stars > 0 ? ' is-done' : '');
      card.style.animationDelay = (i * 0.04) + 's';
      card.innerHTML =
        '<div class="lc-top">' +
          '<span class="lc-num">' + (i + 1) + '</span>' +
          '<span class="lc-size">' + lv.grid.length + '×' + lv.grid[0].length + '</span>' +
        '</div>' +
        '<div class="lc-name">' + escapeHtml(lv.name) + '</div>' +
        miniGrid(lv) +
        '<div class="lc-stars">' + starsHtml(stars) + '</div>' +
        (locked ? '<div class="lc-lock">🔒</div>' : '');

      card.addEventListener('click', function () {
        if (locked) {
          Sound.deny();
          toast('Avval oldingi bosqichni yeching', 'warn');
          return;
        }
        Sound.resume();
        Sound.click();
        startLevel(i);
      });

      el.levelGrid.appendChild(card);
    });

    var pct = LEVELS.length ? (done / LEVELS.length) * 100 : 0;
    el.progressFill.style.width = pct + '%';
    el.progressText.textContent = done + ' / ' + LEVELS.length + ' bosqich · ' + totalStars + ' ★';
  }

  function miniGrid(lv) {
    var cols = lv.grid[0].length;
    var html = '<div class="mini" style="grid-template-columns: repeat(' + cols + ', 1fr)">';
    for (var r = 0; r < lv.grid.length; r++) {
      for (var c = 0; c < lv.grid[r].length; c++) {
        var ch = lv.grid[r][c];
        var cls = ch === 'X' ? 'x' : ch === 'S' ? 's' : ch === 'G' ? 'g' : ch === 'C' ? 'c' : '';
        html += '<i class="' + cls + '"></i>';
      }
    }
    return html + '</div>';
  }

  function starsHtml(n) {
    var out = '';
    for (var i = 0; i < 3; i++) {
      out += '<span class="' + (i < n ? 'on' : 'off') + '">★</span>';
    }
    return out;
  }

  /* ======================================================================
     9. TAxtani qurish
     ====================================================================== */

  function buildBoard() {
    /* eski kataklarni olib tashlaymiz (hero-layer qoladi) */
    var olds = el.grid.querySelectorAll('.cell');
    for (var i = 0; i < olds.length; i++) olds[i].remove();

    var p = state.parsed;
    el.grid.style.setProperty('--cols', p.cols);

    state.cellEls = [];
    var frag = document.createDocumentFragment();

    for (var r = 0; r < p.rows; r++) {
      state.cellEls[r] = [];
      for (var c = 0; c < p.cols; c++) {
        var cell = document.createElement('div');
        cell.className = 'cell';
        cell.dataset.r = r;
        cell.dataset.c = c;
        cell.setAttribute('role', 'gridcell');
        cell.setAttribute('aria-label', 'qator ' + (r + 1) + ', ustun ' + (c + 1));

        var ch = p.base[r][c];
        if (ch === 'X') cell.classList.add('is-fixed');
        if (ch === 'S') cell.classList.add('is-start');
        if (ch === 'G') cell.classList.add('is-goal');
        if (ch === 'C') cell.classList.add('is-coin');

        state.cellEls[r][c] = cell;
        frag.appendChild(cell);
      }
    }

    el.grid.appendChild(frag);
    requestAnimationFrame(function () {
      sizeHero();
      placeHero(state.heroRC[0], state.heroRC[1], true);
    });
  }

  function sizeHero() {
    var first = state.cellEls[0] && state.cellEls[0][0];
    if (!first) return;
    var w = first.offsetWidth;
    var h = first.offsetHeight;
    el.hero.style.width = w + 'px';
    el.hero.style.height = h + 'px';
    el.cursor.style.width = w + 'px';
    el.cursor.style.height = h + 'px';
  }

  function placeHero(r, c, instant) {
    var cell = state.cellEls[r] && state.cellEls[r][c];
    if (!cell) return;
    if (instant) el.hero.style.transition = 'none';
    el.hero.style.transform = 'translate(' + cell.offsetLeft + 'px,' + cell.offsetTop + 'px)';
    if (instant) {
      void el.hero.offsetWidth; /* reflow — o'tishni o'chirib qo'yish uchun */
      el.hero.style.transition = '';
    }
  }

  function placeCursor(r, c) {
    var cell = state.cellEls[r] && state.cellEls[r][c];
    if (!cell) return;
    el.cursor.style.transform = 'translate(' + cell.offsetLeft + 'px,' + cell.offsetTop + 'px)';
  }

  function showCursor(on) {
    state.showCursor = on;
    el.cursor.classList.toggle('is-on', on);
    if (on) placeCursor(state.cursorRC[0], state.cursorRC[1]);
  }

  /* ======================================================================
     10. YANGILASH — BFS shu yerda ishlaydi
     ====================================================================== */

  function refresh() {
    var p = state.parsed;

    var res = HELPERS.bfs(p.base, p.start, p.goal, state.walls);
    state.path = res.path;
    state.order = res.order;

    /* barcha vaqtinchalik belgilarni tozalaymiz */
    for (var r = 0; r < p.rows; r++) {
      for (var c = 0; c < p.cols; c++) {
        var cell = state.cellEls[r][c];
        cell.classList.remove('on-path', 'is-seen', 'is-analysis', 'wave-hit', 'is-taken', 'is-on-route');
        cell.removeAttribute('data-dist');
      }
    }

    /* BFS tahlili yoqilgan bo'lsa — ko'rilgan kataklar va masofalar */
    if (state.analysis) {
      for (var i = 0; i < res.order.length; i++) {
        var o = res.order[i];
        var oc = state.cellEls[o.r][o.c];
        oc.classList.add('is-seen', 'is-analysis');
        oc.dataset.dist = o.d;
      }
    }

    /* eng qisqa yo'lni belgilaymiz */
    var onPath = new Set();
    if (res.path) {
      for (var j = 0; j < res.path.length; j++) {
        var pr = res.path[j][0];
        var pc = res.path[j][1];
        onPath.add(HELPERS.key(pr, pc));
        state.cellEls[pr][pc].classList.add('on-path');
      }
    }

    /* qaysi olmoslar yo'lda? */
    var coinsOnPath = 0;
    for (var k = 0; k < p.coins.length; k++) {
      if (onPath.has(p.coins[k])) {
        coinsOnPath++;
        var parts = p.coins[k].split(',');
        state.cellEls[Number(parts[0])][Number(parts[1])].classList.add('is-on-route');
      }
    }

    updateHud(res.path ? res.path.length - 1 : null, coinsOnPath, p.coins.length, state.collected.size);
    updateStatus(!!res.path, coinsOnPath, p.coins.length);
    placeHero(state.heroRC[0], state.heroRC[1], true);
    if (state.showCursor) placeCursor(state.cursorRC[0], state.cursorRC[1]);
  }

  function chipOf(node) { return node.closest ? node.closest('.hud-chip') : null; }

  function updateHud(steps, coinsOn, coinsTotal, coinsTaken) {
    el.hudSteps.textContent = steps == null ? '—' : steps;
    el.hudCoins.textContent = (coinsTaken || 0) > 0
      ? coinsTaken + '/' + coinsTotal
      : coinsOn + '/' + coinsTotal;
    el.hudWalls.textContent = state.walls.size + '/' + state.level.budget;

    var cCoins = chipOf(el.hudCoins);
    var cWalls = chipOf(el.hudWalls);
    var cSteps = chipOf(el.hudSteps);

    if (cCoins) {
      cCoins.classList.toggle('is-good', coinsOn === coinsTotal || (coinsTaken || 0) === coinsTotal);
      cCoins.classList.toggle('is-bad', coinsOn < coinsTotal && !(coinsTaken > 0));
    }
    if (cWalls) {
      cWalls.classList.toggle('is-bad', state.walls.size >= state.level.budget);
    }
    if (cSteps) {
      cSteps.classList.toggle('is-bad', steps == null);
    }
  }

  function updateStatus(hasPath, coinsOn, coinsTotal) {
    el.status.className = 'status';
    if (!hasPath) {
      el.status.classList.add('is-bad');
      el.statusIco.textContent = '⛔';
      el.statusText.textContent = 'Yo\'l yo\'q! Maqsadga yetib bo\'lmayapti — devorlarni olib tashlang.';
    } else if (coinsOn < coinsTotal) {
      el.status.classList.add('is-warn');
      el.statusIco.textContent = '💎';
      el.statusText.textContent = 'Eng qisqa yo\'l ' + coinsOn + '/' + coinsTotal +
        ' olmosdan o\'tadi. Devor qo\'yib BFS yo\'lini o\'zgartiring.';
    } else {
      el.status.classList.add('is-good');
      el.statusIco.textContent = '✅';
      el.statusText.textContent = 'Zo\'r! Eng qisqa yo\'l barcha olmosni yig\'adi — YUR ni bosing.';
    }
  }

  function updateStarHud() {
    var sw = state.level.starWalls;
    el.hudStars.textContent = '3★≤' + sw[0] + ' · 2★≤' + sw[1] + ' · 1★≤' + sw[2];
  }

  /* ======================================================================
     11. DEVOR QO'YISH / OLIB TASHLASH
     ====================================================================== */

  function denyCell(r, c) {
    var cell = state.cellEls[r] && state.cellEls[r][c];
    if (!cell) return;
    cell.classList.remove('denied');
    void cell.offsetWidth;
    cell.classList.add('denied');
    setTimeout(function () { cell.classList.remove('denied'); }, 340);
  }

  function toggleWall(r, c) {
    if (state.running) return;
    if (!state.parsed) return;

    var ch = state.parsed.base[r][c];
    if (ch === 'S' || ch === 'G' || ch === 'X') {
      Sound.deny();
      denyCell(r, c);
      return;
    }

    var k = HELPERS.key(r, c);

    if (state.walls.has(k)) {
      state.walls.delete(k);
      state.cellEls[r][c].classList.remove('is-wall');
      Sound.remove();
    } else {
      if (state.walls.size >= state.level.budget) {
        Sound.deny();
        denyCell(r, c);
        toast('Devorlar tugadi (' + state.level.budget + ' ta)', 'warn');
        return;
      }
      state.walls.add(k);
      state.cellEls[r][c].classList.add('is-wall');
      Sound.place();
    }

    refresh();
  }

  function clearWalls(silent) {
    if (state.running) return;
    if (!state.walls.size) {
      if (!silent) toast('Hozircha devor yo\'q');
      return;
    }
    state.walls.clear();
    for (var r = 0; r < state.cellEls.length; r++) {
      for (var c = 0; c < state.cellEls[r].length; c++) {
        state.cellEls[r][c].classList.remove('is-wall');
      }
    }
    state.heroRC = [state.parsed.start[0], state.parsed.start[1]];
    refresh();
    if (!silent) { Sound.remove(); toast('Devorlar tozalandi', 'good'); }
  }

  /* ======================================================================
     12. O'YINNI BOSHLASH
     ====================================================================== */

  function startLevel(index) {
    state.levelIndex = index;
    state.level = LEVELS[index];
    state.parsed = HELPERS.parseLevel(state.level);
    state.walls = new Set();
    state.collected = new Set();
    state.hintUsed = false;
    state.running = false;
    state.heroRC = [state.parsed.start[0], state.parsed.start[1]];
    state.cursorRC = [state.parsed.start[0], state.parsed.start[1]];
    state.showCursor = false;

    el.levelNum.textContent = (index + 1) + '-bosqich';
    el.levelName.textContent = state.level.name;
    el.cursor.classList.remove('is-on');

    showScreen('game');
    buildBoard();
    updateStarHud();
    refresh();
  }

  function setControlsEnabled(on) {
    [el.btnRun, el.btnClear, el.btnReset, el.btnHint, el.btnBack].forEach(function (b) {
      if (b) b.disabled = !on;
    });
  }

  /* ======================================================================
     13. YURISH — BFS to'lqini + qahramon yurishi
     ====================================================================== */

  async function animateWave() {
    var byDist = new Map();
    var maxD = 0;

    for (var i = 0; i < state.order.length; i++) {
      var o = state.order[i];
      if (!byDist.has(o.d)) byDist.set(o.d, []);
      byDist.get(o.d).push(o);
      if (o.d > maxD) maxD = o.d;
    }

    /* 0-qadamdan boshlab to'lqin kabi tashqariga tarqalamiz */
    for (var d = 0; d <= maxD; d++) {
      var list = byDist.get(d) || [];
      for (var j = 0; j < list.length; j++) {
        var oo = list[j];
        var cell = state.cellEls[oo.r] && state.cellEls[oo.r][oo.c];
        if (!cell) continue;
        cell.classList.add('is-seen', 'wave-hit');
        cell.dataset.dist = oo.d;
        if (state.analysis) cell.classList.add('is-analysis');
        waveLater(cell);
      }
      Sound.tick();
      await sleep(Math.max(30, 135 - d * 9));
    }
  }

  function waveLater(cell) {
    setTimeout(function () { cell.classList.remove('wave-hit'); }, 520);
  }

  async function highlightPathSequential() {
    var path = state.path;
    if (!path) return;

    /* avvalgi belgilarni o'chiramiz */
    for (var j = 0; j < path.length; j++) {
      state.cellEls[path[j][0]][path[j][1]].classList.remove('on-path');
    }

    /* keyin yo'lni ketma-ket "chizamiz" */
    for (var i = 0; i < path.length; i++) {
      state.cellEls[path[i][0]][path[i][1]].classList.add('on-path');
      if (i % 2 === 0) Sound.tick();
      await sleep(38);
    }
  }

  async function run() {
    if (state.running) return;
    if (!state.parsed) return;

    if (!state.path) {
      Sound.deny();
      toast('Yo\'l topilmadi! Devorlarni olib tashlang.', 'error');
      return;
    }

    Sound.resume();
    state.running = true;
    setControlsEnabled(false);

    var p = state.parsed;
    var path = state.path.slice(); /* yurish paytida yo'l o'zgarmasin */

    try {
      state.collected = new Set();
      state.heroRC = [p.start[0], p.start[1]];
      placeHero(p.start[0], p.start[1], true);

      /* 1) BFS to'lqini — algoritm kataklarni qanday kezayotganini ko'rsatamiz */
      await animateWave();

      /* 2) Topilgan eng qisqa yo'lni chizamiz */
      await highlightPathSequential();
      await sleep(160);

      /* 3) Qahramon shu yo'l bo'ylab yuradi */
      el.hero.classList.add('is-walking');

      for (var i = 1; i < path.length; i++) {
        var rc = path[i];
        state.heroRC = [rc[0], rc[1]];
        placeHero(rc[0], rc[1], false);

        var k = HELPERS.key(rc[0], rc[1]);
        if (p.coins.indexOf(k) !== -1 && !state.collected.has(k)) {
          state.collected.add(k);
          state.cellEls[rc[0]][rc[1]].classList.add('is-taken');
          Sound.coin();
          updateHud(path.length - 1, 0, p.coins.length, state.collected.size);
        } else {
          Sound.step();
        }

        await sleep(state.speed);
      }

      el.hero.classList.remove('is-walking');

      /* 4) Natijani tekshiramiz */
      var all = p.coins.every(function (kk) { return state.collected.has(kk); });

      if (all) {
        winLevel();
      } else {
        Sound.lose();
        toast('Olmoslar: ' + state.collected.size + '/' + p.coins.length + ' — yana bir urinib ko\'r!', 'warn');
        await sleep(700);
        state.heroRC = [p.start[0], p.start[1]];
        state.collected = new Set();
        refresh();
      }
    } catch (err) {
      el.hero.classList.remove('is-walking');
      if (window.console) console.error(err);
    } finally {
      state.running = false;
      setControlsEnabled(true);
    }
  }

  /* ======================================================================
     14. G'ALABA
     ====================================================================== */

  function winLevel() {
    var used = state.walls.size;
    var sw = state.level.starWalls;
    var stars = used <= sw[0] ? 3 : (used <= sw[1] ? 2 : 1);
    if (state.hintUsed) stars = Math.min(stars, 1);

    saveProgress(state.levelIndex, stars);
    Sound.win();
    Confetti.burst(150);

    var isLast = state.levelIndex >= LEVELS.length - 1;
    var starsBig = '';
    for (var i = 0; i < 3; i++) starsBig += '<span class="' + (i < stars ? 'on' : '') + '">★</span>';

    openModal(
      '<h2 class="good">' + (isLast ? 'Tabriklaymiz! 🏆' : 'Bosqich yechildi!') + '</h2>' +
      '<p>' + (isLast
        ? 'Siz barcha bosqichlarni tugatdingiz. BFS algoritmini o\'zlashtirdingiz!'
        : 'BFS eng qisqa yo\'li barcha olmoslarni yig\'di.') + '</p>' +
      '<div class="stars-big">' + starsBig + '</div>' +
      '<div class="stat-row">' +
        '<div class="stat-box"><div class="k">Devor</div><div class="v">' + used + '</div></div>' +
        '<div class="stat-box"><div class="k">Qadam</div><div class="v">' + (state.path.length - 1) + '</div></div>' +
        '<div class="stat-box"><div class="k">Olmos</div><div class="v">' + state.parsed.coins.length + '</div></div>' +
      '</div>' +
      '<div class="row">' +
        '<button class="btn btn-ghost" data-act="menu">Menyu</button>' +
        '<button class="btn btn-ghost" data-act="replay">Qayta</button>' +
        (isLast ? '' : '<button class="btn btn-primary" data-act="next">Keyingisi →</button>') +
      '</div>'
    );

    renderMenu();
  }

  /* ======================================================================
     15. MASLAHAT — tayyor yechim yoki qidiruv
     ====================================================================== */

  async function useHint() {
    if (state.running) return;

    var walls = null;

    /* Avval bosqichning tayyor yechimini tekshiramiz — bir zumda */
    if (state.level.solution && state.level.solution.length) {
      var candidate = new Set(state.level.solution);
      var chk = HELPERS.bfs(state.parsed.base, state.parsed.start, state.parsed.goal, candidate);
      if (HELPERS.pathCollectsAll(chk.path, state.parsed.coins)) walls = candidate;
    }

    if (walls) {
      applySolution(walls);
      return;
    }

    /* Bo'lmasa — dvigateldagi qidiruvchi ishlaydi */
    var btn = el.btnHint;
    var old = btn.innerHTML;
    btn.classList.add('is-busy');
    btn.innerHTML = '<span class="btn-ico">⏳</span> Qidirilmoqda...';

    await sleep(60);

    var res = null;
    try {
      res = HELPERS.solve(state.level, {
        timeLimit: 2200,
        maxBudget: state.level.budget,
        seed: (Date.now() & 0xffff)
      });
    } catch (e) {
      if (window.console) console.error(e);
    }

    btn.classList.remove('is-busy');
    btn.innerHTML = old;

    if (!res) {
      Sound.deny();
      toast('Yechim topilmadi — devorlarni kamaytirib ko\'ring', 'error');
      return;
    }

    applySolution(res.walls);
  }

  function applySolution(walls) {
    state.walls = new Set(walls);
    state.hintUsed = true;

    for (var r = 0; r < state.cellEls.length; r++) {
      for (var c = 0; c < state.cellEls[r].length; c++) {
        state.cellEls[r][c].classList.remove('is-wall');
      }
    }
    state.walls.forEach(function (k) {
      var parts = k.split(',');
      state.cellEls[Number(parts[0])][Number(parts[1])].classList.add('is-wall');
    });

    state.heroRC = [state.parsed.start[0], state.parsed.start[1]];
    state.collected = new Set();
    Sound.place();
    refresh();
    toast('Yechim qo\'yildi — endi YUR ni bosing! (1★)', 'good');
  }

  /* ======================================================================
     16. HODISALAR
     ====================================================================== */

  function wireEvents() {
    /* --- menyu --- */
    el.btnPlay.addEventListener('click', function () {
      Sound.resume();
      Sound.click();
      var first = 0;
      for (var i = 0; i < LEVELS.length; i++) {
        if (!state.progress[i]) { first = i; break; }
        first = i;
      }
      startLevel(first);
    });

    el.btnHow.addEventListener('click', function () {
      Sound.resume();
      Sound.click();
      openModal(
        '<h2>Qanday o\'ynaladi?</h2>' +
        '<ul class="rules">' +
          '<li><b>1.</b> Katak ustiga bosing — <span class="hl">devor</span> qo\'yiladi. Yana bossangiz — olinadi.</li>' +
          '<li><b>2.</b> Yashil <span class="hl">S</span> — boshlanish, oltin <span class="hl3">★</span> — maqsad, ko\'k <span class="hl2">💎</span> — olmos.</li>' +
          '<li><b>3.</b> Yonib turgan ko\'k yo\'l — <b>BFS topgan eng qisqa yo\'l</b>. U har safar qayta hisoblanadi.</li>' +
          '<li><b>4.</b> Qahramon <b>har doim shu yo\'l bo\'ylab yuradi</b>. Siz yo\'lni boshqara olmaysiz — faqat devorlar bilan.</li>' +
          '<li><b>5.</b> Maqsad: shunday devorlar qo\'yingki, eng qisqa yo\'l <b>hamma olmosdan o\'tib</b> ★ ga yetsin.</li>' +
          '<li><b>6.</b> Kam devor ishlatsangiz — ko\'proq yulduz: <span class="hl3">★★★</span> eng yaxshi natija.</li>' +
          '<li><b>🔍</b> tugmasi BFS ning har bir katakka necha qadamda yetganini ko\'rsatadi.</li>' +
          '<li><b>💡 Yechim</b> tugmasi tayyor yechimni qo\'yadi — lekin 1★ dan oshmaydi.</li>' +
        '</ul>' +
        '<div class="row"><button class="btn btn-primary" data-act="close">Tushunarli!</button></div>'
      );
    });

    /* --- o'yin --- */
    el.btnBack.addEventListener('click', function () {
      Sound.click();
      closeModal();
      showScreen('menu');
    });

    el.btnSound.addEventListener('click', function () {
      state.sound = !state.sound;
      el.btnSound.textContent = state.sound ? '🔊' : '🔇';
      el.btnSound.classList.toggle('is-on', state.sound);
      if (state.sound) { Sound.resume(); Sound.click(); }
    });

    el.btnAnalysis.addEventListener('click', function () {
      state.analysis = !state.analysis;
      el.btnAnalysis.classList.toggle('is-on', state.analysis);
      Sound.click();
      refresh();
      toast(state.analysis ? 'BFS tahlili yoqildi' : 'BFS tahlili o\'chirildi');
    });

    el.btnRun.addEventListener('click', function () { Sound.resume(); run(); });
    el.btnReset.addEventListener('click', function () {
      if (state.running) return;
      Sound.click();
      clearWalls(true);
      state.collected = new Set();
      state.heroRC = [state.parsed.start[0], state.parsed.start[1]];
      refresh();
      toast('Bosqich qayta boshlandi');
    });
    el.btnClear.addEventListener('click', function () { Sound.click(); clearWalls(false); });
    el.btnHint.addEventListener('click', useHint);

    /* --- katakka bosish --- */
    el.grid.addEventListener('click', function (e) {
      var cell = e.target.closest ? e.target.closest('.cell') : null;
      if (!cell) return;
      Sound.resume();
      toggleWall(Number(cell.dataset.r), Number(cell.dataset.c));
    });

    /* --- tezlik --- */
    el.speedSeg.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('button[data-speed]') : null;
      if (!btn) return;
      state.speed = Number(btn.dataset.speed);
      var all = el.speedSeg.querySelectorAll('button');
      for (var i = 0; i < all.length; i++) all[i].classList.toggle('is-on', all[i] === btn);
      Sound.click();
    });

    /* --- modal tugmalari --- */
    el.modalBody.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('button[data-act]') : null;
      if (!btn) return;
      var act = btn.dataset.act;
      Sound.click();

      if (act === 'close' || act === 'menu') { closeModal(); showScreen('menu'); return; }
      if (act === 'replay') { closeModal(); startLevel(state.levelIndex); return; }
      if (act === 'next') {
        closeModal();
        var next = Math.min(state.levelIndex + 1, LEVELS.length - 1);
        startLevel(next);
        return;
      }
    });

    el.modal.addEventListener('click', function (e) {
      if (e.target === el.modal) closeModal();
    });

    /* --- klaviatura --- */
    window.addEventListener('keydown', function (e) {
      if (el.modal.classList.contains('is-open')) {
        if (e.key === 'Escape') closeModal();
        return;
      }
      if (!el.screenGame.classList.contains('is-active') || !state.parsed) return;

      var ae = document.activeElement;
      if (ae && ae.tagName === 'BUTTON' && (e.key === ' ' || e.key === 'Enter')) return;

      var p = state.parsed;
      var r = state.cursorRC[0];
      var c = state.cursorRC[1];
      var moved = false;

      if (e.key === 'ArrowUp') { r = clamp(r - 1, 0, p.rows - 1); moved = true; }
      else if (e.key === 'ArrowDown') { r = clamp(r + 1, 0, p.rows - 1); moved = true; }
      else if (e.key === 'ArrowLeft') { c = clamp(c - 1, 0, p.cols - 1); moved = true; }
      else if (e.key === 'ArrowRight') { c = clamp(c + 1, 0, p.cols - 1); moved = true; }

      if (moved) {
        e.preventDefault();
        state.cursorRC = [r, c];
        showCursor(true);
        Sound.tick();
        return;
      }

      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); Sound.resume(); toggleWall(r, c); return; }
      if (e.key === 'y' || e.key === 'Y' || e.key === 'z' || e.key === 'Z') { e.preventDefault(); Sound.resume(); run(); return; }
      if (e.key === 'r' || e.key === 'R') { e.preventDefault(); clearWalls(true); state.collected = new Set(); state.heroRC = [p.start[0], p.start[1]]; refresh(); return; }
      if (e.key === 'c' || e.key === 'C') { e.preventDefault(); clearWalls(false); return; }
      if (e.key === 'a' || e.key === 'A') { e.preventDefault(); el.btnAnalysis.click(); return; }
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); showScreen('menu'); return; }
    });

    /* --- oyna o'lchami --- */
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (!state.parsed) return;
        sizeHero();
        placeHero(state.heroRC[0], state.heroRC[1], true);
        if (state.showCursor) placeCursor(state.cursorRC[0], state.cursorRC[1]);
      }, 130);
    });
  }

  /* ======================================================================
     17. ISHGA TUSHIRISH
     ====================================================================== */

  function init() {
    if (typeof LEVELS === 'undefined' || !LEVELS.length) {
      document.body.innerHTML =
        '<div style="padding:40px;color:#fff;font-family:sans-serif">' +
        'levels.js yuklanmadi. Barcha fayllar bitta papkada ekanligini tekshiring.</div>';
      return;
    }
    loadProgress();
    wireEvents();
    renderMenu();
    showScreen('menu');
    el.btnSound.textContent = state.sound ? '🔊' : '🔇';
    checkDeepLink();
  }

  /* Sinov/ulashish uchun: index.html#lvl=3  ·  #lvl=3&solve=1  ·  #lvl=3&run=1  ·  #lvl=3&an=1 */
  function checkDeepLink() {
    var h = (location.hash || '') + (location.search || '');
    var m = /lvl=(\d+)/.exec(h);
    if (!m) return;
    var idx = clamp(Number(m[1]) - 1, 0, LEVELS.length - 1);
    startLevel(idx);
    if (/an=1/.test(h)) {
      state.analysis = true;
      el.btnAnalysis.classList.add('is-on');
      refresh();
    }
    if (/solve=1/.test(h)) useHint();
    if (/run=1/.test(h)) setTimeout(run, 900);
  }

  init();
})();
