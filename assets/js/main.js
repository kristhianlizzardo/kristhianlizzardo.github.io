/* ==========================================================================
   Kristhian López — Portfolio · Interactividad (sin dependencias)
   Tema claro/oscuro, cabecera, menú móvil, scroll suave, nav activa y reveal
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------ */
  /* Tema claro / oscuro                                                */
  /* ------------------------------------------------------------------ */
  var themeBtn = document.getElementById("themeToggle");
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  var currentTheme = root.dataset.theme === "dark" ? "dark" : "light";

  function syncThemeUI(theme) {
    if (themeBtn) {
      var isDark = theme === "dark";
      themeBtn.setAttribute("aria-label", isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
      themeBtn.setAttribute("title", isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro");
    }
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#0b0b0c" : "#ffffff");
  }

  function applyTheme(theme, persist) {
    currentTheme = theme === "dark" ? "dark" : "light";
    if (currentTheme === "dark") root.dataset.theme = "dark";
    else root.removeAttribute("data-theme");
    if (persist) {
      try { localStorage.setItem("portfolio_theme", currentTheme); } catch (e) {}
    }
    syncThemeUI(currentTheme);
  }

  syncThemeUI(currentTheme);
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(currentTheme === "dark" ? "light" : "dark", true);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Cabecera: sombra al hacer scroll + ocultar al bajar                 */
  /* ------------------------------------------------------------------ */
  var header = document.getElementById("siteHeader");
  var lastY = window.pageYOffset || 0;
  var ticking = false;
  var menuOpen = false;

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (header) {
      header.classList.toggle("is-scrolled", y > 8);
      if (!menuOpen && !document.body.classList.contains("modal-open")) {
        if (y > lastY + 6 && y > 280) header.classList.add("is-hidden");
        else if (y < lastY - 6 || y < 120) header.classList.remove("is-hidden");
      }
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------ */
  /* Menú móvil off-canvas                                              */
  /* ------------------------------------------------------------------ */
  var menu = document.getElementById("mobileMenu");
  var burger = document.getElementById("burger");

  function setMenu(open) {
    if (!menu || !burger) return;
    menuOpen = open;
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    if (open) {
      menu.removeAttribute("inert");
      if (header) header.classList.remove("is-hidden");
    } else {
      menu.setAttribute("inert", "");
    }
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.classList.toggle("menu-open", open);
  }

  if (burger && menu) {
    setMenu(false);
    burger.addEventListener("click", function () {
      var willOpen = !menuOpen;
      setMenu(willOpen);
      if (willOpen) {
        var firstLink = menu.querySelector("a");
        if (firstLink) firstLink.focus({ preventScroll: true });
      } else {
        burger.focus({ preventScroll: true });
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Scroll suave para anclas internas                                  */
  /* ------------------------------------------------------------------ */
  document.addEventListener("click", function (ev) {
    var link = ev.target.closest ? ev.target.closest('a[href^="#"]') : null;
    if (!link) return;
    var hash = link.getAttribute("href");
    if (!hash) return;
    if (hash === "#") { ev.preventDefault(); return; }
    var target = null;
    try { target = document.querySelector(hash); } catch (e) { target = null; }
    if (!target) return;
    ev.preventDefault();
    if (menuOpen) setMenu(false);
    var headerH = header ? header.offsetHeight : 0;
    var top = target.getBoundingClientRect().top + (window.pageYOffset || 0) - headerH - 10;
    window.scrollTo({ top: Math.max(top, 0), behavior: reduceMotion ? "auto" : "smooth" });
    if (history.replaceState) history.replaceState(null, "", hash);
  });

  /* ------------------------------------------------------------------ */
  /* Enlace activo en la nav (solo en la página principal, con secciones)*/
  /* ------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));
  var isHome = !!document.getElementById("work") && !!document.getElementById("home");

  if (isHome && navLinks.length && "IntersectionObserver" in window) {
    var sectionMap = {};
    navLinks.forEach(function (a) {
      var id = (a.getAttribute("href") || "").replace("#", "");
      if (id) sectionMap[id] = a;
    });
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var active = sectionMap[entry.target.id];
        if (!active) return;
        navLinks.forEach(function (a) { a.classList.toggle("is-active", a === active); });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    Object.keys(sectionMap).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) navObserver.observe(sec);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Reveal al hacer scroll                                             */
  /* ------------------------------------------------------------------ */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  if (revealEls.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      var revealObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      revealEls.forEach(function (el) { revealObserver.observe(el); });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Escape cierra el menú móvil; resize limpia el menú                  */
  /* ------------------------------------------------------------------ */
  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "Escape" || !menuOpen) return;
    setMenu(false);
    if (burger) burger.focus({ preventScroll: true });
  });

  var resizeTimer = null;
  window.addEventListener("resize", function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      if (menuOpen && window.innerWidth > 1020) setMenu(false);
    }, 120);
  });
})();
