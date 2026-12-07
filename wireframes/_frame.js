// Перемикач навігації продукту у вайрфреймах: вузька рейка (тільки іконки) ↔ широка (іконка з назвою).
// Вибір памʼятається між сторінками; без нього (приватне вікно) — вузька рейка.
(function () {
  var KEY = "wfNavWide";
  function apply(wide) {
    document.documentElement.classList.toggle("nav-wide", wide);
    var b = document.querySelector(".nav-toggle");
    if (!b) return;
    b.setAttribute("aria-expanded", String(wide));
    b.title = wide ? "Згорнути навігацію до іконок" : "Розгорнути навігацію з назвами";
  }
  var wide = false;
  try { wide = localStorage.getItem(KEY) === "1"; } catch (e) {}
  document.documentElement.classList.toggle("nav-wide", wide);
  document.addEventListener("DOMContentLoaded", function () {
    apply(wide);
    var b = document.querySelector(".nav-toggle");
    if (b) b.addEventListener("click", function () {
      wide = !document.documentElement.classList.contains("nav-wide");
      apply(wide);
      try { localStorage.setItem(KEY, wide ? "1" : "0"); } catch (e) {}
    });
  });
})();

// Згортання зон на Дошці (макет автора у Figma, 2026-12-03): шеврон біля дати згортає чотири зони над дошкою
// в тонкі смуги і розгортає назад. Згорнуті зони inert — їх не видно й читачам екрана. Вибір памʼятається між сторінками.
(function () {
  var KEY = "wfZonesCollapsed";
  var LABEL = { open: " — згорнути картки над дошкою", closed: " — розгорнути картки над дошкою" };
  document.addEventListener("DOMContentLoaded", function () {
    var b = document.querySelector(".today-toggle"), z = document.getElementById("board-zones");
    if (!b || !z) return;
    var hint = b.querySelector(".visually-hidden");
    function apply(collapsed) {
      z.classList.toggle("is-collapsed", collapsed);
      z.inert = collapsed;
      b.setAttribute("aria-expanded", String(!collapsed));
      if (hint) hint.textContent = collapsed ? LABEL.closed : LABEL.open;
    }
    var collapsed = false;
    try { collapsed = localStorage.getItem(KEY) === "1"; } catch (e) {}
    apply(collapsed);
    b.addEventListener("click", function () {
      collapsed = !z.classList.contains("is-collapsed");
      apply(collapsed);
      try { localStorage.setItem(KEY, collapsed ? "1" : "0"); } catch (e) {}
    });
  });
})();

// Пошук на Дошці (макет автора у Figma, 2026-12-03): кругла кнопка розкривається в поле до дати; поле на льоту
// ховає картки, у яких немає запиту (назва, група, теги, примітки). Esc або порожнє поле після виходу — згорнути.
(function () {
  var MSG = { found: "Знайдено карток: ", none: "Нічого не знайдено — спробуй інше слово" };
  document.addEventListener("DOMContentLoaded", function () {
    var box = document.querySelector(".search"), btn = box && box.querySelector(".search-btn"), input = box && box.querySelector(".search-input");
    var status = document.getElementById("board-search-status");
    if (!btn || !input) return;
    var cards = Array.prototype.slice.call(document.querySelectorAll(".kanban .card"));
    var empty = document.createElement("p");
    empty.className = "search-empty"; empty.textContent = MSG.none; empty.hidden = true;
    var kb = document.querySelector(".kanban"); if (kb) kb.parentNode.insertBefore(empty, kb);
    function norm(t) { return t.toLowerCase().replace(/\s+/g, " ").trim(); }
    // число в заголовку колонки показує, скільки карток знайдено в ній; без запиту — як було
    var counts = Array.prototype.slice.call(document.querySelectorAll(".kanban h3 .muted")).map(function (m) { return { m: m, col: m.closest("h3").parentNode, was: m.textContent }; });
    function filter() {
      var q = norm(input.value), n = 0;
      cards.forEach(function (c) { var hit = !q || norm(c.textContent).indexOf(q) !== -1; c.classList.toggle("is-search-miss", !hit); if (hit) n++; });
      counts.forEach(function (k) { k.m.textContent = q ? String(k.col.querySelectorAll(":scope > .card:not(.is-search-miss)").length) : k.was; });
      empty.hidden = !q || n > 0;
      if (status) status.textContent = q ? (n ? MSG.found + n : MSG.none) : "";
    }
    function open(on) {
      box.classList.toggle("is-open", on);
      input.hidden = !on;
      btn.setAttribute("aria-expanded", String(on));
      if (on) input.focus();
      else { input.value = ""; filter(); }
    }
    btn.addEventListener("click", function () {
      if (!box.classList.contains("is-open")) open(true);
      else if (!input.value) { open(false); btn.focus(); }
      else input.focus();
    });
    input.addEventListener("input", filter);
    input.addEventListener("keydown", function (e) { if (e.key === "Escape") { open(false); btn.focus(); } });
    input.addEventListener("blur", function () { setTimeout(function () { if (!input.value && !box.contains(document.activeElement)) open(false); }, 0); });
  });
})();

// Таймер-віджет на Дошці: ▶ запускає відлік на цій же сторінці, ще раз — пауза. Лише для вайрфрейму.
(function () {
  function fmt(s) { var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return h + ":" + String(m).padStart(2, "0") + ":" + String(x).padStart(2, "0"); }
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".timer-widget").forEach(function (w) {
      var btn = w.querySelector(".tw-play"), clock = w.querySelector(".tw-clock"), status = w.querySelector(".tw-status");
      if (!btn || btn.disabled || !clock || w.querySelector("#timer-task")) return; // таймер Дошки веде окремий блок нижче
      var sec = (clock.textContent.split(":").reduce(function (a, x) { return a * 60 + (parseInt(x, 10) || 0); }, 0)), id = null; // відлік продовжується з уже відпрацьованого
      btn.addEventListener("click", function () {
        var run = btn.getAttribute("aria-pressed") !== "true";
        btn.setAttribute("aria-pressed", String(run));
        btn.setAttribute("aria-label", run ? "Пауза" : "Продовжити таймер");
        btn.title = btn.getAttribute("aria-label");
        w.classList.toggle("is-running", run);
        status.textContent = run ? "іде" : "на паузі";
        if (run) id = setInterval(function () { sec++; clock.textContent = fmt(sec); }, 1000);
        else { clearInterval(id); id = null; }
      });
    });
  });
})();

// Панель приладів на Дошці (рішення автора 2026-11-30): діаграми на даних задач із вайрфрейму (Дошка, Підсумок дня,
// Гаманець XP). Ні на що не впливає: клік лише підсвічує стовпець чи рядок. Сірий вайрфрейм; форми — за референсами автора.
(function () {
  var H = 130;
  // Дані з вайрфрейму: картки Дошки, «Сьогодні» (2 закрито · 1:50 · +45 XP), гаманець (зароблено всього 1 180 XP).
  var DATA = {
    week: { d: ["Ср", "Чт", "Пт", "Сб", "Нд", "Пн", "Вт"], h: [5.4, 6.1, 4.3, 0.5, 0, 6.2, 1.8] },          // години роботи; Вт — сьогодні
    groups: { n: ["Genesis", "Monolead", "Особисте"], xp: [310, 105, 5], cnt: [5, 4, 1] },                // XP задач на Дошці
    xpDays: [35, 50, 20, 45, 60, 0, 10, 40, 55, 30, 65, 25, 50, 45],                                       // XP за останні 14 днів; останній — сьогодні
    months: { m: ["Чер", "Лип", "Сер", "Вер", "Жов", "Лис"], xp: [90, 160, 210, 240, 300, 180], done: [4, 7, 9, 10, 12, 6] },  // разом 1 180 XP
    trends: [
      { n: "Genesis", share: 74, v: [20, 40, 30, 60, 30, 0, 0, 40, 30, 20, 60, 30] },
      { n: "Monolead", share: 25, v: [10, 10, 0, 0, 30, 0, 10, 0, 25, 10, 5, 15] },
      { n: "Особисте", share: 1, v: [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] }
    ],
    status: { s: ["Задачі", "В роботі", "На ревʼю", "Апрув"], g: [60, 100, 120, 30], m: [60, 10, 20, 15], o: [5, 0, 0, 0] }
  };
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function smooth(p) {
    var d = "M" + p[0][0].toFixed(1) + "," + p[0][1].toFixed(1);
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += " C" + (b[0] + (c[0] - a[0]) / 6).toFixed(1) + "," + (b[1] + (c[1] - a[1]) / 6).toFixed(1) + " " +
        (c[0] - (e[0] - b[0]) / 6).toFixed(1) + "," + (c[1] - (e[1] - b[1]) / 6).toFixed(1) + " " + c[0].toFixed(1) + "," + c[1].toFixed(1);
    }
    return d;
  }
  function hm(h) { var m = Math.round(h * 60); return Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0"); }
  var DEFS = '<defs><pattern id="toy-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="t-hatch-bg" width="5" height="5" fill="currentColor"/><line class="t-hatch-line" x1="0" y1="0" x2="0" y2="5" stroke="currentColor" stroke-width="2"/></pattern></defs>';
  function svg(W, inner, label) { return '<svg class="toy-svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + label + '">' + DEFS + inner + '</svg>'; }
  function head(title, big, sub) { return '<div class="toy-kpi"><p><b class="toy-big">' + big + '</b> <span class="toy-sub">' + sub + '</span></p></div>'; }
  function cols(W, n, pad) { pad = pad || 8; var step = (W - pad * 2) / n; return function (i) { return pad + step * i + step / 2; }; }

  var CH = {
    week: { tab: "Тиждень", title: "Робочий час, 7 днів", sel: 6, draw: function (W, s) {
      var D = DATA.week, cx = cols(W, 7), base = 98, o = "", max = 7;
      var avg = sum(D.h) / 7, ay = base - avg / max * 80;
      o += '<line class="t-avg" x1="4" x2="' + (W - 4) + '" y1="' + ay + '" y2="' + ay + '" stroke="currentColor" stroke-dasharray="3 4"/>';
      D.h.forEach(function (v, i) {
        var x = cx(i), top = base - Math.max(v, 0.3) / max * 80, on = i === s.sel, wk = i === 3 || i === 4;
        o += '<g class="toy-hit" data-i="' + i + '"><rect x="' + (x - 18) + '" y="0" width="36" height="' + H + '" fill="transparent"/>' +
          '<rect class="t-bar' + (on ? " t-on" : wk ? " t-soft" : "") + '" x="' + (x - 4) + '" y="' + top + '" width="8" height="' + (base - top) + '" rx="4" fill="' + (on ? "currentColor" : wk ? "currentColor" : "currentColor") + '"/>' +
          '<circle class="t-dot' + (wk && !on ? " t-soft" : "") + '" cx="' + x + '" cy="108" r="2.5" fill="' + (wk && !on ? "currentColor" : "currentColor") + '"/>' +
          '<text x="' + x + '" y="126" text-anchor="middle" class="toy-ax' + (on ? " on" : "") + '">' + D.d[i] + '</text></g>';
        if (on) o += '<rect class="t-badge-bg" x="' + (x - 24) + '" y="' + Math.max(0, top - 22) + '" width="48" height="16" rx="8" fill="currentColor"/><text x="' + x + '" y="' + (Math.max(0, top - 22) + 11.5) + '" text-anchor="middle" class="toy-badge">' + hm(v) + '</text>';
      });
      return head("Робочий час, 7 днів", hm(sum(D.h)), (s.sel === 6 ? "сьогодні " : D.d[s.sel] + " — ") + hm(D.h[s.sel]) + " · пунктир — середнє") + svg(W, o, "Години роботи за 7 днів");
    } },
    groups: { tab: "Групи", title: "XP задач на Дошці", sel: 0, draw: function (W, s) {
      var D = DATA.groups, n = 3, gap = 10, bw = (W - 8 - gap * (n - 1)) / n, max = Math.max.apply(null, D.xp), o = "";
      D.xp.forEach(function (v, i) {
        var x = 4 + i * (bw + gap), h = 12 + v / max * 62, y = 92 - h, on = i === s.sel;
        o += '<g class="toy-hit" data-i="' + i + '"><rect class="t-bar t-g' + i + (on ? " t-on" : "") + '" x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="12" fill="' + (on ? "currentColor" : i === 1 ? "currentColor" : "currentColor") + '"/>' +
          '<text x="' + (x + bw / 2) + '" y="' + (y - 6) + '" text-anchor="middle" class="toy-val' + (on ? " on" : "") + '">' + v + ' XP</text>' +
          '<rect class="t-pill-bg' + (on ? " t-on" : "") + '" x="' + x + '" y="102" width="' + bw + '" height="24" rx="12" fill="' + (on ? "currentColor" : "currentColor") + '" stroke="currentColor"/>' +
          '<text x="' + (x + bw / 2) + '" y="118" text-anchor="middle" class="toy-pill' + (on ? " on" : "") + '">' + D.n[i] + '</text></g>';
      });
      return head("XP задач на Дошці", sum(D.xp) + " XP", D.n[s.sel] + " — " + D.cnt[s.sel] + " задач, " + D.xp[s.sel] + " XP") + svg(W, o, "XP задач за групами");
    } },
    wave: { tab: "XP за днями", title: "XP за 14 днів", sel: 13, draw: function (W, s) {
      var v = DATA.xpDays, n = v.length, step = (W - 16) / (n - 1), p = v.map(function (x, i) { return [8 + i * step, 100 - x * 1.3]; });
      var d = smooth(p), sx = p[s.sel][0], sy = p[s.sel][1];
      var o = '<clipPath id="toy-clip"><rect x="0" y="0" width="' + sx + '" height="' + H + '"/></clipPath>' +
        '<path class="t-line-muted" d="' + d + '" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
        '<path class="t-line" d="' + d + '" fill="none" stroke="currentColor" stroke-width="2" clip-path="url(#toy-clip)"/>' +
        '<line class="t-marker" x1="' + sx + '" x2="' + sx + '" y1="' + sy + '" y2="110" stroke="currentColor" stroke-dasharray="2 3"/>' +
        '<circle class="t-dot t-on" cx="' + sx + '" cy="' + sy + '" r="4" fill="currentColor"/>';
      [0, 7, 13].forEach(function (i) { o += '<text x="' + p[i][0] + '" y="126" text-anchor="' + (i === 0 ? "start" : i === 13 ? "end" : "middle") + '" class="toy-ax">' + (i === 13 ? "сьогодні" : (13 - i) + " дн. тому") + '</text>'; });
      o += '<rect class="toy-scrub" x="0" y="0" width="' + W + '" height="' + H + '" fill="transparent"/>';
      var nz = v.filter(function (x) { return x > 0; });
      return '<div class="toy-kpi toy-trio"><p class="toy-sub toy-note">маркер: ' + (s.sel === 13 ? "сьогодні" : (13 - s.sel) + " дн. тому") + ' — ' + v[s.sel] + ' XP</p><p><b>' + Math.round(sum(v) / n) + ' XP</b><span>у середньому</span></p><p><b>' + Math.min.apply(null, nz) + ' XP</b><span>мінімум</span></p><p><b>' + Math.max.apply(null, v) + ' XP</b><span>максимум</span></p></div>' + svg(W, o, "XP за останні 14 днів");
    } },
    months: { tab: "Місяці", title: "XP за місяцями", sel: 5, draw: function (W, s) {
      var D = DATA.months, n = D.m.length, cx = cols(W, n, 4), bw = Math.min(30, (W - 8) / n - 10), o = "";
      D.xp.forEach(function (v, i) {
        var x = cx(i) - bw / 2, on = i === s.sel, h = 16 + v / 300 * 90, y = 112 - h;
        o += '<g class="toy-hit" data-i="' + i + '">' + (i === 5 ? '<rect class="t-current" x="' + x + '" y="6" width="' + bw + '" height="106" rx="' + bw / 2 + '" fill="none" stroke="currentColor" stroke-dasharray="4 3"/>' : "") +
          '<rect class="t-bar t-soft' + (on ? " t-on" : "") + '" x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="' + bw / 2 + '" fill="' + (on ? "currentColor" : "currentColor") + '"/>' +
          '<text x="' + cx(i) + '" y="126" text-anchor="middle" class="toy-ax' + (on ? " on" : "") + '">' + D.m[i] + '</text></g>';
      });
      var p = D.done.map(function (v, i) { return [cx(i), 104 - v * 7]; });
      o += '<path class="t-line" d="' + smooth(p) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
      return head("XP за місяцями", D.xp[s.sel] + " XP", D.m[s.sel] + " · " + D.done[s.sel] + " задач закрито" + (s.sel === 5 ? " · місяць триває (пунктир)" : "") + " · лінія — кількість задач") + svg(W, o, "XP і закриті задачі за місяцями");
    } },
    trends: { tab: "Тренди", title: "Тренди груп", sel: 0, draw: function (W, s) {
      var o = "", rh = 42, sw = Math.max(120, W * 0.5), x0 = W - sw - 4;
      DATA.trends.forEach(function (row, k) {
        var y0 = k * rh + 2, on = k === s.sel, mx = 60, step = sw / (row.v.length - 1);
        var p = row.v.map(function (v, i) { return [x0 + i * step, y0 + rh - 6 - v / mx * (rh - 12)]; });
        o += '<g class="toy-hit" data-i="' + k + '"><rect x="0" y="' + y0 + '" width="' + W + '" height="' + rh + '" fill="transparent"/>' +
          (k ? '<line class="t-grid" x1="0" x2="' + W + '" y1="' + y0 + '" y2="' + y0 + '" stroke="currentColor"/>' : "") +
          '<text x="2" y="' + (y0 + 18) + '" class="toy-row' + (on ? " on" : "") + '">' + row.n + '</text>' +
          '<text x="2" y="' + (y0 + 33) + '" class="toy-ax">' + row.share + '% XP за 12 днів</text>' +
          '<path class="t-area t-g' + k + (on ? " t-on" : "") + '" d="' + smooth(p) + ' L' + (x0 + sw) + ',' + (y0 + rh - 4) + ' L' + x0 + ',' + (y0 + rh - 4) + ' Z" fill="' + (on ? "currentColor" : "currentColor") + '"/>' +
          '<path class="t-trend' + (on ? " t-on" : "") + '" d="' + smooth(p) + '" fill="none" stroke="' + (on ? "currentColor" : "currentColor") + '" stroke-width="1.5"/></g>';
      });
      var r = DATA.trends[s.sel];
      return head("Тренди груп", r.share + "%", r.n + " — частка XP за 12 днів") + svg(W, o, "Мініграфіки XP за групами");
    } },
    stack: { tab: "Статуси", title: "XP за статусами", sel: 2, draw: function (W, s) {
      var D = DATA.status, n = 4, cx = cols(W, n, 30), bw = Math.min(46, (W - 40) / n - 16), k = 0.62, o = "", i;
      for (i = 0; i <= 3; i++) { var gy = 108 - i * 50 * k; o += '<line class="t-grid" x1="28" x2="' + (W - 2) + '" y1="' + gy + '" y2="' + gy + '" stroke="currentColor" stroke-dasharray="3 4"/><text x="0" y="' + (gy + 4) + '" class="toy-ax">' + (i * 50) + '</text>'; }
      D.s.forEach(function (name, j) {
        var x = cx(j) - bw / 2, on = j === s.sel, g = D.g[j] * k, m = D.m[j] * k, ob = D.o[j] * k;
        var yg = 108 - g, ym = yg - m, yo = ym - ob;
        o += '<g class="toy-hit" data-i="' + j + '">' +
          (ob ? '<rect class="t-seg t-g2" x="' + x + '" y="' + yo + '" width="' + bw + '" height="' + (ob + 4) + '" rx="4" fill="currentColor" stroke="currentColor"/>' : "") +
          (m ? '<rect class="t-seg t-g1" x="' + x + '" y="' + ym + '" width="' + bw + '" height="' + (m + 6) + '" rx="5" fill="url(#toy-hatch)"/>' : "") +
          '<rect class="t-seg t-g0' + (on ? " t-on" : "") + '" x="' + x + '" y="' + yg + '" width="' + bw + '" height="' + g + '" rx="5" fill="' + (on ? "currentColor" : "currentColor") + '"' + (on ? ' stroke="currentColor"' : "") + '/>' +
          '<text x="' + cx(j) + '" y="126" text-anchor="middle" class="toy-ax' + (on ? " on" : "") + '">' + name + '</text></g>';
      });
      var t = D.g[s.sel] + D.m[s.sel] + D.o[s.sel];
      return head("XP за статусами", t + " XP", D.s[s.sel] + " · Genesis " + D.g[s.sel] + " (суцільне) · Monolead " + D.m[s.sel] + " (штрих)" + (D.o[s.sel] ? " · Особисте " + D.o[s.sel] : "")) + svg(W, o, "XP за статусами і групами");
    } }
  };
  var ORDER = ["week", "groups", "wave", "months", "trends", "stack"];

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-toy]").forEach(function (root) {
      var tabs = root.querySelector(".toy-tabs"), stage = root.querySelector(".toy-stage"), h2 = root.querySelector(".toy-head h2"), cur = "week", st = {};
      ORDER.forEach(function (k) { st[k] = { sel: CH[k].sel }; });
      tabs.innerHTML = ORDER.map(function (k) { return '<button type="button" class="chip" role="tab" data-tab="' + k + '">' + CH[k].tab + "</button>"; }).join("");
      function draw() {
        var W = Math.max(240, Math.floor(stage.clientWidth));
        stage.innerHTML = CH[cur].draw(W, st[cur]);
        if (h2) h2.textContent = CH[cur].title;   // назва секції — вибрана діаграма (рішення автора 2026-11-30)
        tabs.querySelectorAll("[data-tab]").forEach(function (b) { var on = b.dataset.tab === cur; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; });
      }
      tabs.addEventListener("click", function (e) { var b = e.target.closest("[data-tab]"); if (!b) return; cur = b.dataset.tab; draw(); });
      // Вкладки з клавіатури: Tab заходить один раз, далі ← → Home End (патерн ARIA Tabs)
      tabs.addEventListener("keydown", function (e) {
        var i = ORDER.indexOf(cur), n = ORDER.length, j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key];
        if (j === undefined) return;
        e.preventDefault(); cur = ORDER[(j + n) % n]; draw();
        tabs.querySelector('[data-tab="' + cur + '"]').focus();
      });
      stage.addEventListener("click", function (e) {
        var s = st[cur], hit = e.target.closest(".toy-hit");
        if (hit) { s.sel = +hit.dataset.i; draw(); return; }
        var sv = stage.querySelector("svg");
        if (e.target.closest(".toy-scrub") && sv && cur === "wave") {
          var bx = sv.getBoundingClientRect(), n = DATA.xpDays.length;
          s.sel = Math.max(0, Math.min(n - 1, Math.round((e.clientX - bx.left - 8) / ((bx.width - 16) / (n - 1)))));
          draw();
        }
      });
      if (window.ResizeObserver) { var lw = 0; new ResizeObserver(function () { var w = Math.floor(stage.clientWidth); if (Math.abs(w - lw) > 4) { lw = w; draw(); } }).observe(stage); }
      draw();
    });
  });
})();

/* Сповіщення (2026-12-03): «×» закриває плашку; клік по ній — перехід за посиланням. */
(function () {
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".toast-close");
    if (!b) return;
    var t = b.closest(".toast"); if (t) t.remove();
  });
})();

/* Підсвітка за якорем (2026-12-03): board.html#sync — на секунду обводить потрібну картку чи зону.
   Стани, що стосуються однієї картки, живуть на базовій Дошці; user-flows веде сюди з якорем. */
(function () {
  function flash() {
    var id = decodeURIComponent(location.hash.slice(1)); if (!id) return;
    var el = document.getElementById(id); if (!el) return;
    el.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    el.classList.remove("is-flash"); void el.offsetWidth; el.classList.add("is-flash");
    setTimeout(function () { el.classList.remove("is-flash"); }, 2600);
  }
  window.addEventListener("hashchange", flash);
  document.addEventListener("DOMContentLoaded", function () { setTimeout(flash, 300); });
})();

/* Перетягування карток (2026-12-03): картка справді переїжджає в іншу колонку, лічильники оновлюються,
   внизу «Перенесено в «…» · Скасувати». Клавіатура: кнопка «В роботу» на картці лишається. */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var board = document.querySelector(".kanban"); if (!board) return;
    var cols = board.querySelectorAll(":scope > section"), dragged = null, from = null, next = null, bar = null, timer = null;
    function count() { cols.forEach(function (c) { var m = c.querySelector("h3 .muted"); if (m) m.textContent = c.querySelectorAll(":scope > .card:not(.is-search-miss)").length; }); }
    function name(c) { var h = c.querySelector("h3"); return h ? h.firstChild.textContent.trim() : ""; }
    function snack(text, undo) {
      if (bar) bar.remove(); clearTimeout(timer);
      bar = document.createElement("div"); bar.className = "snackbar"; bar.setAttribute("role", "status");
      var t = document.createElement("span"); t.textContent = text; bar.appendChild(t);
      if (undo) { var b = document.createElement("button"); b.type = "button"; b.textContent = "Скасувати"; b.onclick = undo; bar.appendChild(b); }
      document.body.appendChild(bar);
      timer = setTimeout(function () { if (bar) { bar.remove(); bar = null; } }, 5000);
    }
    board.querySelectorAll(".card").forEach(function (card) {
      card.setAttribute("draggable", "true");
      card.addEventListener("dragstart", function (e) { dragged = card; from = card.parentNode; next = card.nextSibling; card.classList.add("is-dragging"); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", ""); });
      card.addEventListener("dragend", function () { card.classList.remove("is-dragging"); cols.forEach(function (c) { c.classList.remove("is-drop"); }); });
    });
    cols.forEach(function (col) {
      col.addEventListener("dragover", function (e) { if (!dragged) return; e.preventDefault(); col.classList.add("is-drop"); });
      col.addEventListener("dragleave", function (e) { if (!col.contains(e.relatedTarget)) col.classList.remove("is-drop"); });
      col.addEventListener("drop", function (e) {
        e.preventDefault(); col.classList.remove("is-drop"); if (!dragged || col === from) return;
        var card = dragged, src = from, after = next; col.appendChild(card); count();
        card.classList.remove("is-flash"); void card.offsetWidth; card.classList.add("is-flash");
        snack("Перенесено в «" + name(col) + "»", function () { src.insertBefore(card, after && after.parentNode === src ? after : null); count(); snack("Переміщення скасовано"); });
        dragged = null;
      });
    });
  });
})();

// Фільтр груп у шапці (Дошка, Підсумок дня), з анімацією перемикання: вибрано завжди одне — «Усі» або одна група.
// Група ховає картки й рядки інших груп і перераховує число в заголовках колонок канбана.
(function () {
  function groupOf(el) {
    if (el.matches("[data-group]")) return el.getAttribute("data-group");
    var t = el.querySelector(".tag[data-group]");
    return t ? t.getAttribute("data-group") : null;
  }
  function apply(root, g) {
    root.querySelectorAll("article.card[data-group], tbody tr").forEach(function (el) {
      var own = groupOf(el);
      if (own === null) return;
      el.hidden = !!g && own !== g;
    });
    root.querySelectorAll(".kanban h3 > .muted").forEach(function (n) {
      var col = n.closest("h3").parentElement;
      n.textContent = col.querySelectorAll("article.card:not([hidden])").length;
    });
  }
  // Анімація перемикання — Kit.chipSlider (design-system/kit.js).
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll('.app-header [role="group"]').forEach(function (bar) {
      var chips = bar.querySelectorAll(".chip[aria-pressed]");
      if (!chips.length) return;
      var root = bar.closest(".app-body") || document;
      if (window.Kit) Kit.chipSlider(bar);
      chips.forEach(function (chip) {
        chip.addEventListener("click", function () { apply(root, chip.getAttribute("data-group")); });
      });
    });
  });
})();

/* Таймер на Дошці (рішення автора 2026-12-07): час тримається за задачею.
   ▶ — іде, ще раз — пауза; час задачі зберігається. Перемкнув задачу — час попередньої збережено, а коли таймер ішов,
   він іде далі вже на новій. Повернувся — видно вже відпрацьоване. Окремого «закінчити» немає: задача закінчена,
   коли її перенесено в «На ревʼю».
   У списку — задачі з «В роботі» і «Задачі»; запуск на задачі з «Задачі» сам переносить картку в «В роботі».
   На картці замість приблизного часу — відпрацьований: «0:42 з ~5 год». */
(function () {
  var NAMES = { genesis: "Genesis", monolead: "Monolead", personal: "Особисте" };
  var SEED = { "Іконки для мобільного меню": 2530, "Допомогти програмісту з експортом SVG": 1080 }; // уже відпрацьоване у вайрфреймі
  function fmt(s) { var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return h + ":" + String(m).padStart(2, "0") + ":" + String(x).padStart(2, "0"); }
  function short(s) { var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h + ":" + String(m).padStart(2, "0"); }
  document.addEventListener("DOMContentLoaded", function () {
    var sel = document.getElementById("timer-task"), board = document.querySelector(".kanban");
    if (!sel || !board) return;
    var w = sel.closest(".timer-widget"), sub = w.querySelector(".tw-sub"), ico = w.querySelector(".tw-ico"), clock = w.querySelector(".tw-clock");
    var btn = w.querySelector(".tw-play"), status = w.querySelector(".tw-status"), idle = status ? status.textContent : "";
    var note = w.querySelector(".tw-note"), count = note && note.querySelector(".tw-count"), firstName = sel.value, firstCount = count && count.textContent;
    var cols = Array.prototype.slice.call(board.querySelectorAll(":scope > section")), todo = cols[0], doing = cols[1];
    var tasks = {}, current = null, running = false, id = null, bar = null, barT = null;

    function title(c) { var t = c.querySelector("h3, h4"); return t ? t.textContent.trim() : ""; }
    function estTag(c) { return Array.prototype.filter.call(c.querySelectorAll(".meta .tag"), function (x) { return /^~/.test(x.textContent.trim()) || x.hasAttribute("data-est"); })[0]; }
    function paintCard(t) {
      var tag = estTag(t.card); if (!tag) return;
      if (!tag.hasAttribute("data-est")) tag.setAttribute("data-est", tag.textContent.trim());
      var est = tag.getAttribute("data-est");
      var has = t.sec >= 60; // на картці — з першої хвилини
      tag.textContent = has ? short(t.sec) + " з " + est : est;
      tag.classList.toggle("tag-time", has);
      tag.title = has ? "Відпрацьовано " + short(t.sec) + " з приблизних " + est.replace("~", "") : "";
    }
    function counts() { cols.forEach(function (c) { var m = c.querySelector("h3 .muted"); if (m) m.textContent = c.querySelectorAll(":scope > .card:not(.is-search-miss)").length; }); }
    function snack(text) {
      if (bar) bar.remove(); clearTimeout(barT);
      bar = document.createElement("div"); bar.className = "snackbar"; bar.setAttribute("role", "status"); bar.textContent = text;
      document.body.appendChild(bar);
      barT = setTimeout(function () { if (bar) { bar.remove(); bar = null; } }, 4000);
    }
    function build() {
      var keep = sel.value || firstName;
      sel.innerHTML = "";
      [doing, todo].forEach(function (col) {
        if (!col) return;
        var cards = col.querySelectorAll(":scope > .card"); if (!cards.length) return;
        var og = document.createElement("optgroup"); og.label = col.querySelector("h3").firstChild.textContent.trim();
        cards.forEach(function (c) {
          var name = title(c); if (!name) return;
          if (!tasks[name]) {
            var tag = estTag(c), xp = (c.querySelector(".xp") || {}).textContent || "";
            tasks[name] = { card: c, g: c.getAttribute("data-group"), sec: SEED[name] || 0, sub: [NAMES[c.getAttribute("data-group")] || "", xp.trim(), tag ? tag.textContent.trim() : ""].filter(Boolean).join(" · ") };
            paintCard(tasks[name]);
          }
          var o = document.createElement("option"); o.textContent = name; if (name === keep) o.selected = true;
          og.appendChild(o);
        });
        sel.appendChild(og);
      });
    }
    function show() {
      var t = tasks[sel.value]; if (!t) return;
      current = t;
      if (sub) sub.textContent = t.sub;
      if (ico) ico.setAttribute("data-group", t.g);
      clock.textContent = fmt(t.sec);
      var own = sel.value === firstName;
      if (note) { note.classList.toggle("is-empty", !own); if (count) count.textContent = own ? firstCount : "Чекліст — у задачі"; }
    }
    /* задача з «Задачі» → в «В роботі»: картка переїжджає нагору колонки, кнопка «В роботу» зникає */
    function toDoing(t) {
      if (!doing || t.card.parentNode !== todo) return;
      var go = t.card.querySelector('a.btn[aria-label^="В роботу"]'); if (go) go.remove();
      var first = doing.querySelector(":scope > .card");
      doing.insertBefore(t.card, first || null);
      t.card.classList.remove("is-moved"); void t.card.offsetWidth; t.card.classList.add("is-moved");
      counts(); build();
      snack("«" + title(t.card) + "» — у «В роботі», таймер іде");
    }
    function setRun(v) {
      running = v;
      btn.setAttribute("aria-pressed", String(v));
      btn.setAttribute("aria-label", v ? "Пауза" : "Продовжити таймер");
      btn.title = btn.getAttribute("aria-label");
      w.classList.toggle("is-running", v);
      if (status) status.textContent = v ? "іде" : (current && current.sec ? "на паузі" : idle);
      clearInterval(id); id = null;
      if (v) id = setInterval(function () { current.sec++; clock.textContent = fmt(current.sec); if (current.sec % 60 === 0) paintCard(current); }, 1000);
      if (current) paintCard(current);
    }
    build(); show();
    if (status && current) status.textContent = idle;
    btn.addEventListener("click", function () {
      if (!current) return;
      var v = !running;
      setRun(v);
      if (v) toDoing(current);
    });
    sel.addEventListener("change", function () {
      if (current) paintCard(current);            // час попередньої задачі збережено
      var wasRunning = running;
      show();
      if (wasRunning) { setRun(true); toDoing(current); }
      else if (status) status.textContent = current.sec ? "на паузі" : idle;
    });
  });
})();
