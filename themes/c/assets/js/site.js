// Menu, light/dark switch and the tabs shortcode. Everything else is CSS.
(function () {
  var doc = document.documentElement;
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("nav-menu");
  function setMenu(open) {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
  }

  // The 404 page carries a <base>, so in-page links there need a hand to stay on the page.
  if (document.querySelector("base")) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      var t = a && document.getElementById(a.getAttribute("href").slice(1));
      if (!t) return;
      e.preventDefault();
      t.tabIndex = -1;
      t.focus();
      t.scrollIntoView();
    });
  }

  var groups = document.querySelectorAll(".nav__group");
  function closeGroups(except) {
    groups.forEach(function (g) {
      if (g === except) return;
      g.classList.remove("is-open");
      g.firstElementChild.setAttribute("aria-expanded", "false");
    });
  }
  groups.forEach(function (g) {
    var btn = g.firstElementChild;
    btn.addEventListener("click", function () {
      var open = g.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      closeGroups(g);
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (menu && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); return; }
    var open = document.querySelector(".nav__group.is-open");
    closeGroups();
    if (open) open.firstElementChild.focus();
    if (document.activeElement && document.activeElement.closest && document.activeElement.closest(".nav__sub")) document.activeElement.blur();
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav__group")) closeGroups();
  });

  var mode = document.querySelector("[data-mode-toggle]");
  if (mode) {
    mode.addEventListener("click", function () {
      var now = doc.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      var next = now === "dark" ? "light" : "dark";
      doc.setAttribute("data-theme", next);
      try { localStorage.setItem("kp-theme", next); } catch (e) {}
    });
  }

  document.querySelectorAll(".tabs").forEach(function (tabs, n) {
    var panels = tabs.querySelectorAll(".tabs__panel");
    if (panels.length < 2) return;
    var nav = document.createElement("div");
    nav.className = "tabs__nav";
    nav.setAttribute("role", "tablist");
    var btns = [];
    function show(i) {
      panels.forEach(function (p, j) {
        p.classList.toggle("is-active", i === j);
        btns[j].setAttribute("aria-selected", i === j ? "true" : "false");
        btns[j].tabIndex = i === j ? 0 : -1;
      });
    }
    panels.forEach(function (panel, i) {
      var id = "tabs-" + n + "-" + i;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tabs__btn";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-controls", id);
      btn.textContent = panel.dataset.tabTitle || "Tab " + (i + 1);
      panel.id = id;
      panel.setAttribute("role", "tabpanel");
      btn.addEventListener("click", function () { show(i); });
      btn.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        var k = (i + d + btns.length) % btns.length;
        show(k);
        btns[k].focus();
      });
      btns.push(btn);
      nav.appendChild(btn);
    });
    tabs.insertBefore(nav, tabs.firstChild);
    tabs.classList.add("is-ready");
    show(0);
  });
})();
