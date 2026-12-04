// Correspondence: menu, sub-menus, theme toggle, tabs. No dependencies.
(function () {
  var root = document.documentElement;
  var narrow = window.matchMedia("(max-width: 61.99rem)");

  var menuBtn = document.querySelector(".top__menu");
  var nav = document.getElementById("nav");
  var groups = [].slice.call(document.querySelectorAll(".nav__group > button"));
  function setGroup(btn, open) { btn.setAttribute("aria-expanded", open ? "true" : "false"); }
  function closeGroups(except) { groups.forEach(function (b) { if (b !== except) setGroup(b, false); }); }
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.textContent = open ? "Close" : "Menu";
    });
  }
  groups.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      if (narrow.matches) return; // on small screens every group is listed open
      e.stopPropagation();
      var open = btn.getAttribute("aria-expanded") !== "true";
      closeGroups(btn);
      setGroup(btn, open);
    });
  });
  document.addEventListener("click", function (e) {
    if (!narrow.matches && !e.target.closest(".nav__group")) closeGroups();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var openBtn = groups.filter(function (b) { return b.getAttribute("aria-expanded") === "true"; })[0];
    if (!narrow.matches && openBtn) { setGroup(openBtn, false); openBtn.focus(); }
    else if (narrow.matches && nav && nav.classList.contains("is-open")) { menuBtn.click(); menuBtn.focus(); }
  });

  // Theme toggle (follows the system until the reader chooses)
  var themeBtn = document.querySelector("[data-theme-toggle]");
  if (themeBtn) {
    var dark = window.matchMedia("(prefers-color-scheme: dark)");
    var current = function () { return root.getAttribute("data-theme") || (dark.matches ? "dark" : "light"); };
    var label = function () {
      var next = current() === "dark" ? "Light" : "Dark";
      themeBtn.textContent = next;
      themeBtn.setAttribute("aria-label", "Switch to " + next.toLowerCase() + " mode");
    };
    themeBtn.hidden = false;
    label();
    themeBtn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("kp-theme", next); } catch (e) {}
      label();
    });
    if (dark.addEventListener) dark.addEventListener("change", label);
  }

  // Tabs shortcode: panels become a tablist
  [].forEach.call(document.querySelectorAll(".tabs"), function (tabs, t) {
    var panels = [].slice.call(tabs.querySelectorAll(".tabs__panel"));
    if (panels.length < 2) return;
    var list = document.createElement("div");
    list.className = "tabs__list";
    list.setAttribute("role", "tablist");
    var buttons = panels.map(function (panel, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.id = "tab-" + t + "-" + i;
      b.setAttribute("role", "tab");
      b.textContent = panel.getAttribute("data-tab-title") || "Tab " + (i + 1);
      panel.id = "panel-" + t + "-" + i;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", b.id);
      b.setAttribute("aria-controls", panel.id);
      list.appendChild(b);
      return b;
    });
    function select(n, focus) {
      buttons.forEach(function (b, i) {
        b.setAttribute("aria-selected", i === n ? "true" : "false");
        b.tabIndex = i === n ? 0 : -1;
        panels[i].hidden = i !== n;
      });
      if (focus) buttons[n].focus();
    }
    buttons.forEach(function (b, i) {
      b.addEventListener("click", function () { select(i); });
      b.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") select((i + 1) % buttons.length, true);
        if (e.key === "ArrowLeft") select((i - 1 + buttons.length) % buttons.length, true);
      });
    });
    tabs.insertBefore(list, panels[0]);
    tabs.classList.add("tabs--live");
    select(0);
  });
})();
