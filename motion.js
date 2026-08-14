/* ==========================================================================
   COLOR WISE · Capa de movimiento
   --------------------------------------------------------------------------
   Sistema único de revelados al entrar en pantalla.
   Sin dependencias: IntersectionObserver + transiciones CSS (opacity,
   translate y clip-path), de modo que el navegador pueda componer en GPU.

   Uso desde el marcado:
     data-reveal="up | down | left | right | fade | mask-up | mask-down |
                  mask-left | mask-right | draw"
     data-reveal-delay="240"        retraso propio en ms
     data-reveal-group             revela sus hijos [data-reveal] en cascada
     data-reveal-step="90"         paso de la cascada en ms
     data-reveal-cap="6"           máximo de pasos acumulados

   Cada elemento se revela una sola vez y deja de observarse.
   ========================================================================== */
(function () {
  "use strict";

  var ROOT = document.documentElement;
  var REVEALED = "is-revealed";
  var SELECTOR = "[data-reveal], [data-reveal-group]";
  var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  var observer = null;
  var scanTimer = 0;

  /* Un elemento con máscara está recortado a cero, y en ese estado
     IntersectionObserver informa una intersección vacía: nunca se revelaría a
     sí mismo. Por eso la máscara se dispara desde su contenedor, y aquí se
     guarda qué elementos debe revelar cada disparador. */
  var triggers = new WeakMap();

  /* --- utilidades --------------------------------------------------------- */

  function collect() {
    return document.querySelectorAll(SELECTOR);
  }

  function isGroupChild(el) {
    var parent = el.parentElement;
    return !!(parent && parent.hasAttribute("data-reveal-group"));
  }

  function setDelay(el, ms) {
    if (!el.style.getPropertyValue("--cw-delay")) {
      el.style.setProperty("--cw-delay", ms + "ms");
    }
  }

  /* Al terminar el revelado con máscara liberamos el clip-path: el estado
     final no debe recortar sombras, cintas ni pies de foto. */
  function releaseMask(el) {
    var timer = 0;

    function clear() {
      el.style.clipPath = "none";
      el.removeEventListener("transitionend", done);
      window.clearTimeout(timer);
    }

    function done(event) {
      if (event.target !== el || event.propertyName !== "clip-path") return;
      clear();
    }

    el.addEventListener("transitionend", done);
    /* Si la transición no llega a ejecutarse (pestaña en segundo plano, por
       ejemplo) el recorte se libera igualmente y nada queda cortado. */
    timer = window.setTimeout(clear, 2600);
  }

  /* --- revelado ----------------------------------------------------------- */

  function revealGroup(group) {
    var step = Number(group.getAttribute("data-reveal-step") || 90);
    var cap = Number(group.getAttribute("data-reveal-cap") || 6);
    var children = group.children;
    var shown = 0;
    var child;
    var i;

    for (i = 0; i < children.length; i += 1) {
      child = children[i];
      if (!child.hasAttribute("data-reveal")) continue;
      setDelay(child, Math.min(shown, cap) * step);
      reveal(child);
      shown += 1;
    }
  }

  function reveal(el) {
    if (el.classList.contains(REVEALED)) return;

    var own = el.getAttribute("data-reveal-delay");
    if (own) setDelay(el, Number(own));

    var kind = el.getAttribute("data-reveal");
    if (kind && kind.indexOf("mask") === 0 && observer) releaseMask(el);

    el.classList.add(REVEALED);

    if (el.hasAttribute("data-reveal-group")) revealGroup(el);
  }

  function revealEverything() {
    var all = collect();
    for (var i = 0; i < all.length; i += 1) all[i].classList.add(REVEALED);
  }

  /* --- observación -------------------------------------------------------- */

  function isMask(el) {
    var kind = el.getAttribute("data-reveal");
    return !!kind && kind.indexOf("mask") === 0;
  }

  function triggerFor(el) {
    return isMask(el) && el.parentElement ? el.parentElement : el;
  }

  function watch(el) {
    var trigger = triggerFor(el);
    var targets = triggers.get(trigger);

    if (targets) {
      if (targets.indexOf(el) === -1) targets.push(el);
      return;
    }

    triggers.set(trigger, [el]);
    observer.observe(trigger);
  }

  function scan() {
    if (!observer) return;

    var all = collect();
    var el;

    for (var i = 0; i < all.length; i += 1) {
      el = all[i];
      if (el.classList.contains(REVEALED)) continue;
      /* Los hijos de un grupo los dispara el propio grupo, en cascada. */
      if (el.hasAttribute("data-reveal") && isGroupChild(el)) continue;
      watch(el);
    }
  }

  /* Se llama tras pintar contenido dinámico o cambiar de vista. El pequeño
     retardo evita que el scroll suave hacia arriba dispare medio catálogo. */
  function refresh() {
    if (!observer) {
      revealEverything();
      return;
    }

    window.clearTimeout(scanTimer);
    scanTimer = window.setTimeout(scan, 220);
  }

  function stop() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    window.clearTimeout(scanTimer);
    ROOT.classList.remove("cw-motion");
    revealEverything();
  }

  function start() {
    ROOT.classList.add("cw-motion-ready");

    if (!("IntersectionObserver" in window) || reduceQuery.matches) {
      stop();
      return;
    }

    ROOT.classList.add("cw-motion");

    observer = new IntersectionObserver(
      function (entries) {
        var targets;
        var i;
        var j;

        for (i = 0; i < entries.length; i += 1) {
          if (!entries[i].isIntersecting) continue;

          targets = triggers.get(entries[i].target) || [];
          for (j = 0; j < targets.length; j += 1) reveal(targets[j]);

          triggers.delete(entries[i].target);
          observer.unobserve(entries[i].target);
        }
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.05 },
    );

    scan();
    watchAmbient();
  }

  /* --- movimiento ambiental ----------------------------------------------
     El hero combina una capa desenfocada con mix-blend-mode y una deriva
     lenta de la fotografía. Mientras está en pantalla es un detalle barato,
     pero dejarlo corriendo con la página lejos obliga a repintar sin que
     nadie lo vea. Se pausa en cuanto sale del viewport. */

  function watchAmbient() {
    var ambient = document.querySelectorAll(".hero, .cw-pigment");
    if (!ambient.length || !("IntersectionObserver" in window)) return;

    var ambientObserver = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i += 1) {
          /* Se marca lo que está fuera de pantalla, no lo que está dentro:
             así, si el observador no llegara a responder, el movimiento
             sigue corriendo en lugar de quedarse congelado. */
          entries[i].target.classList.toggle("is-offscreen", !entries[i].isIntersecting);
        }
      },
      { rootMargin: "120px" },
    );

    for (var i = 0; i < ambient.length; i += 1) ambientObserver.observe(ambient[i]);
  }

  /* Si la persona activa "reducir movimiento" durante la visita, dejamos
     todo estable de inmediato. */
  if (typeof reduceQuery.addEventListener === "function") {
    reduceQuery.addEventListener("change", function () {
      if (reduceQuery.matches) stop();
    });
  }

  /* Salvaguarda de accesibilidad: navegando con el teclado se puede llegar a
     un enlace dentro de un bloque que todavía no se ha revelado. En ese caso
     se muestra de inmediato, para que el foco nunca quede sobre algo
     invisible. */
  document.addEventListener("focusin", function (event) {
    var el = event.target;

    while (el && el !== document.body) {
      if (el.hasAttribute && el.hasAttribute("data-reveal")) reveal(el);
      el = el.parentElement;
    }
  });

  window.ColorWiseMotion = { refresh: refresh, reveal: reveal };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
