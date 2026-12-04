// Menu, dropdowns, dark/light switch, tabs, and the clock on the contact page. Everything else is CSS.
(function () {
  var root = document.documentElement;
  var toggle = document.querySelector(".nav__toggle");
  var panel = document.getElementById("nav-menu");

  function setMenu(open) {
    panel.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
  }
  if (toggle && panel) {
    toggle.addEventListener("click", function () { setMenu(!panel.classList.contains("is-open")); });
  }

  var groups = [].slice.call(document.querySelectorAll(".nav__group"));
  var narrow = matchMedia("(max-width: 61.99rem)");
  function closeGroups(except) {
    groups.forEach(function (g) {
      if (g === except) return;
      g.classList.remove("is-open");
      g.firstElementChild.setAttribute("aria-expanded", "false");
    });
  }
  if (narrow.addEventListener) narrow.addEventListener("change", function () { closeGroups(); if (panel) setMenu(false); });
  groups.forEach(function (g) {
    var btn = g.firstElementChild;
    btn.addEventListener("click", function () {
      var open = g.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      closeGroups(g);
    });
    g.addEventListener("focusout", function (e) {
      if (narrow.matches) return;
      if (!g.contains(e.relatedTarget)) { g.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
    });
  });
  document.addEventListener("click", function (e) {
    if (!narrow.matches && !e.target.closest(".nav__group")) closeGroups();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (panel && panel.classList.contains("is-open")) { setMenu(false); toggle.focus(); return; }
    var open = document.querySelector(".nav__group.is-open");
    if (open && !narrow.matches) { closeGroups(); open.firstElementChild.focus(); }
  });

  // The logo <picture> follows the system setting on its own; a manual choice overrides it here.
  function syncLogo() {
    var t = root.getAttribute("data-theme");
    if (!t) return;
    [].forEach.call(document.querySelectorAll("[data-logo-dark]"), function (src) { src.media = t === "dark" ? "all" : "not all"; });
  }
  syncLogo();

  var mode = document.querySelector("[data-mode-toggle]");
  if (mode) {
    mode.addEventListener("click", function () {
      var now = root.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      var next = now === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      syncLogo();
      try { localStorage.setItem("kp-d-theme", next); } catch (err) {}
    });
  }

  // The 404 page carries a <base>, so in-page links there need a hand to stay on the page.
  if (document.querySelector("base")) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      var t = a && document.getElementById(a.getAttribute("href").slice(1));
      if (!t) return;
      e.preventDefault(); t.focus(); t.scrollIntoView();
    });
  }

  // Tabs shortcode: panels are plain sections until this runs.
  [].forEach.call(document.querySelectorAll(".tabs"), function (tabs, n) {
    var panels = [].slice.call(tabs.querySelectorAll(".tabs__panel"));
    if (panels.length < 2) return;
    var nav = document.createElement("div");
    nav.className = "tabs__nav"; nav.setAttribute("role", "tablist");
    var btns = [];
    function show(i, focus) {
      panels.forEach(function (p, j) {
        p.classList.toggle("is-active", i === j);
        btns[j].setAttribute("aria-selected", i === j ? "true" : "false");
        btns[j].tabIndex = i === j ? 0 : -1;
      });
      if (focus) btns[i].focus();
    }
    panels.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button"; b.id = "tab-" + n + "-" + i; b.setAttribute("role", "tab");
      b.textContent = p.getAttribute("data-tab-title") || "Tab " + (i + 1);
      p.id = "panel-" + n + "-" + i; p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", b.id); p.tabIndex = 0;
      b.setAttribute("aria-controls", p.id);
      b.addEventListener("click", function () { show(i); });
      b.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") show((i + 1) % panels.length, true);
        else if (e.key === "ArrowLeft") show((i + panels.length - 1) % panels.length, true);
      });
      btns.push(b); nav.appendChild(b);
    });
    tabs.insertBefore(nav, tabs.firstChild);
    tabs.classList.add("is-live");
    show(0);
  });

  // On small screens the contents list sits above the article, so it starts closed.
  if (narrow.matches) [].forEach.call(document.querySelectorAll(".legend .contents"), function (d) { d.open = false; });

  // Contact page: the time in Honolulu right now.
  var clock = document.querySelector("[data-honolulu-time]");
  if (clock && window.Intl) {
    var fmt;
    try { fmt = new Intl.DateTimeFormat("en-US", { timeZone: "Pacific/Honolulu", weekday: "long", hour: "numeric", minute: "2-digit" }); } catch (err) {}
    if (fmt) {
      var tick = function () { clock.textContent = fmt.format(new Date()); };
      tick(); setInterval(tick, 30000);
      var row = document.querySelector("[data-honolulu-row]");
      if (row) row.hidden = false;
    }
  }
})();
