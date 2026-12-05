(function () {
  "use strict";

  // Scroll-to-top button
  var toTop = document.querySelector(".scroll-to-top");
  function onScroll() {
    if (toTop) toTop.classList.toggle("visible", window.scrollY > 400);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Copy BibTeX
  var copyBtn = document.querySelector(".copy-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = document.getElementById("bibtex-code").textContent.trim();
      var label = copyBtn.querySelector(".copy-text");
      function done() {
        copyBtn.classList.add("copied");
        label.textContent = "Copied!";
        setTimeout(function () {
          copyBtn.classList.remove("copied");
          label.textContent = "Copy";
        }, 2000);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
        document.body.removeChild(ta);
      }
    });
  }

  // Result table tabs: a white chip glides to the selected tab
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  var tabList = document.querySelector(".tabs");
  var tabPill = document.querySelector(".tab-pill");
  function placeTabPill(instant) {
    if (!tabList || !tabPill) return;
    var sel = tabList.querySelector('.tab[aria-selected="true"]');
    if (!sel || !sel.offsetParent) return;
    if (instant) tabPill.classList.add("no-anim");
    tabPill.style.width = sel.offsetWidth + "px";
    tabPill.style.height = sel.offsetHeight + "px";
    tabPill.style.transform = "translate(" + sel.offsetLeft + "px," + sel.offsetTop + "px)";
    if (instant) { void tabPill.offsetWidth; tabPill.classList.remove("no-anim"); }
    tabList.classList.add("has-pill");
    // on narrow screens the list scrolls sideways: keep the selected tab in view
    var left = sel.offsetLeft, right = left + sel.offsetWidth;
    if (left < tabList.scrollLeft) tabList.scrollLeft = left - 8;
    else if (right > tabList.scrollLeft + tabList.clientWidth) tabList.scrollLeft = right - tabList.clientWidth + 8;
  }
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    placeTabPill(false);
    if (focus) tab.focus();
  }
  placeTabPill(true);
  window.addEventListener("resize", function () { placeTabPill(true); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { placeTabPill(true); });
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectTab(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") next = tabs[0];
      if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  });

  // Navbar: hide while scrolling down, spring back when scrolling up; reading progress;
  // a chip that glides to the hovered link and otherwise rests on the section in view.
  var nav = document.querySelector(".site-navbar");
  var linkBox = document.querySelector(".site-links");
  var pill = document.querySelector(".nav-pill");
  var bar = document.querySelector(".nav-progress");
  var links = Array.prototype.slice.call(document.querySelectorAll(".site-link[href^='#']"));
  var targets = links.map(function (l) { return document.getElementById(l.getAttribute("href").slice(1)); });
  var current = null;
  var hovering = null;

  function placePill(link) {
    if (!pill) return;
    if (!link || !link.offsetParent) { pill.classList.remove("on"); return; }
    var fresh = !pill.classList.contains("on");
    if (fresh) pill.classList.add("no-anim");
    pill.style.width = link.offsetWidth + "px";
    pill.style.height = link.offsetHeight + "px";
    pill.style.transform = "translate(" + link.offsetLeft + "px," + link.offsetTop + "px)";
    if (fresh) { void pill.offsetWidth; pill.classList.remove("no-anim"); }
    pill.classList.add("on");
  }

  function setCurrent(link) {
    if (link === current) return;
    current = link;
    links.forEach(function (l) { l.classList.toggle("is-active", l === link); });
    if (!hovering) placePill(current);
  }

  links.forEach(function (l) {
    // mouse only: a tap on a touch screen must not pin the chip to the tapped link
    l.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { hovering = l; placePill(l); } });
    l.addEventListener("focus", function () { placePill(l); });
    l.addEventListener("blur", function () { if (!hovering) placePill(current); });
  });
  if (linkBox) linkBox.addEventListener("pointerleave", function () { hovering = null; placePill(current); });

  // ...and when the reader rests on the text below the title, the bar tucks itself away
  var IDLE_MS = 1500;
  var idleTimer = 0;
  var navHover = false;
  function keyboardInNav() {
    try { return nav.matches(":has(:focus-visible)"); } catch (e) { return false; }
  }
  // ...and slides back as soon as the mouse comes near the top edge
  var mouseY = Infinity;
  function mouseNearTop() {
    return !!nav && mouseY <= nav.offsetHeight + 24;
  }
  function armIdle() {
    window.clearTimeout(idleTimer);
    if (!nav || navHover || window.scrollY < 80 || nav.classList.contains("is-hidden")) return;
    idleTimer = window.setTimeout(function () {
      if (navHover || window.scrollY < 80) return;
      if (keyboardInNav() || mouseNearTop()) { armIdle(); return; }
      nav.classList.add("is-hidden", "is-idle");
    }, IDLE_MS);
  }
  document.addEventListener("mousemove", function (e) {
    mouseY = e.clientY;
    if (mouseNearTop() && nav.classList.contains("is-hidden")) {
      nav.classList.remove("is-hidden", "is-idle");
      travel = 0;
      armIdle();
    }
  }, { passive: true });
  document.documentElement.addEventListener("mouseleave", function () { mouseY = Infinity; });
  if (nav) {
    nav.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "mouse") { navHover = true; window.clearTimeout(idleTimer); }
    });
    nav.addEventListener("pointerleave", function () { navHover = false; armIdle(); });
    nav.addEventListener("focusout", function () { armIdle(); });
  }

  var lastY = window.scrollY;
  var travel = 0;
  var ticking = false;
  function onNavScroll() {
    ticking = false;
    var y = Math.max(0, window.scrollY);
    var dy = y - lastY;
    lastY = y;
    if (nav) {
      if ((dy > 0 && travel < 0) || (dy < 0 && travel > 0)) travel = 0;
      travel += dy;
      if (y < 80 || travel < -10) nav.classList.remove("is-hidden", "is-idle");
      else if (travel > 24) { nav.classList.add("is-hidden"); nav.classList.remove("is-idle"); }
      nav.classList.toggle("is-scrolled", y > 8);
      armIdle();
    }
    var room = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = "scaleX(" + (room > 0 ? Math.min(1, y / room) : 0) + ")";
    var line = window.innerHeight * 0.35;
    var found = null;
    targets.forEach(function (t, k) {
      if (t && t.getBoundingClientRect().top <= line) found = links[k];
    });
    if (room > 0 && y >= room - 2 && found) found = links[links.length - 1];
    setCurrent(found);
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onNavScroll); }
  }, { passive: true });
  window.addEventListener("resize", function () { placePill(hovering || current); onNavScroll(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { placePill(hovering || current); });
  onNavScroll();

  // Metric chips pop in one after another when their card scrolls into view
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var chipLists = Array.prototype.slice.call(document.querySelectorAll(".chips"));
  if (chipLists.length && "IntersectionObserver" in window && !reduceMotion) {
    chipLists.forEach(function (ul) {
      Array.prototype.forEach.call(ul.children, function (li, k) { li.style.setProperty("--i", k); });
    });
    document.documentElement.classList.add("chips-anim");
    var chipIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var ul = entry.target;
        chipIO.unobserve(ul);
        ul.classList.add("in-view");
        window.setTimeout(function () { ul.classList.add("settled"); }, 600 + ul.children.length * 70);
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    chipLists.forEach(function (ul) { chipIO.observe(ul); });
  }

  // Respect reduced-motion preferences for the teaser loop
  var video = document.querySelector(".teaser-video");
  if (video && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.removeAttribute("autoplay");
    video.pause();
  }
})();
