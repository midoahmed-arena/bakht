/* ==========================================================================
   البخت — منطق اللعبة
   ========================================================================== */
(function () {
  'use strict';

  var CFG = CONFIG;
  var SAVE_KEY = 'bakht.save.v1';
  var VILLAGE = activeVillage();
  var BUILDINGS = villageBuildings(VILLAGE);

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var fmt = function (n) { return Math.round(n).toLocaleString('en-US'); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var rnd = function (a, b) { return a + Math.random() * (b - a); };

  /* ------------------------------ الرموز ------------------------------ */
  var SYMBOLS = CFG.symbols.map(function (s, i) { var o = {}; for (var k in s) o[k] = s[k]; o.idx = i; return o; });
  var TOTAL_W = SYMBOLS.reduce(function (a, s) { return a + s.weight; }, 0);

  function pickSymbol() {
    var r = Math.random() * TOTAL_W;
    for (var i = 0; i < SYMBOLS.length; i++) {
      r -= SYMBOLS[i].weight;
      if (r <= 0) return SYMBOLS[i];
    }
    return SYMBOLS[0];
  }
  function symById(id) { for (var i = 0; i < SYMBOLS.length; i++) if (SYMBOLS[i].id === id) return SYMBOLS[i]; return SYMBOLS[0]; }

  /* ------------------------------ الحالة ------------------------------ */
  function freshState() {
    var b = {};
    BUILDINGS.forEach(function (x) { b[x.id] = 0; });
    return {
      coins: CFG.wallet.startingCoins,
      spins: CFG.spin.maxSpins,
      nextRefillAt: 0,
      buildings: b,
      selected: null,
      villageId: VILLAGE.id,
      villages: {},
      spinsTotal: 0,
      villageDone: false
    };
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || typeof s.coins !== 'number' || typeof s.buildings !== 'object') return null;
      s.villageId = s.villageId || VILLAGE.id;
      if (!s.villages) s.villages = {};
      if (!s.villages[s.villageId]) s.villages[s.villageId] = s.buildings;
      s.buildings = s.villages[s.villageId];
      BUILDINGS.forEach(function (b) {
        if (typeof s.buildings[b.id] !== 'number') s.buildings[b.id] = 0;
      });
      if (typeof s.spins !== 'number') s.spins = CFG.spin.maxSpins;
      return s;
    } catch (e) { return null; }
  }

  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  var state = loadState() || freshState();

  /* ------------------------------ عناصر ------------------------------ */
  var el = {
    app: $('#app'),
    coinChip: $('#coinChip'),
    coinValue: $('#coinValue'),
    spinChip: $('#spinChip'),
    spinValue: $('#spinValue'),
    spinTimer: $('#spinTimer'),
    helpBtn: $('#helpBtn'),
    helpSheet: $('#helpSheet'),
    helpClose: $('#helpClose'),
    sheetNote: $('#sheetNote'),
    plots: $('#plots'),
    villageCount: $('#villageCount'),
    vprogFill: $('#vprogFill'),
    buildBar: $('#buildBar'),
    bbName: $('#bbName'),
    bbMeta: $('#bbMeta'),
    bbCost: $('#bbCost'),
    buildBtn: $('#buildBtn'),
    reels: $('#reels'),
    spinBtn: $('#spinBtn'),
    hint: $('#hint'),
    winSlot: $('#winSlot'),
    fx: $('#fx'),
    toast: $('#toast'),
    coinValue2: $('#coinValue2'),
    spinValue2: $('#spinValue2'),
    spinTimer2: $('#spinTimer2'),
    sfCount: $('#sfCount'),
    spinFab: $('#spinFab'),
    spinScreen: $('#spinScreen'),
    ssBack: $('#ssBack'),
    villageName: $('#villageName'),
    villageScroll: $('#villageScroll')
  };

  var COIN_SVG = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#f7c74e" stroke="#8a5716" stroke-width="1.6"/><circle cx="12" cy="12" r="6.4" fill="none" stroke="#8a5716" stroke-width="1.1" opacity=".6"/></svg>';

  /* ------------------------------ الأرقام ------------------------------ */
  var shownCoins = state.coins;

  function setCoinText(v) {
    el.coinValue.textContent = v;
    if (el.coinValue2) el.coinValue2.textContent = v;
  }

  function renderCoins(instant) {
    var target = state.coins;
    if (instant || shownCoins === target) {
      shownCoins = target;
      setCoinText(fmt(target));
      return;
    }
    var from = shownCoins, t0 = performance.now(), dur = 620;
    shownCoins = target;
    el.coinChip.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }],
      { duration: 420, easing: 'ease-out' }
    );
    (function step(now) {
      var p = clamp((now - t0) / dur, 0, 1);
      var e = 1 - Math.pow(1 - p, 3);
      setCoinText(fmt(from + (target - from) * e));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  function renderSpins() {
    el.spinValue.textContent = String(state.spins);
    if (el.spinValue2) el.spinValue2.textContent = String(state.spins);
    if (el.sfCount) el.sfCount.textContent = String(state.spins);
    el.spinBtn.classList.toggle('locked', state.spins <= 0);
    el.spinChip.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.09)' }, { transform: 'scale(1)' }],
      { duration: 300, easing: 'ease-out' }
    );
    tickTimer();
  }

  function setTimerText(v) {
    el.spinTimer.textContent = v;
    if (el.spinTimer2) el.spinTimer2.textContent = v;
  }

  function tickTimer() {
    if (state.spins >= CFG.spin.maxSpins) { setTimerText(''); return; }
    if (!state.nextRefillAt) { setTimerText(''); return; }
    var left = Math.max(0, Math.ceil((state.nextRefillAt - Date.now()) / 1000));
    setTimerText('· ' + left + 'ث');
  }

  function refillLoop() {
    if (state.spins < CFG.spin.maxSpins) {
      if (!state.nextRefillAt) state.nextRefillAt = Date.now() + CFG.spin.refillSeconds * 1000;
      if (Date.now() >= state.nextRefillAt) {
        state.spins = Math.min(CFG.spin.maxSpins, state.spins + 1);
        state.nextRefillAt = state.spins < CFG.spin.maxSpins ? Date.now() + CFG.spin.refillSeconds * 1000 : 0;
        save();
        renderSpins();
      }
    } else {
      if (state.nextRefillAt) { state.nextRefillAt = 0; save(); }
    }
    tickTimer();
  }

  /* ------------------------------- البكرات ------------------------------ */
  function Reel(node) {
    this.el = node;
    this.strip = node.querySelector('.strip');
    this.k = 0;
    this.cellH = 0;
    // ترتيب مختلف لكل بكرة عشان اللفة متبقاش نفس الشكل كل مرة
    this.order = SYMBOLS.slice();
    for (var s = this.order.length - 1; s > 0; s--) {
      var j = Math.floor(Math.random() * (s + 1));
      var tmp = this.order[s]; this.order[s] = this.order[j]; this.order[j] = tmp;
    }
    var html = [];
    for (var c = 0; c < 6; c++) {
      for (var i = 0; i < this.order.length; i++) {
        html.push('<div class="cell" data-sym="' + this.order[i].id + '">' + ART.symbols[this.order[i].id] + '</div>');
      }
    }
    this.strip.innerHTML = html.join('');
  }

  Reel.prototype.indexOf = function (symId) {
    for (var i = 0; i < this.order.length; i++) if (this.order[i].id === symId) return i;
    return 0;
  };

  Reel.prototype.measure = function () {
    var first = this.strip.firstElementChild;
    var h = first ? first.getBoundingClientRect().height : 0;
    if (h > 4) this.cellH = h;
    this.setRow(this.k);
  };

  Reel.prototype.setRow = function (k) {
    this.k = k;
    this.strip.style.transform = 'translateY(' + (-k * this.cellH) + 'px)';
  };

  Reel.prototype.showSymbol = function (symId) {
    this.setRow((this.indexOf(symId) - 1 + this.order.length) % this.order.length);
  };

  Reel.prototype.spinTo = function (symId, duration) {
    var self = this;
    var targetRow = (this.indexOf(symId) - 1 + this.order.length) % this.order.length;
    var endK = 32 + targetRow;
    var from = this.k;
    this.el.classList.add('spinning');
    var anim = this.strip.animate(
      [
        { transform: 'translateY(' + (-from * this.cellH) + 'px)' },
        { transform: 'translateY(' + (-(endK - 0.35) * this.cellH) + 'px)', offset: 0.88 },
        { transform: 'translateY(' + (-endK * this.cellH) + 'px)' }
      ],
      { duration: duration, easing: 'cubic-bezier(.18,.72,.26,1)', fill: 'forwards' }
    );
    return anim.finished.then(function () {
      anim.cancel();
      self.el.classList.remove('spinning');
      self.setRow(targetRow);
    }, function () {
      self.el.classList.remove('spinning');
      self.setRow(targetRow);
    });
  };

  var reels = [];

  /* ------------------------------- القرية ------------------------------- */
  var plotEls = {};

  var COMPLETE_LINES = {
    koshk: 'كشك عم صابر فتح. أول شاي عليّ ☕',
    house: 'بيت أم خليل طلع دور تاني. اللمبة نورت.',
    bakery: 'الفرن ولّع. ريحة العيش وصلت لآخر الحارة.',
    mosque: 'جامع النور كمّل. الأذان بقى مسموع من السطوح.',
    cafe: 'قهوة المعلم شعبان فتحت. الدومينو جاهز.',
    tower: 'برج الحمام اكتمل. الحمام رجع لصاحبه.'
  };

  var BUILD_LINES = [
    'شغل نضيف… الجيران بتبص.',
    'بتبني بإيدك، مش بالكلام.',
    'الأسمنت وصل. تمام كده.',
    'كل مرحلة وليها طعم.'
  ];

  var IDLE_LINES = [
    'البخت بيحب اللي بيلف',
    'الكشك بيقفل بدري والفكة مش بتكفي',
    'اللي معاه فكة… معاه حظ',
    'صبرك ع الفكة، رضا',
    'اللي بيستنى البخت… البخت بيستناه',
    'حظك النهاردة أحسن من امبارح'
  ];

  function currentBuilding() {
    var list = BUILDINGS;
    if (state.selected) {
      var sel = null;
      for (var i = 0; i < list.length; i++) if (list[i].id === state.selected) sel = list[i];
      if (sel && state.buildings[sel.id] < sel.costs.length) return sel;
    }
    for (var j = 0; j < list.length; j++) {
      if (state.buildings[list[j].id] < list[j].costs.length) return list[j];
    }
    return null;
  }

  function mountDecor() {
    var decor = document.getElementById('decor');
    if (!decor) return;
    var items = [
      { art: 'minaret',  style: 'right:1%;top:-11%;width:12%;opacity:.5;' },
      { art: 'laundry',  style: 'right:6%;top:1%;width:50%;' },
      { art: 'bulb',     style: 'right:24%;top:4.5%;width:13%;' },
      { art: 'lampPost', style: 'left:-3%;top:7%;width:10%;' },
      { art: 'tree',     style: 'left:1%;top:9%;width:23%;' },
      { art: 'crates',   style: 'left:1%;top:23%;width:12%;' },
      { art: 'well',     style: 'right:2%;top:25%;width:29%;' },
      { art: 'cat',      style: 'left:14%;top:36%;width:7%;' },
      { art: 'stall',    style: 'left:0%;top:38%;width:35%;' },
      { art: 'cart',     style: 'left:38%;top:44%;width:32%;' },
      { art: 'donkey',   style: 'right:2%;top:44%;width:28%;' },
      { art: 'lampPost', style: 'right:-3%;top:58%;width:9%;' },
      { art: 'laundry',  style: 'left:1%;top:63%;width:46%;' },
      { art: 'pots',     style: 'right:16%;top:68%;width:11%;' },
      { art: 'crates',   style: 'right:3%;top:73%;width:11%;' },
      { art: 'cat',      style: 'left:6%;top:79%;width:6%;' },
      { art: 'bulb',     style: 'left:26%;top:85%;width:12%;' }
    ];
    decor.innerHTML = items.map(function (it) {
      return '<span style="' + it.style + '">' + ART.details[it.art] + '</span>';
    }).join('');
  }

  function mountPlots() {
    el.plots.innerHTML = '';
    plotEls = {};
    BUILDINGS.forEach(function (b) {
      var node = document.createElement('button');
      node.className = 'plot side-' + (b.side || 'right') + (b.size === 'far' ? ' far' : '');
      node.type = 'button';
      node.setAttribute('aria-label', b.name);
      var stage = state.buildings[b.id] || 0;
      node.innerHTML = '<div class="plot-art">' + ART.stage(b.art || b.id, stage) + '</div>' +
        '<span class="next-mark" aria-hidden="true"><b>ابنِ هنا</b><i></i></span>';
      node.dataset.stage = String(stage);
      node.addEventListener('click', function () {
        state.selected = b.id;
        save();
        paintPlots();
        renderBuildBar();
      });
      plotEls[b.id] = node;
      el.plots.appendChild(node);
    });
  }

  function paintPlots() {
    var cur = currentBuilding();
    var nextId = null;
    BUILDINGS.forEach(function (b) {
      if (!nextId && state.buildings[b.id] < b.costs.length) nextId = b.id;
    });
    BUILDINGS.forEach(function (b) {
      var node = plotEls[b.id];
      if (!node) return;
      var stage = state.buildings[b.id];
      var max = b.costs.length;
      if (node.dataset.stage !== String(stage)) {
        var art = node.querySelector('.plot-art');
        if (art) art.innerHTML = ART.stage(b.art || b.id, stage);
        node.dataset.stage = String(stage);
      }
      node.classList.toggle('is-building', stage > 0 && stage < max);
      node.classList.toggle('is-done', stage >= max);
      node.classList.toggle('selected', !!cur && cur.id === b.id);
      node.classList.toggle('next', b.id === nextId);
    });

    var done = 0;
    BUILDINGS.forEach(function (b) { if (state.buildings[b.id] >= b.costs.length) done++; });
    el.villageCount.textContent = done + ' / ' + BUILDINGS.length;
    el.vprogFill.style.width = (done / BUILDINGS.length * 100) + '%';
  }

  function renderBuildBar() {
    var b = currentBuilding();
    if (!b) {
      el.bbName.textContent = VILLAGE.name + ' كملت';
      el.bbMeta.textContent = 'القرية الجديدة جاية قريب';
      el.bbCost.textContent = '—';
      el.buildBtn.classList.add('locked');
      el.buildBtn.disabled = true;
      return;
    }
    var stage = state.buildings[b.id];
    var max = b.costs.length;
    var cost = b.costs[stage];
    el.bbName.textContent = b.name;
    el.bbMeta.textContent = 'مرحلة ' + (stage + 1) + ' من ' + max;
    el.bbCost.textContent = fmt(cost);
    var poor = state.coins < cost;
    el.buildBtn.classList.toggle('locked', poor);
    el.buildBtn.disabled = false;
  }

  /* ------------------------------ تأثيرات ------------------------------ */
  var toastTimer = null;
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.remove('show'); }, 1900);
  }

  function bump(node) {
    node.classList.remove('shake');
    void node.offsetWidth;
    node.classList.add('shake');
    setTimeout(function () { node.classList.remove('shake'); }, 420);
  }

  function flyCoins(count) {
    var from = el.reels.getBoundingClientRect();
    var to = el.coinChip.getBoundingClientRect();
    for (var i = 0; i < count; i++) {
      (function (i) {
        var d = document.createElement('div');
        d.className = 'fly-coin';
        d.innerHTML = COIN_SVG;
        var sx = from.left + from.width / 2 + rnd(-from.width * 0.35, from.width * 0.35);
        var sy = from.top + from.height / 2 + rnd(-18, 18);
        d.style.left = sx + 'px';
        d.style.top = sy + 'px';
        el.fx.appendChild(d);
        var dx = to.left + to.width / 2 - sx;
        var dy = to.top + to.height / 2 - sy;
        d.animate([
          { transform: 'translate(0,0) scale(.5)', opacity: 0 },
          { transform: 'translate(' + dx * 0.45 + 'px,' + (dy * 0.45 - 46) + 'px) scale(1.1)', opacity: 1, offset: 0.55 },
          { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.45)', opacity: 0 }
        ], { duration: 680 + Math.random() * 240, delay: i * 42, easing: 'cubic-bezier(.3,.7,.3,1)' }).finished
          .then(function () { d.remove(); }, function () { d.remove(); });
      })(i);
    }
  }

  function ringBurst() {
    for (var i = 0; i < 3; i++) {
      var b = document.createElement('div');
      b.className = 'burst';
      el.fx.appendChild(b);
      b.animate([
        { transform: 'translate(-50%,-50%) scale(.2)', opacity: 0.85 },
        { transform: 'translate(-50%,-50%) scale(' + (9 + i * 3) + ')', opacity: 0 }
      ], { duration: 700 + i * 180, easing: 'cubic-bezier(.2,.7,.3,1)' }).finished
        .then(function (n) { return function () { n.remove(); }; }(b), function (n) { return function () { n.remove(); }; }(b));
    }
  }

  function bigWin(amount) {
    var wrap = document.createElement('div');
    wrap.className = 'big-win';
    wrap.innerHTML = '<b>+' + fmt(amount) + '</b>';
    el.reels.appendChild(wrap);
    setTimeout(function () { wrap.remove(); }, 1400);
  }

  function puff(buildingId) {
    var node = plotEls[buildingId];
    if (!node) return;
    for (var i = 0; i < 5; i++) {
      var d = document.createElement('div');
      d.className = 'dust';
      d.style.left = (35 + Math.random() * 30) + '%';
      node.appendChild(d);
      d.animate([
        { transform: 'translate(-50%,0) scale(.4)', opacity: 0.75 },
        { transform: 'translate(' + rnd(-26, 26) + 'px,' + rnd(-26, -8) + 'px) scale(2.2)', opacity: 0 }
      ], { duration: 620 + Math.random() * 300, easing: 'ease-out' }).finished
        .then(function (n) { return function () { n.remove(); }; }(d), function (n) { return function () { n.remove(); }; }(d));
    }
    node.animate(
      [{ transform: 'translateY(0)' }, { transform: 'translateY(-4px)' }, { transform: 'translateY(0)' }],
      { duration: 320, easing: 'ease-out' }
    );
  }

  /* -------------------------------- اللف -------------------------------- */
  var busy = false;
  var hintTimer = null;
  var idleIdx = 0;

  function setIdleHint() {
    clearTimeout(hintTimer);
    el.hint.classList.remove('win', 'zero');
    hintTimer = setTimeout(function () {
      idleIdx = (idleIdx + 1) % IDLE_LINES.length;
      el.hint.textContent = IDLE_LINES[idleIdx];
    }, 6500);
  }

  function spin() {
    if (busy) return;
    if (state.spins <= 0) {
      toast('خلصت اللفات… استنى شوية أو ابنِ');
      bump(el.spinBtn);
      return;
    }
    busy = true;
    clearTimeout(hintTimer);
    el.hint.classList.remove('win', 'zero');
    el.hint.textContent = 'بتلف…';
    el.winSlot.classList.remove('show');

    state.spins--;
    state.spinsTotal++;
    if (!state.nextRefillAt) state.nextRefillAt = Date.now() + CFG.spin.refillSeconds * 1000;
    save();
    renderSpins();

    Array.prototype.forEach.call(document.querySelectorAll('.cell.hit'), function (c) { c.classList.remove('hit'); });

    var targets = [pickSymbol(), pickSymbol(), pickSymbol()];
    var jobs = reels.map(function (r, i) {
      return r.spinTo(targets[i].id, 900 + i * 240);
    });

    Promise.all(jobs).then(function () {
      resolve(targets);
    });
  }

  function resolve(targets) {
    var a = targets[0], b = targets[1], c = targets[2];
    var payout = 0;
    var triple = false;
    var sym = null;

    if (a.id === b.id && b.id === c.id) {
      sym = a; payout = a.three; triple = true;
    } else if (a.id === b.id || b.id === c.id || a.id === c.id) {
      sym = (a.id === b.id) ? a : (b.id === c.id ? b : a);
      payout = sym.two;
    }

    var pocket = false;
    if (payout === 0 && CFG.spin.basePayout > 0) { payout = CFG.spin.basePayout; pocket = true; }

    if (payout > 0) {
      state.coins += payout;
      save();
      renderCoins();
      renderBuildBar();
      flyCoins(triple ? 12 : (pocket ? 3 : 5));
      el.winSlot.textContent = '+' + fmt(payout) + ' عملة';
      el.winSlot.classList.add('show');

      if (triple) {
        el.hint.textContent = 'تلاتة ' + sym.label + '! البخت كان معاك';
        el.hint.classList.add('win');
        bigWin(payout);
        ringBurst();
        if (navigator.vibrate) navigator.vibrate([18, 40, 18]);
        var cells = document.querySelectorAll('.cell[data-sym="' + sym.id + '"]');
        var seen = 0;
        Array.prototype.forEach.call(cells, function (cell) {
          if (seen >= 3) return;
          if (cell.getBoundingClientRect().top > el.reels.getBoundingClientRect().bottom) return;
          cell.classList.add('hit');
          seen++;
        });
      } else if (pocket) {
        el.hint.textContent = 'فكة اللعبة — كمّل';
        el.hint.classList.add('win');
      } else {
        el.hint.textContent = 'اتنين ' + sym.label + ' — مكسب صغير';
        el.hint.classList.add('win');
      }
    }

    setTimeout(function () {
      busy = false;
      el.winSlot.classList.remove('show');
      setIdleHint();
    }, 900);
  }

  /* ------------------------------- البناء ------------------------------- */
  function build() {
    var b = currentBuilding();
    if (!b) { toast('الحارة كملت خلاص 👌'); return; }
    var stage = state.buildings[b.id];
    var max = b.costs.length;
    var cost = b.costs[stage];

    if (state.coins < cost) {
      toast('الفكة مش مكفية… لف شوية');
      bump(el.buildBtn);
      return;
    }

    state.coins -= cost;
    state.buildings[b.id] = stage + 1;
    var finished = state.buildings[b.id] >= max;

    renderCoins();
    paintPlots();
    renderBuildBar();
    puff(b.id);
    if (navigator.vibrate) navigator.vibrate(12);

    if (finished) {
      toast(COMPLETE_LINES[b.id] || 'المبنى خلص');
      ringBurst();
      var next = null;
      for (var i = 0; i < BUILDINGS.length; i++) {
        var x = BUILDINGS[i];
        if (state.buildings[x.id] < x.costs.length) { next = x; break; }
      }
      state.selected = next ? next.id : null;
      if (next) setTimeout(function () { scrollToBuilding(next.id); }, 420);
      paintPlots();
      renderBuildBar();
      save();
      if (!next) setTimeout(villageDone, 500);
    } else {
      toast(BUILD_LINES[Math.floor(Math.random() * BUILD_LINES.length)]);
      save();
    }
  }

  function villageDone() {
    if (state.villageDone) return;
    state.villageDone = true;
    save();
    var wrap = document.createElement('div');
    wrap.className = 'big-win';
    wrap.style.top = '34%';
    wrap.innerHTML = '<b>' + VILLAGE.name + ' اتملت 🎉</b>';
    el.plots.appendChild(wrap);
    ringBurst();
    toast('كل الستة مباني خلصت. الحارة بقت على حالها.');
  }

  /* ------------------------------- الشاشات ------------------------------ */
  function openSpin() {
    document.body.classList.add('mode-spin');
    if (el.spinScreen) el.spinScreen.setAttribute('aria-hidden', 'false');
    setTimeout(function () { try { el.spinBtn.focus({ preventScroll: true }); } catch (e) {} }, 340);
  }
  function closeSpin() {
    document.body.classList.remove('mode-spin');
    if (el.spinScreen) el.spinScreen.setAttribute('aria-hidden', 'true');
  }

  function scrollToBuilding(id) {
    var node = plotEls[id];
    if (!node || !el.villageScroll) return;
    var box = node.getBoundingClientRect();
    var frame = el.villageScroll.getBoundingClientRect();
    var top = el.villageScroll.scrollTop + (box.top - frame.top) - 96;
    el.villageScroll.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  /* ------------------------------- الواجهة ------------------------------ */
  function openHelp() {
    el.sheetNote.textContent = 'ملاحظة: ' + CFG.defaultsNotice;
    el.helpSheet.hidden = false;
  }
  function closeHelp() { el.helpSheet.hidden = true; }

  function init() {
    el.sheetNote.textContent = CFG.defaultsNotice;
    if (el.villageName) el.villageName.textContent = VILLAGE.name;
    if (!state.selected) { var first = currentBuilding(); state.selected = first ? first.id : null; }
    mountDecor();
    mountPlots();
    paintPlots();
    renderBuildBar();
    renderCoins(true);

    reels = Array.prototype.map.call(document.querySelectorAll('.reel'), function (n) { return new Reel(n); });
    reels.forEach(function (r) { r.measure(); });
    // وجوه مبدئية للبكرات
    ['tea', 'cat', 'coin'].forEach(function (id, i) { if (reels[i]) reels[i].showSymbol(id); });

    renderSpins();
    refillLoop();
    setInterval(refillLoop, 1000);

    el.spinBtn.addEventListener('click', spin);
    el.buildBtn.addEventListener('click', build);
    if (el.spinFab) el.spinFab.addEventListener('click', openSpin);
    if (el.ssBack) el.ssBack.addEventListener('click', closeSpin);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSpin(); });
    el.helpBtn.addEventListener('click', openHelp);
    el.helpClose.addEventListener('click', closeHelp);
    el.helpSheet.addEventListener('click', function (e) { if (e.target === el.helpSheet) closeHelp(); });

    var rt = null;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { reels.forEach(function (r) { r.measure(); }); }, 150);
    });

    setIdleHint();

    // لو الحارة خلصت قبل كده
    var all = BUILDINGS.every(function (b) { return state.buildings[b.id] >= b.costs.length; });
    if (all) el.villageCount.textContent = '6 / 6';

    // أول ما اللعبة تبقى جاهزة، شيل شاشة التحميل
    document.body.classList.add('ready');
  }

  /* -------------------------- أدوات للتجربة -------------------------- */
  window.__BAKHT = {
    get state() { return state; },
    config: CFG,
    setCoins: function (v) { state.coins = v; save(); renderCoins(true); renderBuildBar(); },
    setSpins: function (v) { state.spins = v; save(); renderSpins(); },
    setStage: function (id, n) { state.buildings[id] = n; save(); paintPlots(); renderBuildBar(); },
    select: function (id) { state.selected = id; paintPlots(); renderBuildBar(); },
    openSpin: openSpin,
    closeSpin: closeSpin,
    scrollTo: scrollToBuilding,
    stageArt: function (id, n) { return ART.stage(id, n); },
    setReels: function (ids) { ids.forEach(function (id, i) { if (reels[i]) reels[i].showSymbol(id); }); },
    setHint: function (t, kind) {
      el.hint.textContent = t;
      el.hint.classList.remove('win', 'zero');
      if (kind) el.hint.classList.add(kind);
      clearTimeout(hintTimer);
    },
    spin: spin,
    build: build,
    reset: function () { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} location.reload(); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
