/* soham-ui shell behaviour, framework-free. Include once, at the end of <body>, on every page.
   Every page: theme switch, status labels, clickable rows. Pages with the bar (.bar) also get: current screen and
   breadcrumb, the Back button, menus and the narrow-screen drawer, record tools, help (F1), Go to (Ctrl/Cmd K, F9),
   recent screens and keyboard shortcuts.
   Hooks it reads: #fn a[data-fid][data-title][data-group] (one per screen; the first .fn-item > a is the home page),
   [data-back], [data-crumb], [data-crumb-sep], [data-screen-title], .top, .fid-chip, #palette (data-search="/search",
   data-search-in="orders, items and customers"), #help-dlg, [data-theme-set], [data-tb=print|sign], #sign,
   [data-key=prev|next], tr[data-href], button[data-verb] with a select[name=action] in its form, html[data-post].
   Page titles read "Screen — Brand": the part before " — " is the screen's name. Storage keys start with "ui.". */
(function () {
  "use strict";
  var root = document.documentElement;
  function save(store, k, v) { try { store.setItem(k, v); } catch (e) { /* private window */ } }

  // ---- theme: light / dark / night. The <head> script applies the saved choice before the first paint.
  function syncTheme() {
    var t = root.getAttribute("data-theme") || "light";
    document.querySelectorAll("[data-theme-set]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.themeSet === t); });
  }
  document.querySelectorAll("[data-theme-set]").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.dataset.themeSet;
      if (t === "light") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", t);
      save(localStorage, "ui.theme", t);
      syncTheme();
    });
  });
  syncTheme();

  // ---- status labels: <span class="status">APPROVED</span> gets an icon, a colour by meaning and sentence case,
  // so colour is never the only signal; final states are solid. Edit KIND for your domain's words: a word that
  // matches nothing stays a plain grey label. A label that already has an s-* class or data-i keeps them.
  var KIND = [
    [/^(RELEASED|POSTED|RECONCILED|COMPLETE|COMPLETED|DONE|PAID|DELIVERED|FULFILLED|RESOLVED|SETTLED|WON|CONFORMS|PASS|PASSED|ACCEPTED|RETURNED)$/, "s-done-ok", "check"],
    [/^(APPROVED|ACTIVE|VALID|GRANTED|CONFIRMED|ENABLED|PUBLISHED|PRINTED|SIGNED IN|ONLINE|EFFECTIVE|CURRENT|AVAILABLE|IN STOCK|IN CONTROL)$/, "s-ok", "check"],
    [/^(REJECTED|DECLINED|FAIL|FAILED|INVALID|CANCELLED|CANCELED|TERMINATED|WRITTEN OFF|DESTROYED|RECALLED|LOST|NOT RETURNED|OUT OF CONTROL)$/, "s-done-bad", "x"],
    [/^(OOS|OOT|REMOVED|ERROR|OUT OF STOCK)$/, "s-bad", "x"],
    [/^(EXPIRED|OBSOLETE|INACTIVE|DISABLED|ARCHIVED)$/, "s-done-grey", "expired"],
    [/^(OVERDUE|LATE|PAST DUE)$/, "s-bad", "clock"],
    [/^(ON HOLD|HOLD|PARKED|BLOCKED|LOCKED|SUSPENDED)$/, "s-hold", "pause"],
    [/^(QUARANTINE)$/, "s-warn", "lock"],
    [/^(UNDER TEST|SAMPLED)$/, "s-test", "flask"],
    [/^(PENDING.*|AWAITING.*|OPEN|DUE|DUE SOON|UNPAID|PARTLY PAID|INTERIM|APPROVED INTERIM|NEAR EXPIRY|RETEST|RETEST DUE|LOW STOCK|DECLARED)$/, "s-warn", "clock"],
    [/^(SUBMITTED|SENT|IN PROGRESS|IN PROCESS|PROCESSING|UNDER REVIEW|ASSIGNED|PRODUCED|PARTLY POSTED|PARTIAL|STAGED|ISSUED|IN TRANSIT|SHIPPED|DISPATCHED|REVIEWED|VERIFIED|PLANNED|SCHEDULED)$/, "s-test", "clock"],
    [/^(DRAFT|NEW|SUPERSEDED|VOIDED|CLOSED|NOT STARTED)$/, "", "dash"]];
  var ACRONYM = /^(QA|QC|PO|PR|SO|GRN|SKU|SLA|KYC|VAT|GST|TDS|OOS|OOT|CAPA|SOP|BOM|HR|IT|ID|UOM)$/;
  document.querySelectorAll(".status").forEach(function (s) {
    var raw = s.textContent.trim().replace(/_/g, " ").toUpperCase();
    if (!s.dataset.i && !/(^|\s)s-/.test(s.className)) {
      for (var i = 0; i < KIND.length; i++) if (KIND[i][0].test(raw)) {
        if (KIND[i][1]) s.classList.add(KIND[i][1]);
        s.dataset.i = KIND[i][2];
        break;
      }
    }
    var words = raw.split(" ").map(function (w) { return ACRONYM.test(w) ? w : w.toLowerCase(); }).join(" ");
    s.textContent = words.charAt(0).toUpperCase() + words.slice(1);
  });

  // ---- rows that open a record: a click anywhere on tr[data-href], except on the row's own links and controls
  document.addEventListener("click", function (e) {
    var tr = e.target.closest && e.target.closest("tr[data-href]");
    if (tr && !e.target.closest("a, button, input, select, textarea, label")) location.assign(tr.dataset.href);
  });

  var nav = document.getElementById("fn");
  if (!document.querySelector(".bar") || !nav) {  // signed out (sign-in page): the next sign-in starts a new trail
    try { sessionStorage.removeItem("ui.trail"); } catch (e) {}
    return;
  }

  var title = document.title.split(" — ")[0];
  document.querySelectorAll("[data-screen-title]").forEach(function (e) { e.textContent = title; });

  // ---- the current screen: its menu entry, department and function marked, and the breadcrumb
  var links = [].slice.call(nav.querySelectorAll("a[data-fid]"));
  var homeA = nav.querySelector(".fn-item > a[href]");
  var homePath = homeA ? homeA.pathname : "/";
  var path = location.pathname, here = path + location.search, best = null, score = 0;
  (homeA ? [homeA] : []).concat(links).forEach(function (a) {
    var p = a.pathname, q = a.search.slice(1), u = p + a.search;
    var s = u === here ? 1e6 : (p !== "/" && path.indexOf(p) === 0 ? p.length * 2 - (q && here.indexOf(q) < 0 ? 1 : 0) : 0);
    if (s > score) { best = a; score = s; }
  });
  if (best) {
    best.setAttribute("aria-current", "page");
    [".dept", ".fn-item"].forEach(function (sel) { var e = best.closest(sel); if (e) e.classList.add("here"); });
    var crumb = document.querySelector("[data-crumb]");
    if (best !== homeA && best.dataset.group && crumb) {
      crumb.textContent = best.dataset.group; crumb.hidden = false;
      var sep = document.querySelector("[data-crumb-sep]"); if (sep) sep.hidden = false;
    }
  }
  // the phone tab bar (emerald skin): the tab whose link is the current screen, or Home on the Desktop
  var cur = best ? best.pathname + best.search : here;
  document.querySelectorAll(".tabbar a[href]").forEach(function (a) {
    if (!a.hasAttribute("data-palette") && a.pathname + a.search === cur) a.setAttribute("aria-current", "page");
  });

  // ---- Back: the page you came from in this tab, opened fresh from the server so it shows what is saved now (the
  // browser's own back button may show an old copy). Forms you submitted are skipped; a reload changes nothing.
  var trail = [], posted = null;
  try {
    trail = JSON.parse(sessionStorage.getItem("ui.trail") || "[]");
    posted = sessionStorage.getItem("ui.posted"); sessionStorage.removeItem("ui.posted");
  } catch (e) {}
  if (posted) while (trail.length && trail[trail.length - 1].u === posted) trail.pop();
  if (trail.length > 1 && trail[trail.length - 2].u === here) trail.pop();                       // came back here
  else if (!trail.length || trail[trail.length - 1].u !== here) trail.push({u: here, t: title});  // a new page
  trail = trail.slice(-40);
  save(sessionStorage, "ui.trail", JSON.stringify(trail));
  document.addEventListener("submit", function (e) {  // after a save, Back skips the form that made it
    var f = e.target, to = new URL(f.action || location.href, location.href);
    if ((f.getAttribute("method") || "get").toLowerCase() === "post" || to.pathname === location.pathname) save(sessionStorage, "ui.posted", here);
  });
  // no page before this one in the tab (a new tab, a bookmark): the page's own "‹ Back to …" link, else its menu
  // screen, else the home page. The "‹" link itself gives way to the one Back button.
  var up = [].filter.call(document.querySelectorAll("main > p:first-of-type > a"), function (a) { return a.textContent.trim().charAt(0) === "‹"; })[0];
  var back = trail.length > 1 ? trail[trail.length - 2] : null;
  if (up) {
    if (!back) back = {u: up.getAttribute("href"), t: up.textContent.replace("‹", "").replace(/^\s*Back to\s*/, "").trim()};
    var para = up.parentNode; up.remove();
    if (para.firstChild && para.firstChild.nodeType === 3 && /^\s*·\s*$/.test(para.firstChild.textContent)) para.firstChild.remove();
    if (!para.textContent.trim()) para.remove();
  }
  if (!back && path !== homePath) {
    back = best && best !== homeA && best.pathname + best.search !== here ? {u: best.getAttribute("href"), t: best.dataset.title}
      : {u: homeA ? homeA.getAttribute("href") : "/", t: homeA ? homeA.textContent.trim() : "Desktop"};
  }
  var bb = document.querySelector("[data-back]");
  if (back && bb) {
    bb.hidden = false; bb.title = "Back to " + back.t; bb.setAttribute("aria-label", "Back to " + back.t);
    bb.addEventListener("click", function () { location.assign(back.u); });
    var top = document.querySelector(".top"); if (top) top.hidden = false;
  }
  window.addEventListener("pageshow", function (e) {  // restored from the browser's cache: fetch it again, never re-send a form
    if (e.persisted && !root.hasAttribute("data-post")) location.reload();
  });

  // ---- menus: pointing opens them; a click, Enter, Space or ↓ opens one and keeps it open; Esc, a click or focus
  // elsewhere closes it; → and ← move into and out of a department. Below 1080px the same lists are a drawer.
  var small = window.matchMedia("(max-width: 1080px)");
  function set(m, open) {
    m.classList.toggle("open", open);
    var b = m.querySelector(":scope > button");
    if (b) b.setAttribute("aria-expanded", open);
    if (!open) m.querySelectorAll(".dept.open").forEach(function (d) { set(d, false); });
  }
  function shut(keep) {  // in the drawer, open sections stay open
    document.querySelectorAll(".menu.open").forEach(function (m) { if (m !== keep && !(small.matches && nav.contains(m))) set(m, false); });
  }
  function place(d) {  // a department's screens open to its right, or to its left at the screen's edge, and stay on screen
    var fly = d.querySelector(".fly");
    if (!fly || small.matches) return;
    fly.classList.remove("flip"); fly.style.top = "";
    var r = fly.getBoundingClientRect();
    if (r.right > innerWidth - 8) fly.classList.add("flip");
    if (r.bottom > innerHeight - 8) fly.style.top = (fly.offsetTop - Math.min(r.bottom - innerHeight + 8, r.top - 60)) + "px";
  }
  function first(box) { var f = box && box.querySelector("a, button"); if (f) f.focus(); }
  document.querySelectorAll(".menu > button").forEach(function (b) {
    b.addEventListener("click", function () { var m = b.parentNode, open = !m.classList.contains("open"); shut(m); set(m, open); });
  });
  document.querySelectorAll(".dept > button").forEach(function (b) {
    b.addEventListener("click", function () {
      var d = b.parentNode, open = !d.classList.contains("open");
      d.parentNode.querySelectorAll(":scope > .dept.open").forEach(function (o) { if (o !== d) set(o, false); });
      place(d); set(d, open);
    });
  });
  // pointing at another menu or department closes the one opened by a click, and lets go of its focus
  document.querySelectorAll(".menu, .dept").forEach(function (m) {
    m.addEventListener("mouseenter", function () {
      if (small.matches) return;
      var dept = m.classList.contains("dept");
      if (dept) { place(m); m.parentNode.querySelectorAll(":scope > .dept.open").forEach(function (o) { if (o !== m) set(o, false); }); }
      else shut(m);
      var a = document.activeElement, owner = a && a.closest ? a.closest(dept ? ".dept" : ".menu") : null;
      if (owner && owner !== m && !owner.contains(m)) a.blur();
    });
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".menu")) shut(); });
  document.addEventListener("focusin", function (e) {
    document.querySelectorAll(".menu.open").forEach(function (m) { if (!m.contains(e.target) && !(small.matches && nav.contains(m))) set(m, false); });
  });
  document.querySelector(".bar").addEventListener("keydown", function (e) {
    var t = e.target, m = t.closest && t.closest(".menu");
    if (!m) return;
    var own = t.parentNode === m, fly = t.closest(".fly"), dept = t.parentNode.classList.contains("dept") ? t.parentNode : null;
    if (e.key === "Escape") {
      e.preventDefault();
      var to = fly ? fly.parentNode : m;
      set(to, false); to.querySelector(":scope > button").focus();
    } else if (own && e.key === "ArrowDown") {
      e.preventDefault(); shut(m); set(m, true); first(m.querySelector(".drop"));
    } else if (!own && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      var items = [].slice.call(t.closest("ul").querySelectorAll(":scope > li > a, :scope > li > button")), i = items.indexOf(t);
      if (i >= 0) { e.preventDefault(); items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus(); }
    } else if (dept && e.key === "ArrowRight") {
      e.preventDefault(); place(dept); set(dept, true); first(dept.querySelector(".fly"));
    } else if (fly && e.key === "ArrowLeft") {
      e.preventDefault(); set(fly.parentNode, false); fly.parentNode.querySelector(":scope > button").focus();
    }
  });
  var navBtn = document.querySelector("[data-nav]");
  function drawer(open) {
    root.classList.toggle("nav-open", open);
    if (navBtn) navBtn.setAttribute("aria-expanded", open);
    if (open) nav.querySelectorAll(".menu.here, .dept.here").forEach(function (h) { set(h, true); });
  }
  if (navBtn) navBtn.addEventListener("click", function () { drawer(!root.classList.contains("nav-open")); });
  var scrim = document.querySelector("[data-nav-close]");
  if (scrim) scrim.addEventListener("click", function () { drawer(false); });
  small.addEventListener("change", function () { drawer(false); document.querySelectorAll(".menu.open, .dept.open").forEach(function (m) { set(m, false); }); });

  // ---- a signing form's button names the action it signs (the selected option of its select[name=action])
  document.querySelectorAll("button[data-verb]").forEach(function (vb) {
    var sel = vb.form && vb.form.querySelector("select[name=action]");
    if (!sel) return;
    function name() { vb.lastChild.textContent = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : "Sign"; }
    sel.addEventListener("change", name); name();
  });

  // ---- record tools: Sign jumps to the page's signing section (#sign); Print prints the page
  var mainForm = document.querySelector("main form[method=post]:not([data-no-save])");
  var signSec = document.getElementById("sign"), signBtn = document.querySelector("[data-tb=sign]");
  if (signBtn && signSec) {
    signBtn.hidden = false;
    signBtn.addEventListener("click", function () {
      signSec.scrollIntoView({behavior: "smooth", block: "start"});
      var f = signSec.querySelector("a, input:not([type=hidden]):not([disabled]), select, textarea, button");
      if (f) f.focus({preventScroll: true});
    });
  }
  var pr = document.querySelector("[data-tb=print]");
  if (pr) pr.addEventListener("click", function () { window.print(); });

  // ---- help (F1)
  var dlg = document.getElementById("help-dlg");
  function openHelp() { if (dlg && dlg.showModal && !dlg.open) dlg.showModal(); }
  document.querySelectorAll("[data-help]").forEach(function (b) { b.addEventListener("click", openHelp); });

  // ---- the screens opened last (this browser only)
  var chip = document.querySelector(".fid-chip"), recent = [];
  try {
    recent = JSON.parse(localStorage.getItem("ui.recent") || "[]");
    var me = {t: title, u: here, id: chip ? chip.textContent.trim() : ""};
    localStorage.setItem("ui.recent", JSON.stringify([me].concat(recent.filter(function (r) { return r.u !== me.u; })).slice(0, 12)));
    recent = recent.filter(function (r) { return r.u !== me.u; });
  } catch (e) { /* private window: no recent list */ }

  // ---- Go to (Ctrl/Cmd K, F9): every screen in the menus, by name or form ID; anything else is a record search
  var pal = document.getElementById("palette");
  var search = pal ? pal.dataset.search || "" : "";
  function openPalette() {}
  if (pal) {
    var box = pal.querySelector("input"), list = pal.querySelector("ul"), sel = 0, shown = [];
    var screens = links.map(function (a) { return {t: a.dataset.title || a.textContent.trim(), u: a.pathname + a.search, id: a.dataset.fid || "", g: a.dataset.group || ""}; });
    var item = function (s, i) {
      var li = document.createElement("li"), a = document.createElement("a");
      a.href = s.u; a.id = "pal-" + i; a.setAttribute("role", "option");
      a.appendChild(document.createTextNode(s.t));
      if (s.g) { var g = document.createElement("small"); g.textContent = s.g; a.appendChild(g); }
      var f = document.createElement("span"); f.className = "fid"; f.textContent = s.id; a.appendChild(f);
      li.appendChild(a); return li;
    };
    var heading = function (text) { var li = document.createElement("li"); li.className = "grp"; li.setAttribute("role", "presentation"); li.textContent = text; return li; };
    var move = function (i) {
      if (!shown.length) return;
      sel = (i + shown.length) % shown.length;
      list.querySelectorAll("[role=option]").forEach(function (a, n) { a.setAttribute("aria-selected", n === sel); });
      var a = document.getElementById("pal-" + sel);
      box.setAttribute("aria-activedescendant", a.id);
      a.scrollIntoView({block: "nearest"});
    };
    var render = function () {
      var v = box.value.trim().toLowerCase(), groups = [];
      if (!v) {
        if (recent.length) groups.push(["Recent", recent.slice(0, 6)]);
        groups.push(["Screens", screens.slice(0, 10)]);
      } else {
        var hits = [];
        screens.forEach(function (s) {
          var id = s.id.toLowerCase(), t = s.t.toLowerCase(), g = s.g.toLowerCase();
          var r = id === v ? 0 : id.indexOf(v) === 0 ? 1 : t.indexOf(v) === 0 ? 2 : (" " + t).indexOf(" " + v) >= 0 ? 3 : t.indexOf(v) >= 0 || g.indexOf(v) >= 0 ? 4 : -1;
          if (r >= 0) hits.push([r, s]);
        });
        hits.sort(function (a, b) { return a[0] - b[0] || a[1].t.localeCompare(b[1].t); });
        if (hits.length) groups.push(["Screens", hits.slice(0, 30).map(function (h) { return h[1]; })]);
        if (search) {
          var q = box.value.trim();
          groups.push(["Records", [{t: "Find “" + q + "”" + (pal.dataset.searchIn ? " in " + pal.dataset.searchIn : ""),
                                    u: search + (search.indexOf("?") < 0 ? "?" : "&") + "q=" + encodeURIComponent(q), id: "FIND", g: ""}]]);
        }
      }
      list.textContent = ""; shown = [];
      groups.forEach(function (g) {
        list.appendChild(heading(g[0]));
        g[1].forEach(function (s) { list.appendChild(item(s, shown.length)); shown.push(s); });
      });
      move(0);
    };
    openPalette = function (e) { if (e && e.preventDefault) e.preventDefault(); if (pal.open) return; box.value = ""; render(); pal.showModal(); box.focus(); };
    document.querySelectorAll("[data-palette]").forEach(function (b) { b.addEventListener("click", openPalette); });
    box.addEventListener("input", render);
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); move(sel + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); move(sel - 1); }
      else if (e.key === "Enter" && shown.length) { e.preventDefault(); location.assign(shown[sel].u); }
    });
    pal.addEventListener("click", function (e) { if (e.target === pal) pal.close(); });  // a click on the backdrop
  }

  // ---- keys (list them in the help dialog): Ctrl/Cmd K or F9 Go to · F1 help · Ctrl/Cmd S save the page's form ·
  // Alt N new (accesskey on the New button) · Alt ↑ / ↓ previous / next record · Alt F find · Esc closes the drawer
  document.addEventListener("keydown", function (e) {
    var mod = e.ctrlKey || e.metaKey;
    if ((mod && e.code === "KeyK") || e.key === "F9") { e.preventDefault(); openPalette(); }
    else if (e.key === "F1") { e.preventDefault(); openHelp(); }
    else if (mod && e.code === "KeyS" && mainForm) { e.preventDefault(); if (mainForm.requestSubmit) mainForm.requestSubmit(); else mainForm.submit(); }
    else if (e.altKey && e.code === "KeyF" && search) { e.preventDefault(); location.assign(search); }
    else if (e.altKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
      var a = document.querySelector("[data-key=" + (e.key === "ArrowUp" ? "prev" : "next") + "]");
      if (a) { e.preventDefault(); location.assign(a.href); }
    } else if (e.key === "Escape" && root.classList.contains("nav-open")) drawer(false);
  });
})();
