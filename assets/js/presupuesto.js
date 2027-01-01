/* ==========================================================================
   Kristhian López — Formulario de presupuesto / contacto
   Sin backend: valida, compone el mensaje y lo envía por WhatsApp o correo.
   Incluye copiado al portapapeles y borrador local (localStorage).
   ========================================================================== */
(function () {
  "use strict";

  var form = document.getElementById("briefForm");
  if (!form) return;

  var WHATSAPP_NUMBER = "584124010520"; // wa.me en formato internacional, sin "+" ni espacios
  var EMAIL = "kristhianlizzardo@gmail.com";
  var DRAFT_KEY = "kl_brief_draft_v1";

  var statusEl = document.getElementById("briefStatus");
  var copyBtn = document.getElementById("briefCopy");
  var mailBtn = document.getElementById("briefMail");
  var resetBtn = document.getElementById("briefReset");

  /* Orden y etiquetas del mensaje (replica el orden del cuestionario) */
  var GROUPS = [
    {
      title: "1. Contacto",
      fields: [
        { name: "nombre", label: "Nombre" },
        { name: "email", label: "Email" },
        { name: "pais", label: "País" },
        { name: "conocio", label: "Cómo nos conoció" }
      ]
    },
    {
      title: "2. Producto o servicio",
      fields: [
        { name: "producto", label: "Producto/servicio" },
        { name: "sector", label: "Sector" },
        { name: "mercado", label: "Mercado" },
        { name: "tamano", label: "Tamaño de la empresa" },
        { name: "plan", label: "Plan de negocio" },
        { name: "diferencial", label: "Diferencial" },
        { name: "canales", label: "Canales de comercialización" },
        { name: "web", label: "Web / redes" }
      ]
    },
    {
      title: "3. Marca",
      fields: [
        { name: "por_que", label: "Por qué trabajar la marca" },
        { name: "alcance", label: "Alcance solicitado", multi: true },
        { name: "nombre_marca", label: "Nombre de la marca" },
        { name: "aplicaciones", label: "Aplicaciones que necesita" }
      ]
    },
    {
      title: "4. Inversión y tiempos",
      fields: [
        { name: "presupuesto", label: "Presupuesto" },
        { name: "presupuesto_otro", label: "Presupuesto (monto libre)" },
        { name: "estudio_previo", label: "Trabajó antes con estudio" },
        { name: "fecha_limite", label: "Fecha límite" },
        { name: "comentarios", label: "Comentarios" }
      ]
    }
  ];

  /* ---------------- Utilidades de lectura ---------------- */

  function checkedValues(name) {
    var nodes = form.querySelectorAll('input[name="' + name + '"]:checked');
    return Array.prototype.map.call(nodes, function (n) { return n.value; });
  }

  function fieldValue(f) {
    if (f.multi) return checkedValues(f.name).join(", ");
    var radios = form.querySelectorAll('input[type="radio"][name="' + f.name + '"]');
    if (radios.length) {
      var checked = form.querySelector('input[type="radio"][name="' + f.name + '"]:checked');
      return checked ? checked.value : "";
    }
    var el = form.elements[f.name];
    return el ? String(el.value || "").trim() : "";
  }

  function formatDate(v) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) {
      var p = v.split("-");
      return p[2] + "/" + p[1] + "/" + p[0];
    }
    return v;
  }

  function buildData() {
    return GROUPS.map(function (g) {
      var lines = g.fields.map(function (f) {
        var v = fieldValue(f);
        if (f.name === "fecha_limite" && v) v = formatDate(v);
        if (!v) v = "—";
        return { label: f.label, value: v };
      });
      return { title: g.title, lines: lines };
    });
  }

  function buildMessage(forWhatsApp) {
    var rule = "────────────────────";
    var out = [];
    out.push(forWhatsApp ? "*SOLICITUD DE PRESUPUESTO*" : "SOLICITUD DE PRESUPUESTO");
    out.push("Portafolio · Kristhian López");
    out.push(rule);
    buildData().forEach(function (g) {
      out.push("");
      out.push(forWhatsApp ? "*" + g.title.toUpperCase() + "*" : g.title.toUpperCase());
      g.lines.forEach(function (l) {
        var val = String(l.value).replace(/\r?\n/g, "\n   ");
        if (forWhatsApp) out.push("• *" + l.label + ":* " + val);
        else out.push("• " + l.label + ": " + val);
      });
    });
    out.push("");
    out.push(rule);
    out.push("Enviado desde kristhianlizzardo.github.io");
    return out.join("\n");
  }

  /* ---------------- Estado visual ---------------- */

  function setStatus(msg, type) {
    if (!statusEl) return;
    statusEl.textContent = msg || "";
    statusEl.className = "brief__status" + (type ? " is-" + type : "");
  }

  function clearInvalidGroup(name) {
    Array.prototype.forEach.call(form.querySelectorAll('[name="' + name + '"]'), function (n) {
      n.removeAttribute("aria-invalid");
    });
  }

  form.addEventListener("invalid", function (e) {
    var el = e.target;
    if (el && el.setAttribute) el.setAttribute("aria-invalid", "true");
  }, true);

  function clearErrorStatus() {
    if (statusEl && statusEl.classList.contains("is-error")) setStatus("", "");
  }

  function refreshRequiredGroups() {
    // Resalta los grupos de radios obligatorios que aún no tienen respuesta.
    Array.prototype.forEach.call(form.querySelectorAll('.chips[role="radiogroup"]'), function (g) {
      if (!g.querySelector("input[required]")) return;
      g.classList.toggle("chips--error", !g.querySelector("input:checked"));
    });
    var consent = form.querySelector('input[name="acepto"]');
    if (consent) {
      var box = consent.closest(".check");
      if (box) box.classList.toggle("check--error", !consent.checked);
    }
  }

  form.addEventListener("input", function (e) {
    var el = e.target;
    if (el && el.removeAttribute) el.removeAttribute("aria-invalid");
    clearErrorStatus();
    scheduleDraftSave();
  });

  form.addEventListener("change", function (e) {
    var el = e.target;
    if (el && el.removeAttribute) {
      el.removeAttribute("aria-invalid");
      if (el.name && (el.type === "radio" || el.type === "checkbox")) clearInvalidGroup(el.name);
    }
    clearErrorStatus();
    refreshRequiredGroups();
    scheduleDraftSave();
  });

  function markInvalid() {
    Array.prototype.forEach.call(form.querySelectorAll(":invalid"), function (el) {
      if (el.willValidate) el.setAttribute("aria-invalid", "true");
    });
    refreshRequiredGroups();
  }

  /* ---------------- Acciones de envío ---------------- */

  function openBlank(url) {
    var a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function copyText(text, cb) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { cb(true); },
        function () { fallbackCopy(); }
      );
    } else {
      fallbackCopy();
    }
    function fallbackCopy() {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        cb(ok);
      } catch (err) {
        cb(false);
      }
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Campo trampa para bots: si viene lleno, no se hace nada visible.
    var hp = form.elements.website;
    if (hp && hp.value) {
      setStatus("Solicitud preparada.", "ok");
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      markInvalid();
      setStatus("Faltan campos obligatorios (marcados con *). Revisa el formulario.", "error");
      var first = form.querySelector(":invalid");
      if (first && first.focus) {
        try { first.focus({ preventScroll: false }); } catch (err) { first.focus(); }
      }
      return;
    }

    refreshRequiredGroups();
    var msg = buildMessage(true);
    openBlank("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg));
    setStatus("Se abrió WhatsApp con tu solicitud ordenada. Revisa el mensaje y pulsa «Enviar» en WhatsApp.", "ok");
  });

  if (mailBtn) {
    mailBtn.addEventListener("click", function () {
      if (!form.checkValidity()) {
        form.reportValidity();
        markInvalid();
        setStatus("Completa los campos obligatorios antes de enviar por correo. Si prefieres, usa «Copiar texto».", "error");
        return;
      }
      var msg = buildMessage(false);
      var nombre = fieldValue({ name: "nombre" }) || "Proyecto";
      var subject = "Solicitud de presupuesto — " + nombre;
      copyText(msg, function (copied) {
        var mailto = "mailto:" + EMAIL +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(msg);
        window.location.href = mailto;
        setStatus(
          copied
            ? "Tu correo se abrirá con la solicitud. El texto completo también quedó copiado por si el cliente de correo lo recorta."
            : "Tu correo se abrirá con la solicitud.",
          "ok"
        );
      });
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var msg = buildMessage(false);
      copyText(msg, function (ok) {
        setStatus(
          ok ? "Solicitud copiada al portapapeles." : "No se pudo copiar automáticamente; selecciona el texto y cópialo manualmente.",
          ok ? "ok" : "error"
        );
      });
    });
  }

  /* ---------------- Limpiar (dos clics) ---------------- */

  var resetArmed = false;
  var resetTimer = null;
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (!resetArmed) {
        resetArmed = true;
        resetBtn.textContent = "Confirmar limpieza";
        resetBtn.classList.add("is-armed");
        setStatus("Se borrarán todas las respuestas y el borrador guardado. Vuelve a pulsar para confirmar.", "error");
        resetTimer = window.setTimeout(function () {
          resetArmed = false;
          resetBtn.textContent = "Limpiar formulario";
          resetBtn.classList.remove("is-armed");
        }, 3500);
        return;
      }
      window.clearTimeout(resetTimer);
      resetArmed = false;
      resetBtn.textContent = "Limpiar formulario";
      resetBtn.classList.remove("is-armed");
      form.reset();
      Array.prototype.forEach.call(form.querySelectorAll("[aria-invalid]"), function (el) {
        el.removeAttribute("aria-invalid");
      });
      Array.prototype.forEach.call(form.querySelectorAll(".chips--error"), function (g) {
        g.classList.remove("chips--error");
      });
      var checkError = form.querySelector(".check--error");
      if (checkError) checkError.classList.remove("check--error");
      try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
      setStatus("Formulario limpiado.", "ok");
    });
  }

  /* ---------------- Borrador local ---------------- */

  var saveTimer = null;
  function scheduleDraftSave() {
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(saveDraft, 250);
  }

  function saveDraft() {
    try {
      var data = {};
      var fd = new FormData(form);
      fd.forEach(function (v, k) {
        if (k === "website" || k === "acepto") return;
        if (Object.prototype.hasOwnProperty.call(data, k)) data[k] = [].concat(data[k], v);
        else data[k] = v;
      });
      localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
    } catch (e) { /* almacenamiento no disponible */ }
  }

  function restoreDraft() {
    var raw = null;
    try { raw = localStorage.getItem(DRAFT_KEY); } catch (e) { return; }
    if (!raw) return;
    var data;
    try { data = JSON.parse(raw); } catch (e) { return; }

    Object.keys(data).forEach(function (k) {
      if (k === "website" || k === "acepto") return;
      var nodes = form.querySelectorAll('[name="' + k + '"]');
      if (!nodes.length) return;
      var vals = [].concat(data[k]);
      var first = nodes[0];
      if (first.type === "radio" || first.type === "checkbox") {
        Array.prototype.forEach.call(nodes, function (n) {
          n.checked = vals.indexOf(n.value) !== -1;
        });
      } else if (first.tagName === "TEXTAREA" || first.type === "text" || first.type === "email" || first.type === "date" || first.type === "search" || first.type === "tel" || first.type === "url") {
        first.value = vals[0] || "";
      }
    });
  }

  restoreDraft();
})();
