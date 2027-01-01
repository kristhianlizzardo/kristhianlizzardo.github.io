/* ==========================================================================
   Páginas de proyecto · Lightbox de galería (sin dependencias)
   ========================================================================== */
(function () {
  "use strict";

  var triggers = Array.prototype.slice.call(document.querySelectorAll("a[data-full]"));
  if (!triggers.length) return;

  var items = triggers.map(function (a) {
    return {
      full: a.getAttribute("data-full") || a.getAttribute("href"),
      caption: a.getAttribute("data-caption") || ""
    };
  });

  var lb = document.createElement("div");
  lb.className = "lb";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Visor de imágenes del proyecto");
  lb.innerHTML =
    '<button class="lb__btn lb__close" type="button" aria-label="Cerrar visor">' +
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>' +
    "</button>" +
    '<button class="lb__btn lb__prev" type="button" aria-label="Imagen anterior">' +
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
    "</button>" +
    '<figure class="lb__figure">' +
      '<img class="lb__img" alt="" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">' +
      '<figcaption class="lb__cap"><span class="lb__caption"></span> <span class="lb__count"></span></figcaption>' +
    "</figure>" +
    '<button class="lb__btn lb__next" type="button" aria-label="Imagen siguiente">' +
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
    "</button>";
  document.body.appendChild(lb);

  var img = lb.querySelector(".lb__img");
  var caption = lb.querySelector(".lb__caption");
  var count = lb.querySelector(".lb__count");
  var btnClose = lb.querySelector(".lb__close");
  var btnPrev = lb.querySelector(".lb__prev");
  var btnNext = lb.querySelector(".lb__next");
  var current = 0;
  var lastTrigger = null;

  function render() {
    var item = items[current];
    img.src = item.full;
    img.alt = item.caption || "Imagen del proyecto";
    caption.textContent = item.caption || "";
    count.textContent = items.length > 1 ? (current + 1) + " / " + items.length : "";
    btnPrev.style.display = items.length > 1 ? "" : "none";
    btnNext.style.display = items.length > 1 ? "" : "none";
  }

  function open(index, trigger) {
    current = index;
    lastTrigger = trigger || document.activeElement;
    render();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    btnClose.focus({ preventScroll: true });
  }

  function close() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    img.removeAttribute("src");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  function go(delta) {
    if (items.length < 2) return;
    current = (current + delta + items.length) % items.length;
    render();
  }

  triggers.forEach(function (a, i) {
    a.addEventListener("click", function (ev) {
      ev.preventDefault();
      open(i, a);
    });
  });

  btnClose.addEventListener("click", close);
  btnPrev.addEventListener("click", function (ev) { ev.stopPropagation(); go(-1); });
  btnNext.addEventListener("click", function (ev) { ev.stopPropagation(); go(1); });

  lb.addEventListener("click", function (ev) {
    if (ev.target === lb) close();
  });

  document.addEventListener("keydown", function (ev) {
    if (!lb.classList.contains("is-open")) return;
    if (ev.key === "Escape") close();
    else if (ev.key === "ArrowLeft") go(-1);
    else if (ev.key === "ArrowRight") go(1);
  });
})();
