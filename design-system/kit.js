/* Кіт компонентів — поведінка (пара до kit.css). Підключають вітрина і вайрфрейми.
   Рух — за референсами автора (shadcn button-group-11, button-group-12, card-26), вигляд — наш.
   Значення руху — змінні з tokens.css (читаються тут через getComputedStyle).
   1. Kit.chipSlider(group) — спільне чорне тло переїжджає на вибраний чип, іконка підстрибує.
   2. Kit.dropdown(select)  — список з галочкою: галочка пружно перевертається, меню виринає, пункти — по черзі.
   3. Kit.toastStack(el)    — стос сповіщень: нові прилітають згори, позаду видно ще два,
                              наведення розгортає стос у список, свайп убік або «×» прибирає. */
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
  function toastStack(stack) {
    if (stack.classList.contains("is-stack")) return;
    var PEEK = 3, peekY = px("--stack-peek-y", 10), peekScale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--stack-peek-scale")) || 0.05;
    var gap = px("--space-2", 8), arrive = ms("--stack-arrive-interval", 700);
    var queue = Array.prototype.slice.call(stack.querySelectorAll(":scope > .toast")).reverse(); // найстаріше прилітає першим
    queue.forEach(function (t) { t.remove(); });
    stack.classList.add("is-stack");
    var expanded = false;

    function items() { return Array.prototype.filter.call(stack.children, function (t) { return t.classList.contains("toast") && !t.classList.contains("is-leaving"); }); }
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
    }
    function add(t) {
      t.classList.add("is-entering");
      stack.prepend(t);
      t.style.transform = "translateY(" + (-t.offsetHeight / 2) + "px) scale(" + (getComputedStyle(document.documentElement).getPropertyValue("--stack-enter-scale").trim() || 0.92) + ")";
      void t.offsetWidth;
      t.classList.remove("is-entering");
      t.classList.add("is-arrived");
      layout();
      if (expanded) t.classList.remove("is-new");
    }
    function dismiss(t, toX) {
      t.classList.add("is-leaving");
      var y = parseFloat((t.style.transform.match(/,\s*(-?[\d.]+)px/) || [0, 0])[1]) || 0;
      t.style.transform = toX ? "translate(" + toX + "px, " + y + "px)" : "translate(0px, " + y + "px) scale(" + (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--stack-leave-scale")) || 0.9) + ")";
      t.style.zIndex = "0";
      layout();
      setTimeout(function () { t.remove(); layout(); }, reduce ? 0 : ms("--duration-slide", 420));
    }
    function setExpanded(v) {
      if (expanded === v) return;
      expanded = v;
      stack.classList.toggle("is-expanded", v);
      if (v) items().forEach(function (t) { t.classList.remove("is-new"); });
      layout();
    }
    stack.addEventListener("mouseenter", function () { setExpanded(true); });
    stack.addEventListener("mouseleave", function () { setExpanded(false); });
    stack.addEventListener("focusin", function () { setExpanded(true); });
    stack.addEventListener("focusout", function (e) { if (!stack.contains(e.relatedTarget)) setExpanded(false); });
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
    window.addEventListener("pointerup", function (e) {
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
      if (reduce) { queue.forEach(add); return; }
      queue.forEach(function (t, i) { setTimeout(function () { add(t); }, i * arrive); });
    }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); start(); } }, { threshold: 0.3 });
      io.observe(stack.parentElement || stack);
    } else start();
  }

  window.Kit = { chipSlider: chipSlider, dropdown: dropdown, toastStack: toastStack };
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("select").forEach(dropdown);
    document.querySelectorAll(".toasts").forEach(toastStack);
  });
})();
