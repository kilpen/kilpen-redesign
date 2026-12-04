// Field Notes: menu, sub-menus, theme toggle, tabs, contents folding. No dependencies.
(function () {
  var root = document.documentElement;
  var narrow = window.matchMedia("(max-width: 959px)");

  // Mobile menu
  var menuBtn = document.querySelector(".mast__menu");
  var nav = document.getElementById("nav");
  var groups = [].slice.call(document.querySelectorAll(".nav__group > button"));
  function setGroup(btn, open) { btn.setAttribute("aria-expanded", open ? "true" : "false"); }
  function closeGroups(except) { groups.forEach(function (b) { if (b !== except) setGroup(b, false); }); }
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.textContent = open ? "Close" : "Menu";
      // On small screens the menu is a contents page: every group is listed open.
      groups.forEach(function (b) { setGroup(b, open); });
    });
  }
  groups.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = btn.getAttribute("aria-expanded") !== "true";
      if (!narrow.matches) closeGroups(btn);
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
    var label = function () { themeBtn.textContent = current() === "dark" ? "Light mode" : "Dark mode"; };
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

  // Tabs shortcode
  [].forEach.call(document.querySelectorAll(".tabs"), function (tabs, t) {
    var panels = [].slice.call(tabs.querySelectorAll(".tabs__panel"));
    if (panels.length < 2) return;
    var list = document.createElement("div");
    list.className = "tabs__list";
    list.setAttribute("role", "tablist");
    var btns = panels.map(function (panel, i) {
      var id = "tab-" + t + "-" + i;
      var b = document.createElement("button");
      b.type = "button";
      b.id = id;
      b.setAttribute("role", "tab");
      b.textContent = panel.getAttribute("data-tab-title") || "Tab " + (i + 1);
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", id);
      list.appendChild(b);
      return b;
    });
    function show(n, focus) {
      btns.forEach(function (b, i) {
        b.setAttribute("aria-selected", i === n ? "true" : "false");
        b.tabIndex = i === n ? 0 : -1;
        panels[i].hidden = i !== n;
      });
      if (focus) btns[n].focus();
    }
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () { show(i); });
      b.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") show((i + 1) % btns.length, true);
        if (e.key === "ArrowLeft") show((i - 1 + btns.length) % btns.length, true);
      });
    });
    tabs.classList.add("is-live");
    tabs.insertBefore(list, tabs.firstChild);
    show(0);
  });

  // Margin contents list: folded on small screens
  if (narrow.matches) {
    [].forEach.call(document.querySelectorAll("details.toc"), function (d) { d.open = false; });
  }
})();
