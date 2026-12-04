(function () {
  var d = document, root = d.documentElement;

  // Mobile menu: the button says what it will do, Escape closes it and hands focus back
  var menu = d.querySelector(".top__menu"), nav = d.getElementById("nav");
  function setMenu(open) {
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "Close" : "Menu";
    nav.classList.toggle("is-open", open);
  }
  if (menu && nav) {
    menu.addEventListener("click", function () {
      var open = menu.getAttribute("aria-expanded") !== "true";
      setMenu(open);
      if (open) { var first = nav.querySelector("a, button"); if (first) first.focus(); }
    });
  }

  // Sub-menus
  var groups = d.querySelectorAll(".nav__group > button");
  function closeAll(except) {
    groups.forEach(function (b) { if (b !== except) b.setAttribute("aria-expanded", "false"); });
  }
  groups.forEach(function (b) {
    b.addEventListener("click", function (e) {
      var open = b.getAttribute("aria-expanded") === "true";
      closeAll(b);
      b.setAttribute("aria-expanded", String(!open));
      e.stopPropagation();
    });
  });
  d.addEventListener("click", function (e) { if (!e.target.closest(".nav__group")) closeAll(); });
  d.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var openBtn = d.querySelector('.nav__group > button[aria-expanded="true"]');
    if (openBtn) { openBtn.setAttribute("aria-expanded", "false"); openBtn.focus(); return; }
    if (menu && menu.getAttribute("aria-expanded") === "true") { setMenu(false); menu.focus(); }
  });

  // Home services: "What's included" is a disclosure on small screens and always open on wide ones
  var inc = d.querySelectorAll(".svc__inc");
  if (inc.length) {
    var wide = window.matchMedia("(min-width: 62.5rem)");
    var fit = function () { inc.forEach(function (x) { x.open = wide.matches; }); };
    fit();
    if (wide.addEventListener) wide.addEventListener("change", fit);
  }

  // Security guides: every step gets a real tick box, remembered on this device; print and reset
  var steps = d.querySelectorAll(".prose--checklist > ol > li");
  if (steps.length) {
    var key = "kp-e-steps:" + location.pathname, done = {};
    try { done = JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) {}
    var save = function () { try { localStorage.setItem(key, JSON.stringify(done)); } catch (e) {} };
    var boxes = [];
    steps.forEach(function (li, i) {
      var box = d.createElement("input");
      box.type = "checkbox"; box.className = "step__box";
      box.setAttribute("aria-label", "Done: " + li.textContent.trim().replace(/\s+/g, " ").slice(0, 80));
      box.checked = !!done[i];
      li.classList.toggle("is-done", box.checked);
      box.addEventListener("change", function () {
        if (box.checked) done[i] = 1; else delete done[i];
        li.classList.toggle("is-done", box.checked);
        save();
      });
      li.insertBefore(box, li.firstChild);
      boxes.push(box);
    });
    d.querySelectorAll("[data-reset]").forEach(function (b) {
      b.hidden = false;
      b.addEventListener("click", function () {
        done = {}; save();
        boxes.forEach(function (x) { x.checked = false; x.parentNode.classList.remove("is-done"); });
      });
    });
  }
  d.querySelectorAll("[data-print]").forEach(function (b) {
    b.hidden = false;
    b.addEventListener("click", function () { window.print(); });
  });

  // Light / dark
  var tog = d.querySelector("[data-theme-toggle]");
  if (tog) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var current = function () { return root.getAttribute("data-theme") || (mq.matches ? "dark" : "light"); };
    var paint = function () {
      var dark = current() === "dark";
      tog.textContent = dark ? "Light" : "Dark";
      tog.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    };
    tog.hidden = false;
    paint();
    tog.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("kp-e-theme", next); } catch (e) {}
      paint();
    });
    if (mq.addEventListener) mq.addEventListener("change", paint);
  }

  // Tabs shortcode: panels become a tab set, each tab a label
  d.querySelectorAll(".tabs").forEach(function (box, n) {
    var panels = box.querySelectorAll(".tabs__panel");
    if (!panels.length) return;
    var list = d.createElement("div");
    list.className = "tabs__list";
    list.setAttribute("role", "tablist");
    var tabs = [];
    function select(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
      });
      if (focus) tabs[i].focus();
    }
    panels.forEach(function (p, i) {
      var id = "tab-" + n + "-" + i;
      var t = d.createElement("button");
      t.type = "button";
      t.className = "tabs__tab";
      t.id = id;
      t.setAttribute("role", "tab");
      t.textContent = p.getAttribute("data-tab-title");
      p.setAttribute("role", "tabpanel");
      p.setAttribute("aria-labelledby", id);
      p.tabIndex = 0;
      t.addEventListener("click", function () { select(i); });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") select((i + 1) % tabs.length, true);
        if (e.key === "ArrowLeft") select((i - 1 + tabs.length) % tabs.length, true);
      });
      tabs.push(t);
      list.appendChild(t);
    });
    box.insertBefore(list, box.firstChild);
    box.classList.add("is-live");
    select(0);
  });
})();
