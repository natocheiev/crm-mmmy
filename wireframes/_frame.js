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

// Таймер-віджет на Дошці: ▶ запускає відлік на цій же сторінці, ще раз — пауза. Лише для вайрфрейму.
(function () {
  function fmt(s) { var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return h + ":" + String(m).padStart(2, "0") + ":" + String(x).padStart(2, "0"); }
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".timer-widget").forEach(function (w) {
      var btn = w.querySelector(".tw-play"), clock = w.querySelector(".tw-clock"), status = w.querySelector(".tw-status");
      if (!btn || btn.disabled || !clock) return;
      var sec = 0, id = null;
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

// Панель-іграшка на Дошці (рішення автора 2026-11-30): кілька видів діаграм на випадкових даних, без задачі —
// поклацати, коли нудно. Сірий вайрфрейм; форми за референсами автора (тижневі пігулки, блоки-порівняння, хвиля,
// місяці з кривою, звукова доріжка, тренди, стос із штрихуванням).
(function () {
  var W = 360, H = 180;
  function r(min, max) { return Math.round(min + Math.random() * (max - min)); }
  function arr(n, min, max) { var a = []; for (var i = 0; i < n; i++) a.push(r(min, max)); return a; }
  function smooth(p) {
    var d = "M" + p[0][0] + "," + p[0][1];
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += " C" + (b[0] + (c[0] - a[0]) / 6).toFixed(1) + "," + (b[1] + (c[1] - a[1]) / 6).toFixed(1) + " " +
        (c[0] - (e[0] - b[0]) / 6).toFixed(1) + "," + (c[1] - (e[1] - b[1]) / 6).toFixed(1) + " " + c[0] + "," + c[1];
    }
    return d;
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
  var DEFS = '<defs><pattern id="toy-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#e2e2e2"/><line x1="0" y1="0" x2="0" y2="6" stroke="#9a9a9a" stroke-width="2.4"/></pattern></defs>';
  function svg(inner, label) { return '<svg class="toy-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + label + '">' + DEFS + inner + '</svg>'; }
  function head(title, big, sub) { return '<div class="toy-kpi"><p class="toy-title">' + title + '</p><p><b class="toy-big">' + big + '</b> <span class="toy-sub">' + sub + '</span></p></div>'; }

  var CH = {
    week: {
      tab: "Тиждень",
      gen: function () { return { v: [r(0, 15)].concat(arr(5, 20, 60), [r(0, 15)]), sel: 4 }; },
      draw: function (s) {
        var days = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"], base = 138, o = "";
        var avg = s.v.reduce(function (a, b) { return a + b; }, 0) / 7, ay = base - avg / 60 * 100;
        o += '<line x1="12" x2="348" y1="' + ay + '" y2="' + ay + '" stroke="#bbb" stroke-dasharray="3 4"/>';
        s.v.forEach(function (v, i) {
          var x = 30 + i * 50, top = base - Math.max(v, 4) / 60 * 100, on = i === s.sel, wk = i > 4;
          o += '<g class="toy-hit" data-i="' + i + '"><rect x="' + (x - 20) + '" y="10" width="40" height="170" fill="transparent"/>' +
            '<rect x="' + (x - 5) + '" y="' + top + '" width="10" height="' + (base - top) + '" rx="5" fill="' + (on ? "#1e1e1e" : wk ? "#e0e0e0" : "#8a8a8a") + '"/>' +
            '<circle cx="' + x + '" cy="150" r="3" fill="' + (wk && !on ? "#d0d0d0" : "#1e1e1e") + '"/>' +
            '<text x="' + x + '" y="172" text-anchor="middle" class="toy-ax' + (on ? " on" : "") + '">' + days[i] + '</text></g>';
          if (on) o += '<rect x="' + (x - 30) + '" y="' + (top - 26) + '" width="60" height="20" rx="10" fill="#1e1e1e"/><text x="' + x + '" y="' + (top - 12) + '" text-anchor="middle" class="toy-badge">' + Math.floor(v / 10) + ' год ' + (v % 10 * 6) + ' хв</text>';
        });
        var tot = (s.v.reduce(function (a, b) { return a + b; }, 0) / 10).toFixed(1).replace(".", ",");
        return head("Прогрес", tot + " год", "робочий час за тиждень") + svg(o, "Пігулки годин за днями тижня");
      }
    },
    compare: {
      tab: "Порівняння",
      gen: function () { return { v: [r(8000, 40000), r(20000, 60000), r(50000, 120000)], sel: 1 }; },
      draw: function (s) {
        var names = ["Ранок", "День", "Вечір"], max = Math.max.apply(null, s.v), o = "";
        s.v.forEach(function (v, i) {
          var x = 12 + i * 116, h = 30 + v / max * 80, y = 136 - h, on = i === s.sel;
          o += '<g class="toy-hit" data-i="' + i + '"><rect x="' + x + '" y="' + y + '" width="104" height="' + h + '" rx="16" fill="' + (on ? "#1e1e1e" : i === 2 ? "#8a8a8a" : "#cfcfcf") + '"/>' +
            '<text x="' + (x + 52) + '" y="' + (y - 8) + '" text-anchor="middle" class="toy-val' + (on ? " on" : "") + '">' + fmt(v) + '</text>' +
            '<rect x="' + x + '" y="144" width="104" height="30" rx="15" fill="' + (on ? "#1e1e1e" : "#fff") + '" stroke="#1e1e1e"/>' +
            '<text x="' + (x + 52) + '" y="164" text-anchor="middle" class="toy-pill' + (on ? " on" : "") + '">' + names[i] + '</text></g>';
        });
        return head("Звідки", fmt(s.v.reduce(function (a, b) { return a + b; }, 0)), "очок за місяць · клацни блок") + svg(o, "Три блоки для порівняння");
      }
    },
    wave: {
      tab: "Хвиля",
      gen: function () { var v = [50], i; for (i = 1; i < 22; i++) v.push(Math.max(10, Math.min(95, v[i - 1] + r(-18, 18)))); return { v: v, sel: 13 }; },
      draw: function (s) {
        var p = s.v.map(function (v, i) { return [12 + i * 16, 140 - v * 1.2]; }), d = smooth(p), sx = p[s.sel][0], sy = p[s.sel][1];
        var mn = Math.min.apply(null, s.v), mx = Math.max.apply(null, s.v), av = Math.round(s.v.reduce(function (a, b) { return a + b; }, 0) / s.v.length);
        var o = '<clipPath id="toy-clip"><rect x="0" y="0" width="' + sx + '" height="' + H + '"/></clipPath>' +
          '<path d="' + d + '" fill="none" stroke="#cfcfcf" stroke-width="2"/>' +
          '<path d="' + d + '" fill="none" stroke="#1e1e1e" stroke-width="2.5" clip-path="url(#toy-clip)"/>' +
          '<line x1="' + sx + '" x2="' + sx + '" y1="' + sy + '" y2="160" stroke="#1e1e1e" stroke-dasharray="3 3"/>' +
          '<circle cx="' + sx + '" cy="' + sy + '" r="5" fill="#1e1e1e"/>';
        ["10:30", "11:30", "12:30", "13:30"].forEach(function (t, i) { o += '<text x="' + (30 + i * 100) + '" y="174" text-anchor="middle" class="toy-ax">' + t + '</text>'; });
        o += '<rect class="toy-scrub" x="0" y="0" width="' + W + '" height="' + H + '" fill="transparent"/>';
        return '<div class="toy-kpi toy-trio"><p class="toy-title">Підсумок візитів</p><p><b>' + av + ' хв</b><span>середнє</span></p><p><b>' + mn + ' хв</b><span>мінімум</span></p><p><b>' + mx + ' хв</b><span>максимум</span></p></div>' + svg(o, "Хвиля значень, клацни, щоб поставити маркер");
      }
    },
    months: {
      tab: "Місяці",
      gen: function () { return { v: arr(7, 40, 140), c: arr(7, 25, 120), sel: 5 }; },
      draw: function (s) {
        var m = ["Січ", "Лют", "Бер", "Кві", "Тра", "Чер", "Лип"], o = "";
        s.v.forEach(function (v, i) {
          var x = 14 + i * 49, on = i === s.sel, h = on ? 150 : v, y = 160 - h;
          o += '<g class="toy-hit" data-i="' + i + '"><rect x="' + x + '" y="' + y + '" width="38" height="' + h + '" rx="19" ' + (on ? 'fill="none" stroke="#8a8a8a" stroke-dasharray="5 4"' : 'fill="#e6e6e6"') + '/>' +
            (on ? '<rect x="' + x + '" y="' + (160 - v / 3) + '" width="38" height="' + v / 3 + '" rx="19" fill="#e6e6e6"/>' : "") +
            '<text x="' + (x + 19) + '" y="153" text-anchor="middle" class="toy-ax">' + m[i] + '</text></g>';
        });
        var p = s.c.map(function (v, i) { return [i === 0 ? 4 : i === 6 ? 356 : 33 + i * 49, 150 - v]; });
        o += '<path d="' + smooth(p) + '" fill="none" stroke="#1e1e1e" stroke-width="5" stroke-linecap="round"/>';
        return head("Сезон", m[s.sel], "пунктир — місяць у прогнозі · клацни інший") + svg(o, "Стовпці за місяцями з кривою");
      }
    },
    pulse: {
      tab: "Доріжка",
      gen: function () { return { v: arr(64, 6, 60), p: 0.55, play: false }; },
      draw: function (s) {
        var o = "";
        s.v.forEach(function (v, i) { var x = 8 + i * 5.4; o += '<rect x="' + x + '" y="' + (80 - v) + '" width="2.6" height="' + v + '" rx="1.3" fill="' + (i / s.v.length < s.p ? "#1e1e1e" : "#d6d6d6") + '"/>'; });
        [0.08, 0.3, 0.46, 0.7, 0.93].forEach(function (k) { o += '<circle cx="' + (8 + k * 345) + '" cy="96" r="5" fill="#fff" stroke="#8a8a8a"/>'; });
        o += '<line x1="8" x2="352" y1="80" y2="80" stroke="#eee"/><rect class="toy-scrub" x="0" y="0" width="' + W + '" height="110" fill="transparent"/>';
        o += '<circle cx="34" cy="148" r="22" fill="#e6e6e6"/><circle cx="64" cy="148" r="22" fill="#d0d0d0" stroke="#fff" stroke-width="3"/>';
        o += '<g class="toy-play" role="button" aria-label="' + (s.play ? "Пауза" : "Програти") + '"><circle cx="326" cy="148" r="24" fill="#1e1e1e"/>' +
          (s.play ? '<rect x="317" y="138" width="6" height="20" fill="#fff"/><rect x="329" y="138" width="6" height="20" fill="#fff"/>' : '<path d="M320 136 L338 148 L320 160 Z" fill="#fff"/>') + '</g>';
        var sec = Math.round(s.p * 184);
        return head("Командні інсайти", Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"), "з 3:04 · ▶ або клацни доріжку") + svg(o, "Звукова доріжка з кнопкою програвання");
      }
    },
    trends: {
      tab: "Тренди",
      gen: function () { return { rows: [0, 1, 2].map(function () { var v = [20], i; for (i = 1; i < 12; i++) v.push(Math.max(4, Math.min(44, v[i - 1] + r(-6, 9)))); return { v: v, pct: r(12, 92) }; }), sel: 0 }; },
      draw: function (s) {
        var names = ["Нові відповіді", "Заплановано", "Конверсія"], o = "";
        s.rows.forEach(function (row, k) {
          var y0 = 8 + k * 58, on = k === s.sel, p = row.v.map(function (v, i) { return [190 + i * 15, y0 + 50 - v]; });
          o += '<g class="toy-hit" data-i="' + k + '"><rect x="0" y="' + y0 + '" width="' + W + '" height="56" fill="transparent"/>' +
            (k ? '<line x1="0" x2="' + W + '" y1="' + y0 + '" y2="' + y0 + '" stroke="#e6e6e6"/>' : "") +
            '<text x="4" y="' + (y0 + 24) + '" class="toy-row' + (on ? " on" : "") + '">' + names[k] + '</text>' +
            '<text x="4" y="' + (y0 + 42) + '" class="toy-ax">' + row.pct + '%</text>' +
            '<path d="' + smooth(p) + ' L355,' + (y0 + 54) + ' L190,' + (y0 + 54) + ' Z" fill="' + (on ? "#e2e2e2" : "#f2f2f2") + '"/>' +
            '<path d="' + smooth(p) + '" fill="none" stroke="' + (on ? "#1e1e1e" : "#9a9a9a") + '" stroke-width="2"/></g>';
        });
        return head("Найкращі показники", s.rows[s.sel].pct + "%", names[s.sel].toLowerCase()) + svg(o, "Три рядки з мініграфіками");
      }
    },
    stack: {
      tab: "Стос",
      gen: function () { return { a: arr(8, 12, 30), b: arr(8, 10, 24), sel: 5 }; },
      draw: function (s) {
        var m = ["Січ", "Лют", "Бер", "Кві", "Тра", "Чер", "Лип", "Сер"], o = "", k = 2.4, i;
        for (i = 0; i <= 4; i++) { var gy = 150 - i * 12 * k; o += '<line x1="34" x2="356" y1="' + gy + '" y2="' + gy + '" stroke="#e6e6e6" stroke-dasharray="3 4"/><text x="0" y="' + (gy + 4) + '" class="toy-ax">' + (i * 10) + 'k</text>'; }
        s.a.forEach(function (a, j) {
          var b = s.b[j], x = 44 + j * 39, ya = 150 - a * k, yb = ya - b * k, on = j === s.sel;
          o += '<g class="toy-hit" data-i="' + j + '"><rect x="' + x + '" y="' + yb + '" width="28" height="' + (b * k + 8) + '" rx="6" fill="url(#toy-hatch)"' + (on ? ' stroke="#1e1e1e" stroke-width="1.5"' : "") + '/>' +
            '<rect x="' + x + '" y="' + ya + '" width="28" height="' + a * k + '" rx="6" fill="' + (on ? "#1e1e1e" : "#555") + '"/>' +
            '<text x="' + (x + 14) + '" y="168" text-anchor="middle" class="toy-ax' + (on ? " on" : "") + '">' + m[j] + '</text></g>';
        });
        return head("Плюси і мінуси", "+" + s.b[s.sel] + "k / −" + s.a[s.sel] + "k", m[s.sel] + " · штрих — плюс, суцільне — мінус") + svg(o, "Складені стовпці за місяцями");
      }
    }
  };
  var ORDER = ["week", "compare", "wave", "months", "pulse", "trends", "stack"];

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-toy]").forEach(function (root) {
      var tabs = root.querySelector(".toy-tabs"), stage = root.querySelector(".toy-stage"), st = {}, cur = "week", timer = null;
      ORDER.forEach(function (k) { st[k] = CH[k].gen(); });
      tabs.innerHTML = ORDER.map(function (k) { return '<button type="button" class="chip" role="tab" data-tab="' + k + '">' + CH[k].tab + "</button>"; }).join("");
      function draw() {
        stage.innerHTML = CH[cur].draw(st[cur]);
        tabs.querySelectorAll("[data-tab]").forEach(function (b) { var on = b.dataset.tab === cur; b.setAttribute("aria-selected", String(on)); b.setAttribute("aria-pressed", String(on)); });
      }
      function stop() { if (timer) { clearInterval(timer); timer = null; } st.pulse.play = false; }
      tabs.addEventListener("click", function (e) { var b = e.target.closest("[data-tab]"); if (!b) return; stop(); cur = b.dataset.tab; draw(); });
      root.querySelector(".toy-shuffle").addEventListener("click", function () { stop(); st[cur] = CH[cur].gen(); draw(); });
      stage.addEventListener("click", function (e) {
        var s = st[cur], svgEl = stage.querySelector("svg");
        var hit = e.target.closest(".toy-hit");
        if (hit && "sel" in s) { s.sel = +hit.dataset.i; draw(); return; }
        if (e.target.closest(".toy-play")) {
          if (s.play) { stop(); draw(); return; }
          s.play = true; if (s.p >= 1) s.p = 0; draw();
          timer = setInterval(function () { s.p = Math.min(1, s.p + 0.01); if (s.p >= 1) stop(); if (cur === "pulse") draw(); }, 60);
          return;
        }
        if (e.target.closest(".toy-scrub") && svgEl) {
          var bx = svgEl.getBoundingClientRect(), k = (e.clientX - bx.left) / bx.width;
          if (cur === "wave") s.sel = Math.max(0, Math.min(s.v.length - 1, Math.round((k * W - 12) / 16)));
          if (cur === "pulse") s.p = Math.max(0, Math.min(1, (k * W - 8) / 345));
          draw();
        }
      });
      draw();
    });
  });
})();
