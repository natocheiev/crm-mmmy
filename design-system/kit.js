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
    var active = -1;

    function build() {
      menu.innerHTML = "";
      Array.prototype.forEach.call(sel.options, function (o, i) {
        var li = document.createElement("li");
        li.className = "dropdown-item";
        li.setAttribute("role", "option");
        li.id = menu.id + "-" + i;
        li.textContent = o.textContent;
        li.setAttribute("aria-selected", String(o.selected));
        li.style.setProperty("--i", i);
        li.addEventListener("click", function () { choose(i); });
        li.addEventListener("pointermove", function () { mark(i); });
        menu.appendChild(li);
      });
    }
    function mark(i) {
      active = i;
      Array.prototype.forEach.call(menu.children, function (li, k) { li.classList.toggle("is-active", k === i); });
      if (menu.children[i]) sel.setAttribute("aria-activedescendant", menu.children[i].id);
    }
    function open() {
      if (sel.disabled) return;
      if (openDrop && openDrop !== api) openDrop.close();
      build();
      menu.hidden = false;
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
    var stack = section.querySelector(".toasts-list") || section;
    if (stack.classList.contains("is-stack")) return;
    var root = getComputedStyle(document.documentElement);
    var PEEK = 3, MAX = 5, peekY = px("--stack-peek-y", 10), peekScale = parseFloat(root.getPropertyValue("--stack-peek-scale")) || 0.05;
    var gap = px("--space-2", 8), arrive = ms("--stack-arrive-interval", 700), loop = ms("--stack-loop-interval", 3500), stagger = ms("--menu-stagger", 40);
    var badge = section.querySelector(".toasts-badge"), clearBtn = section.querySelector(".toasts-clear"), empty = section.querySelector(".toasts-empty");
    var templates = Array.prototype.slice.call(stack.querySelectorAll(":scope > .toast"));
    var queue = templates.slice().reverse(); // найстаріше прилітає першим
    templates.forEach(function (t) { t.remove(); });
    stack.classList.add("is-stack");
    var expanded = false, cursor = 0, timer = null, lastBadge = "", started = false;

    function items() { return Array.prototype.filter.call(stack.children, function (t) { return t.classList.contains("toast") && !t.classList.contains("is-leaving"); }); }
    function head() {
      if (!started) return;
      var list = items(), unread = list.filter(function (t) { return t.classList.contains("is-new"); }).length;
      if (badge) {
        var text = unread > 0 ? plural(badge, unread) : (badge.getAttribute("data-total") || "{N}").replace("{N}", list.length);
        if (text !== lastBadge) {
          badge.textContent = text; lastBadge = text;
          badge.classList.remove("is-pop"); void badge.offsetWidth; badge.classList.add("is-pop");
        }
      }
      if (clearBtn) clearBtn.disabled = list.length === 0;
      if (empty) {
        if (list.length === 0 && empty.hidden) { empty.hidden = false; empty.classList.remove("is-shown"); void empty.offsetWidth; empty.classList.add("is-shown"); }
        else if (list.length > 0) empty.hidden = true;
      }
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
    function add(t) {
      started = true;
      t.classList.add("is-entering");
      stack.prepend(t);
      t.style.transform = "translateY(" + (-t.offsetHeight / 2) + "px) scale(" + (parseFloat(root.getPropertyValue("--stack-enter-scale")) || 0.92) + ")";
      void t.offsetWidth;
      t.classList.remove("is-entering");
      t.classList.remove("is-arrived"); void t.offsetWidth; t.classList.add("is-arrived");
      if (expanded) t.classList.remove("is-new");
      var list = items();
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
      if (v) items().forEach(function (t) { t.classList.remove("is-new"); });
      layout();
    }
    /* нове прилітає, поки стос згорнутий — як у референсі */
    function next() {
      var t = templates[cursor % templates.length].cloneNode(true);
      cursor++;
      t.classList.add("is-new");
      t.inert = false; t.removeAttribute("style");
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
    }
    stack.addEventListener("mouseenter", function () { if (!hidden) setExpanded(true); });
    section.addEventListener("mouseleave", function () { setExpanded(false); });
    section.addEventListener("focusin", function (e) { if (!hidden && !e.target.closest(".toasts-head")) setExpanded(true); });
    section.addEventListener("focusout", function (e) { if (!section.contains(e.relatedTarget)) setExpanded(false); });
    if (clearBtn) clearBtn.addEventListener("click", function () {
      items().forEach(function (t, i) { dismiss(t, 0, true, reduce ? 0 : i * stagger); });
      layout();
    });
    stack.addEventListener("click", function (e) {
      var b = e.target.closest(".toast-close");
      if (b) { e.preventDefault(); e.stopPropagation(); dismiss(b.closest(".toast")); return; }
      var t = e.target.closest(".toast");
      if (t && t._dragged) { e.preventDefault(); t._dragged = false; }
    }, true);

    /* свайп убік прибирає сповіщення */
    var drag = null;
    stack.addEventListener("pointerdown", function (e) {
      var t = e.target.closest(".toast");
      if (!t || t.inert || e.target.closest(".toast-close") || e.button !== 0) return;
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

  window.Kit = { chipSlider: chipSlider, dropdown: dropdown, toastStack: toastStack };
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("select").forEach(dropdown);
    document.querySelectorAll(".toasts").forEach(toastStack);
  });
})();
