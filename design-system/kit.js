/* Кіт компонентів — поведінка (пара до kit.css). Підключають вітрина і вайрфрейми.
   Рух — за референсами автора (shadcn button-group-11, button-group-12, card-26), вигляд — наш.
   Значення руху — змінні з tokens.css (читаються тут через getComputedStyle).
   1. Kit.chipSlider(group) — спільне чорне тло переїжджає на вибраний чип, іконка підстрибує.
   2. Kit.dropdown(select)  — список з галочкою: галочка пружно перевертається, меню виринає, пункти — по черзі.
   3. Kit.toastStack(el)    — стос сповіщень: нові прилітають згори, позаду видно ще два,
                              наведення розгортає стос у список, свайп убік або «×» прибирає;
                              шапка: «N нових» / «усього N» і «Очистити все». */
(function () {
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function ms(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    var n = parseFloat(v); return isNaN(n) ? fallback : (v.indexOf("ms") > -1 ? n : n * 1000);
  }
  function px(name, fallback) { var n = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)); return isNaN(n) ? fallback : n; }

  /* ---------- 1. Перемикання фільтра ---------- */
  function chipSlider(bar) {
    if (bar.classList.contains("has-indicator")) return;
    var chips = bar.querySelectorAll(".chip[aria-pressed]");
    if (!chips.length) return;
    var ind = document.createElement("span");
    ind.className = "chip-indicator";
    ind.setAttribute("aria-hidden", "true");
    bar.prepend(ind);
    bar.classList.add("has-indicator");
    function place(animate) {
      var sel = bar.querySelector('.chip[aria-pressed="true"]');
      ind.style.opacity = sel ? "" : "0";
      if (!sel) return;
      if (!animate) ind.style.transition = "none";
      ind.style.width = sel.offsetWidth + "px";
      ind.style.height = sel.offsetHeight + "px";
      ind.style.transform = "translate(" + sel.offsetLeft + "px, " + sel.offsetTop + "px)";
      if (!animate) { void ind.offsetWidth; ind.style.transition = ""; }
    }
    place(false);
    if (window.ResizeObserver) { var ro = new ResizeObserver(function () { place(false); }); chips.forEach(function (c) { ro.observe(c); }); }
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
        place(true);
        chip.classList.remove("is-pop"); void chip.offsetWidth; chip.classList.add("is-pop");
      });
      chip.addEventListener("animationend", function () { chip.classList.remove("is-pop"); });
    });
  }

  /* ---------- 2. Список з галочкою ---------- */
  var openDrop = null;
  function dropdown(sel) {
    if (sel.closest(".dropdown") || sel.multiple) return;
    var wrap = document.createElement("span");
    wrap.className = "dropdown" + (sel.classList.contains("tw-select") ? " dropdown-bare" : "");
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel);
    var menu = document.createElement("ul");
    menu.className = "dropdown-menu";
    menu.setAttribute("role", "listbox");
    menu.id = (sel.id || "dd" + Math.random().toString(36).slice(2, 8)) + "-menu";
    menu.hidden = true;
    var lab = sel.getAttribute("aria-label") || (sel.id && document.querySelector('label[for="' + sel.id + '"]') || {}).textContent;
    if (lab) menu.setAttribute("aria-label", lab.trim());
    wrap.appendChild(menu);
    sel.setAttribute("aria-haspopup", "listbox");
    sel.setAttribute("aria-expanded", "false");
    sel.setAttribute("aria-controls", menu.id);
    var active = -1, items = [];

    /* пункти — за опціями; optgroup дає підпис групи («В роботі», «Задачі»), який не вибирається */
    function build() {
      menu.innerHTML = ""; items = [];
      var group = null;
      Array.prototype.forEach.call(sel.options, function (o, i) {
        var g = o.parentNode.tagName === "OPTGROUP" ? o.parentNode : null;
        if (g && g !== group) {
          var h = document.createElement("li");
          h.className = "dropdown-group"; h.setAttribute("role", "presentation"); h.textContent = g.label;
          menu.appendChild(h);
        }
        group = g;
        var li = document.createElement("li");
        li.className = "dropdown-item";
        li.setAttribute("role", "option");
        li.id = menu.id + "-" + i;
        li.textContent = o.textContent;
        li.setAttribute("aria-selected", String(o.selected));
        li.style.setProperty("--i", i);
        li.addEventListener("click", function () { choose(i); });
        li.addEventListener("pointermove", function () { mark(i); });
        menu.appendChild(li); items.push(li);
      });
    }
    function mark(i) {
      active = i;
      items.forEach(function (li, k) { li.classList.toggle("is-active", k === i); });
      if (items[i]) { sel.setAttribute("aria-activedescendant", items[i].id); items[i].scrollIntoView({ block: "nearest" }); }
    }
    function open() {
      if (sel.disabled) return;
      if (openDrop && openDrop !== api) openDrop.close();
      build();
      menu.hidden = false;
      place();
      wrap.classList.remove("is-closing");
      void menu.offsetWidth;
      wrap.classList.add("is-open");
      sel.setAttribute("aria-expanded", "true");
      mark(sel.selectedIndex);
      openDrop = api;
    }
    function close() {
      if (!wrap.classList.contains("is-open")) return;
      wrap.classList.remove("is-open");
      wrap.classList.add("is-closing");
      sel.setAttribute("aria-expanded", "false");
      sel.removeAttribute("aria-activedescendant");
      setTimeout(function () { if (!wrap.classList.contains("is-open")) { menu.hidden = true; wrap.classList.remove("is-closing"); } }, reduce ? 0 : ms("--duration-fast", 150));
      if (openDrop === api) openDrop = null;
    }
    function choose(i) {
      if (sel.selectedIndex !== i) { sel.selectedIndex = i; sel.dispatchEvent(new Event("change", { bubbles: true })); }
      close(); sel.focus();
    }
    /* меню — поверх усього (fixed), щоб плитка з overflow: hidden його не обрізала; висота — до низу екрана, далі гортається */
    function place() {
      var r = sel.getBoundingClientRect(), gap = px("--space-1", 4), edge = px("--space-4", 16);
      var below = window.innerHeight - r.bottom - gap - edge, above = r.top - gap - edge;
      var up = below < px("--dropdown-min-height", 160) && above > below;
      menu.style.position = "fixed";
      menu.style.left = r.left + "px";
      menu.style.minWidth = r.width + "px";
      menu.style.top = up ? "auto" : (r.bottom + gap) + "px";
      menu.style.bottom = up ? (window.innerHeight - r.top + gap) + "px" : "auto";
      menu.style.maxHeight = Math.max(below, up ? above : 0, px("--dropdown-min-height", 160)) + "px";
      wrap.classList.toggle("is-up", up);
    }
    window.addEventListener("resize", function () { if (wrap.classList.contains("is-open")) place(); });
    document.addEventListener("scroll", function (e) { if (wrap.classList.contains("is-open") && !menu.contains(e.target)) close(); }, true);
    var api = { close: close };
    sel.addEventListener("mousedown", function (e) { e.preventDefault(); sel.focus(); wrap.classList.contains("is-open") ? close() : open(); });
    sel.addEventListener("keydown", function (e) {
      var isOpen = wrap.classList.contains("is-open"), n = sel.options.length;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!isOpen) { open(); return; }
        mark((active + (e.key === "ArrowDown" ? 1 : n - 1)) % n);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault(); isOpen ? choose(active) : open();
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault(); close();
      } else if (e.key === "Tab") { close(); }
    });
    sel.addEventListener("blur", function () { setTimeout(function () { if (document.activeElement !== sel) close(); }, 0); });
    menu.addEventListener("mousedown", function (e) { e.preventDefault(); });
  }
  document.addEventListener("mousedown", function (e) { if (openDrop && !e.target.closest(".dropdown")) openDrop.close(); });

  /* ---------- 3. Стос сповіщень ---------- */
  function plural(el, n) {
    var m10 = n % 10, m100 = n % 100;
    var key = (m10 === 1 && m100 !== 11) ? "one" : (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) ? "few" : "many";
    return (el.getAttribute("data-" + key) || "{N}").replace("{N}", n);
  }
  function toastStack(section) {
    if (!section.querySelector(".toasts-scrim")) {
      var scrim = document.createElement("div");
      scrim.className = "toasts-scrim";
      scrim.setAttribute("aria-hidden", "true");
      section.prepend(scrim);
    }
    if (typeof scrimFilter === "function") scrimFilter(section.querySelector(".toasts-scrim"));
    var stack = section.querySelector(".toasts-list") || section;
    if (stack.classList.contains("is-stack")) return;
    var root = getComputedStyle(document.documentElement);
    var PEEK = 3, MAX = 5, peekY = px("--stack-peek-y", 10), peekScale = parseFloat(root.getPropertyValue("--stack-peek-scale")) || 0.05;
    var gap = px("--space-2", 8), arrive = ms("--stack-arrive-interval", 700), loop = ms("--stack-loop-interval", 3500), stagger = ms("--menu-stagger", 40);
    var badge = section.querySelector(".toasts-badge"), clearBtn = section.querySelector(".toasts-clear"), empty = section.querySelector(".toasts-empty");
    var templates = Array.prototype.slice.call(stack.querySelectorAll(":scope > .toast"));
    var queue = templates.slice().reverse(); // найстаріше прилітає першим
    templates.forEach(function (t) { t.remove(); });
    templates = templates.map(function (t) { return t.cloneNode(true); }); // зразки для петлі — чисті копії, живі вузли змінюються
    stack.classList.add("is-stack");
    var expanded = false, cursor = 0, timer = null, lastBadge = "", started = false;

    function all() { return Array.prototype.filter.call(stack.children, function (t) { return t.classList.contains("toast") && !t.classList.contains("is-leaving"); }); }
    function items() { return all(); }
    function head() {
      if (!started) return;
      var list = all(), unread = list.filter(function (t) { return t.classList.contains("is-new"); }).length;
      if (badge) {
        var text = unread > 0 ? plural(badge, unread) : (badge.getAttribute("data-total") || "{N}").replace("{N}", list.length);
        if (text !== lastBadge) {
          badge.textContent = text; lastBadge = text;
          badge.classList.remove("is-pop"); void badge.offsetWidth; badge.classList.add("is-pop");
        }
      }
      if (clearBtn) clearBtn.disabled = list.length === 0;
      if (empty) {
        var shown = list.length;
        if (shown === 0 && empty.hidden) { empty.hidden = false; empty.classList.remove("is-shown"); void empty.offsetWidth; empty.classList.add("is-shown"); }
        else if (shown > 0) empty.hidden = true;
      }
      if (typeof bellBadge === "function") bellBadge();
    }
    function layout() {
      var list = items(), y = 0;
      list.forEach(function (t) { t.style.height = ""; });
      var hs = list.map(function (t) { return t.offsetHeight; }), h0 = hs[0] || 0;
      list.forEach(function (t, i) {
        var dx = t._dx || 0;
        if (!expanded && i > 0) t.style.height = h0 + "px"; // позаду — рівно під переднім, визирає лише край
        t.style.zIndex = String(list.length - i + 1);
        if (expanded) {
          t.style.transform = "translate(" + dx + "px, " + y + "px)";
          y += hs[i] + gap;
        } else {
          t.style.transform = "translate(" + dx + "px, " + (i * peekY) + "px) scale(" + (1 - i * peekScale) + ")";
        }
        t.classList.toggle("is-behind", !expanded && i > 0);
        t.classList.toggle("is-gone", !expanded && i >= PEEK);
        t.inert = !expanded && i > 0;
      });
      var peeking = Math.min(list.length, PEEK);
      stack.style.height = (list.length ? (expanded ? y - gap : h0 + Math.max(0, peeking - 1) * peekY) : 0) + "px";
      head();
    }
    /* однакові нові (та сама група й вид) згортаються в одне: «ще N з Monolead» */
    var COLLAPSE = { task: true };
    function collapse(t) {
      var front = all()[0];
      if (!front || !COLLAPSE[t.getAttribute("data-kind")] || !front.classList.contains("is-new")) return false;
      if (front.getAttribute("data-kind") !== t.getAttribute("data-kind") || front.getAttribute("data-group") !== t.getAttribute("data-group")) return false;
      var more = front.querySelector(".toast-more");
      if (!more) {
        more = document.createElement("span");
        more.className = "toast-more";
        var gname = (t.querySelector(".toast-text > span") || {}).textContent || "";
        more.setAttribute("data-tpl", "ще {N} з " + (gname.split(" · ").pop() || ""));
        more.setAttribute("data-more", "0");
        front.querySelector(".toast-text").appendChild(more);
      }
      var n = (parseInt(more.getAttribute("data-more"), 10) || 0) + 1 + (parseInt((t.querySelector(".toast-more") || {}).getAttribute ? t.querySelector(".toast-more").getAttribute("data-more") : 0, 10) || 0);
      var fs = front.querySelector(".toast-text > span"), ts = t.querySelector(".toast-text > span");
      if (fs && ts) fs.textContent = ts.textContent; // зверху — найсвіжіше
      var ft = front.querySelector("time"), tt = t.querySelector("time"); if (ft && tt) ft.textContent = tt.textContent;
      more.setAttribute("data-more", n);
      more.textContent = more.getAttribute("data-tpl").replace("{N}", n);
      more.hidden = false;
      more.classList.remove("is-pop"); void more.offsetWidth; more.classList.add("is-pop");
      front.classList.remove("is-arrived"); void front.offsetWidth; front.classList.add("is-arrived");
      layout();
      if (typeof bellBadge === "function") bellBadge(true);
      return true;
    }
    function add(t) {
      if (collapse(t)) return;
      started = true;
      t.classList.add("is-entering");
      stack.prepend(t);
      glass(t);
      t.style.transform = "translateY(" + (-t.offsetHeight / 2) + "px) scale(" + (parseFloat(root.getPropertyValue("--stack-enter-scale")) || 0.92) + ")";
      void t.offsetWidth;
      t.classList.remove("is-entering");
      t.classList.remove("is-arrived"); void t.offsetWidth; t.classList.add("is-arrived");
      var list = all();
      list.slice(MAX).forEach(function (old) { dismiss(old, 0, true); });
      layout();
      if (typeof bellBadge === "function") bellBadge(true);
    }
    function dismiss(t, toX, quiet, delay) {
      t.classList.add("is-leaving");
      var y = parseFloat((t.style.transform.match(/,\s*(-?[\d.]+)px/) || [0, 0])[1]) || 0;
      t.style.transitionDelay = delay ? delay + "ms" : "";
      t.style.transform = toX ? "translate(" + toX + "px, " + y + "px)" : "translate(0px, " + y + "px) scale(" + (parseFloat(root.getPropertyValue("--stack-leave-scale")) || 0.9) + ")";
      t.style.zIndex = "0";
      if (!quiet) layout();
      setTimeout(function () { t.remove(); layout(); }, reduce ? 0 : ms("--duration-slide", 420) + (delay || 0));
    }
    function setExpanded(v) {
      if (expanded === v) return;
      expanded = v;
      stack.classList.toggle("is-expanded", v);
      layout();
    }
    /* нове прилітає, поки стос згорнутий — як у референсі */
    function next() {
      var t = templates[cursor % templates.length].cloneNode(true);
      cursor++;
      t.classList.add("is-new");
      t.inert = false; t.removeAttribute("style");
      var tm = t.querySelector(".toast-more"); if (tm) { tm.remove(); }
      var time = t.querySelector("time"); if (time && stack.getAttribute("data-now")) time.textContent = stack.getAttribute("data-now");
      add(t);
    }
    function tick() { if (!expanded) next(); }

    /* Сховати для роботи. Є дзвіник у шапці (aria-controls = id стосу) — стос зникає цілком, дзвіник рахує нові й повертає стос;
       без дзвіника стрілка згортає стос до рядка «Сповіщення · N нових». */
    var toggle = section.querySelector(".toasts-toggle"), hidden = false;
    var bell = section.id ? document.querySelector('.bell-btn[aria-controls="' + section.id + '"]') : null;
    var bellCount = bell && bell.querySelector(".bell-count");
    function setHidden(v) {
      hidden = v;
      section.classList.toggle(bell ? "is-closed" : "is-hidden", v);
      if (bell) bell.setAttribute("aria-expanded", String(!v));
      if (toggle) {
        var label = toggle.getAttribute(v ? "data-show" : "data-hide");
        toggle.setAttribute("aria-expanded", String(!v));
        if (label) { toggle.setAttribute("aria-label", label); toggle.title = label; }
      }
      if (v) setExpanded(false);
      if (!v && bell) {
        section.classList.add("is-opening");
        clearTimeout(section._openT);
        section._openT = setTimeout(function () { section.classList.remove("is-opening"); }, ms("--duration-slide", 420) * 2);
      }
      bellBadge();
    }
    function bellBadge(ring) {
      if (!bellCount) return;
      var unread = items().filter(function (t) { return t.classList.contains("is-new"); }).length;
      var show = hidden && unread > 0, text = String(unread);
      if (show && bellCount.textContent !== text) { bellCount.classList.remove("is-pop"); void bellCount.offsetWidth; bellCount.classList.add("is-pop"); }
      bellCount.textContent = text;
      bellCount.hidden = !show;
      if (ring && hidden) { bell.classList.remove("is-ring"); void bell.offsetWidth; bell.classList.add("is-ring"); }
    }
    if (toggle) toggle.addEventListener("click", function () { setHidden(!hidden); if (bell && hidden) bell.focus(); });
    if (bell) {
      bell.addEventListener("click", function () { setHidden(!hidden); });
      bell.addEventListener("animationend", function () { bell.classList.remove("is-ring"); });
      /* Відкрите вікно сповіщень — модальне для кліку: клік деінде спершу закриває вікно і нічого іншого не натискає.
         Події цього кліку (pointerdown → mouseup → click) перехоплюємо ще на шляху вниз, до будь-яких кнопок і списків. */
      var eat = false;
      document.addEventListener("pointerdown", function (e) {
        eat = !hidden && !section.contains(e.target) && !bell.contains(e.target);
        if (!eat) return;
        e.preventDefault(); e.stopPropagation();
        setHidden(true);
      }, true);
      ["mousedown", "pointerup", "mouseup", "click", "dblclick", "contextmenu"].forEach(function (type) {
        document.addEventListener(type, function (e) {
          if (!eat) return;
          e.preventDefault(); e.stopPropagation();
          if (type === "click") eat = false;
        }, true);
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !hidden) { setHidden(true); bell.focus(); }
      });
    }
    stack.addEventListener("mouseenter", function () { if (!hidden) setExpanded(true); });
    section.addEventListener("mouseleave", function () { setExpanded(false); });
    section.addEventListener("focusin", function (e) { if (!hidden && !e.target.closest(".toasts-head")) setExpanded(true); });
    section.addEventListener("focusout", function (e) { if (!section.contains(e.relatedTarget)) setExpanded(false); });
    /* «Очистити все» — усі сповіщення йдуть по черзі */
    /* «Очистити все» можна скасувати 5 с (снекбар), як у реальних продуктах */
    if (clearBtn) clearBtn.addEventListener("click", function () {
      var gone = all(), saved = gone.map(function (t) { var c = t.cloneNode(true); c.removeAttribute("style"); c.classList.remove("is-leaving", "is-entering"); delete c.dataset.shine; return c; });
      gone.forEach(function (t, i) { dismiss(t, 0, true, reduce ? 0 : i * stagger); });
      layout();
      if (saved.length) snack("Сповіщення очищено", function () {
        saved.slice().reverse().forEach(function (c) { add(c); });
        snack("Сповіщення повернуто");
      });
    });
    stack.addEventListener("click", function (e) {
      var b = e.target.closest(".toast-close");
      if (b) { e.preventDefault(); e.stopPropagation(); dismiss(b.closest(".toast")); return; }
      var act = e.target.closest("[data-act]");
      if (act) { e.preventDefault(); e.stopPropagation(); doAction(act); return; }
      var t = e.target.closest(".toast");
      if (t && t._dragged) { e.preventDefault(); t._dragged = false; return; }
      /* відкрив сповіщення — воно прочитане, але лишається в стосі, щоб до нього повернутись */
      if (t && e.target.closest("a")) { t.classList.remove("is-new"); layout(); }
    }, true);

    /* дія прямо в сповіщенні: «У задачі» / «Відхилити» — одразу; «Повторити» — спершу «Синхронізую…» */
    function doAction(btn) {
      var box = btn.closest(".toast-actions"), t = btn.closest(".toast"), kind = btn.getAttribute("data-act");
      function done(text) {
        var p = document.createElement("p");
        p.className = "toast-done"; p.setAttribute("role", "status"); p.textContent = text;
        box.replaceChildren(p);
        t.classList.remove("is-new");
        layout();
        setTimeout(function () { dismiss(t); }, reduce ? 1200 : ms("--duration-slide", 420) * 4);
      }
      if (kind === "retry") {
        btn.disabled = true; btn.classList.add("is-loading");
        btn.textContent = box.getAttribute("data-busy") || btn.textContent;
        setTimeout(function () { done(box.getAttribute("data-done-retry") || ""); }, reduce ? 300 : 1200);
      } else done(box.getAttribute("data-done-" + kind) || "");
    }

    /* свайп убік прибирає сповіщення */
    var drag = null;
    stack.addEventListener("pointerdown", function (e) {
      var t = e.target.closest(".toast");
      if (!t || t.inert || e.target.closest(".toast-close, .toast-actions") || e.button !== 0) return;
      drag = { t: t, x: e.clientX, moved: false };
    });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) < 5) return;
      if (!drag.moved) { drag.moved = true; drag.t.classList.add("is-dragging"); try { drag.t.setPointerCapture(e.pointerId); } catch (_) {} }
      drag.t._dx = dx;
      drag.t.style.opacity = String(Math.max(0, 1 - Math.abs(dx) / px("--stack-swipe-fade", 160)));
      layout();
    });
    window.addEventListener("pointerup", function () {
      if (!drag) return;
      var t = drag.t, dx = t._dx || 0, moved = drag.moved; drag = null;
      t.classList.remove("is-dragging");
      if (!moved) return;
      t._dragged = true;
      t._dx = 0; t.style.opacity = "";
      if (Math.abs(dx) > px("--stack-swipe-dismiss", 90)) dismiss(t, dx < 0 ? -px("--stack-swipe-out", 420) : px("--stack-swipe-out", 420));
      else layout();
    });

    if (window.ResizeObserver) new ResizeObserver(function () { layout(); }).observe(stack);
    function start() {
      if (reduce) { queue.forEach(add); }
      else queue.forEach(function (t, i) { setTimeout(function () { add(t); }, i * arrive); });
      cursor = 0;
      setTimeout(function () { timer = setInterval(tick, loop); }, queue.length * arrive);
    }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); start(); } }, { threshold: 0.3 });
      io.observe(section.parentElement || section);
    } else start();
  }


  /* Рідке скло, як у Пункті керування macOS: край плашки заломлює те, що під нею (лінза тягне зсередини — без бахроми ззовні),
     кольори на краю трохи розходяться, середина — розмита. Карта зсуву малюється під розмір плашки.
     backdrop-filter з SVG-фільтром малює лише Chromium; деінде лишається звичайне розмите скло з kit.css. */
  var glassSvg = null, glassN = 0;
  var chromium = !!(navigator.userAgentData && navigator.userAgentData.brands.some(function (b) { return /Chromium/.test(b.brand); }));
  var lessGlass = window.matchMedia && matchMedia("(prefers-reduced-transparency: reduce)").matches;
  function glassMap(w, h, r, edge) {
    var e = Math.round(edge);
    return "data:image/svg+xml," + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '">' +
      '<defs><linearGradient id="r" x1="100%" y1="0%" x2="0%" y2="0%"><stop offset="0%" stop-color="#000"/><stop offset="100%" stop-color="#f00"/></linearGradient>' +
      '<linearGradient id="b" x1="0%" y1="100%" x2="0%" y2="0%"><stop offset="0%" stop-color="#000"/><stop offset="100%" stop-color="#00f"/></linearGradient></defs>' +
      '<rect width="' + w + '" height="' + h + '" fill="#000"/>' +
      '<rect width="' + w + '" height="' + h + '" rx="' + r + '" fill="url(#r)"/>' +
      '<rect width="' + w + '" height="' + h + '" rx="' + r + '" fill="url(#b)" style="mix-blend-mode:difference"/>' +
      '<rect x="' + e + '" y="' + e + '" width="' + Math.max(0, w - 2 * e) + '" height="' + Math.max(0, h - 2 * e) + '" rx="' + Math.max(0, r - e) + '" fill="hsl(0 0% 50% / 0.95)" style="filter:blur(' + Math.round(e / 2) + 'px)"/>' +
      "</svg>");
  }
  function shine(el) {
    if (el.dataset.shine) return;
    el.dataset.shine = "1";
    el.addEventListener("pointermove", function (e) {
      var b = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - b.left) + "px");
      el.style.setProperty("--my", (e.clientY - b.top) + "px");
    });
  }
  function glass(el) {
    shine(el);
    if (!chromium || lessGlass || el.dataset.glass) return;
    if (!glassSvg) {
      glassSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      glassSvg.setAttribute("aria-hidden", "true");
      glassSvg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
      document.body.appendChild(glassSvg);
    }
    var id = "kit-glass-" + (++glassN);
    el.dataset.glass = id;
    var f = document.createElementNS("http://www.w3.org/2000/svg", "filter");
    f.id = id;
    glassSvg.appendChild(f);
    var last = "";
    function draw() {
      var w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      var key = w + "x" + h;
      if (key === last) return;
      last = key;
      var r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, h / 2);
      var edge = Math.min(w, h) * px("--liquid-edge", 0.22);
      var sc = px("--liquid-refraction", 40), spread = px("--liquid-dispersion", 6), blur = px("--liquid-blur", 6);
      var map = glassMap(w, h, r, edge);
      function shift(scale, keep, name) {
        return '<feDisplacementMap in="soft" in2="map" scale="' + scale + '" xChannelSelector="R" yChannelSelector="B" result="d' + name + '"/>' +
          '<feColorMatrix in="d' + name + '" type="matrix" values="' + keep + '" result="' + name + '"/>';
      }
      f.setAttribute("x", "0"); f.setAttribute("y", "0"); f.setAttribute("width", w); f.setAttribute("height", h);
      f.setAttribute("filterUnits", "userSpaceOnUse");
      f.setAttribute("color-interpolation-filters", "sRGB");
      f.innerHTML =
        '<feGaussianBlur in="SourceGraphic" stdDeviation="' + blur + '" result="soft"/>' +
        '<feImage x="0" y="0" width="' + w + '" height="' + h + '" preserveAspectRatio="none" href="' + map + '" result="map"/>' +
        shift(sc, "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0", "red") +
        shift(sc + spread, "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0", "green") +
        shift(sc + 2 * spread, "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0", "blue") +
        '<feBlend in="red" in2="green" mode="screen" result="rg"/><feBlend in="rg" in2="blue" mode="screen"/>';
      el.style.setProperty("backdrop-filter", "url(#" + id + ") saturate(var(--liquid-saturate))");
    }
    el.classList.add("is-liquid");
    draw();
    if (window.ResizeObserver) new ResizeObserver(draw).observe(el);
  }

  /* Розмитий притінок під стосом без різкого краю. Маску на backdrop-filter Chrome не застосовує (край виходить прямокутником),
     тому в Chromium розмиття, притінок і м'який край ліворуч і знизу рахує SVG-фільтр: розмита копія фону
     накладається на незмінений фон через градієнтну маску всередині фільтра. Деінде лишається CSS-варіант з kit.css. */
  function scrimFilter(el) {
    if (!chromium || el.dataset.glass) return;
    if (!glassSvg) {
      glassSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      glassSvg.setAttribute("aria-hidden", "true");
      glassSvg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
      document.body.appendChild(glassSvg);
    }
    var id = "kit-scrim-" + (++glassN);
    el.dataset.glass = id;
    var f = document.createElementNS("http://www.w3.org/2000/svg", "filter");
    f.id = id;
    glassSvg.appendChild(f);
    var last = "";
    function draw() {
      var w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      var key = w + "x" + h;
      if (key === last) return;
      last = key;
      var fade = px("--scrim-fade", 96), blur = px("--scrim-blur", 24);
      var dim = 1 - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--scrim-dim")) || 0.06);
      var fx = Math.min(1, fade / w), fy = Math.max(0, 1 - fade / h);
      var mask = "data:image/svg+xml," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '">' +
        '<defs><linearGradient id="x" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="' + fx + '" stop-color="#fff"/></linearGradient>' +
        '<linearGradient id="y" x1="0" x2="0" y1="0" y2="1"><stop offset="' + fy + '" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
        '<mask id="m"><rect width="' + w + '" height="' + h + '" fill="url(#y)"/></mask></defs>' +
        '<rect width="' + w + '" height="' + h + '" fill="url(#x)" mask="url(#m)"/></svg>');
      f.setAttribute("x", "0"); f.setAttribute("y", "0"); f.setAttribute("width", w); f.setAttribute("height", h);
      f.setAttribute("filterUnits", "userSpaceOnUse");
      f.setAttribute("color-interpolation-filters", "sRGB");
      f.innerHTML =
        '<feGaussianBlur in="SourceGraphic" stdDeviation="' + blur + '" edgeMode="duplicate" result="b"/>' +
        '<feColorMatrix in="b" type="matrix" values="' + dim + ' 0 0 0 0  0 ' + dim + ' 0 0 0  0 0 ' + dim + ' 0 0  0 0 0 1 0" result="bd"/>' +
        '<feImage x="0" y="0" width="' + w + '" height="' + h + '" preserveAspectRatio="none" href="' + mask + '" result="m"/>' +
        '<feComposite in="bd" in2="m" operator="in" result="bm"/>' +
        '<feComposite in="bm" in2="SourceGraphic" operator="over"/>';
      el.style.setProperty("background", "none");
      el.style.setProperty("-webkit-mask", "none");
      el.style.setProperty("mask", "none");
      el.style.setProperty("backdrop-filter", "url(#" + id + ")");
    }
    draw();
    if (window.ResizeObserver) new ResizeObserver(draw).observe(el);
  }

  /* Снекбар: повідомлення внизу на 5 с, з «Скасувати», якщо дію можна відкотити */
  var snackBar = null, snackTimer = 0;
  function snack(text, undo) {
    if (snackBar) snackBar.remove(); clearTimeout(snackTimer);
    snackBar = document.createElement("div"); snackBar.className = "snackbar"; snackBar.setAttribute("role", "status");
    var t = document.createElement("span"); t.textContent = text; snackBar.appendChild(t);
    if (undo) { var b = document.createElement("button"); b.type = "button"; b.textContent = "Скасувати"; b.onclick = function () { undo(); }; snackBar.appendChild(b); }
    document.body.appendChild(snackBar);
    snackTimer = setTimeout(function () { if (snackBar) { snackBar.remove(); snackBar = null; } }, 5000);
  }

  /* Поле пароля: кнопка «Показати / Сховати» всередині поля */
  function reveal(inp) {
    if (inp.parentNode.classList.contains("field-pw")) return;
    var w = document.createElement("span"); w.className = "field-pw";
    inp.parentNode.insertBefore(w, inp); w.appendChild(inp);
    var b = document.createElement("button"); b.type = "button"; b.className = "field-reveal";
    b.textContent = "Показати"; b.setAttribute("aria-label", "Показати пароль"); b.setAttribute("aria-pressed", "false");
    if (inp.id) b.setAttribute("aria-controls", inp.id);
    b.addEventListener("click", function () {
      var show = inp.type === "password";
      inp.type = show ? "text" : "password";
      b.textContent = show ? "Сховати" : "Показати";
      b.setAttribute("aria-pressed", String(show));
    });
    w.appendChild(b);
  }

  window.Kit = { chipSlider: chipSlider, dropdown: dropdown, toastStack: toastStack, glass: glass, snack: snack, reveal: reveal };
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("select").forEach(dropdown);
    document.querySelectorAll('.field input[type="password"]').forEach(reveal);
    document.querySelectorAll(".toasts").forEach(toastStack);
    document.querySelectorAll(".toasts-pill, .toasts .toast, .liquid").forEach(glass);
  });
})();
