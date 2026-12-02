/**
 * reveal.js
 * Anima a entrada dos elementos com a classe ".reveal" quando eles
 * aparecem na tela (IntersectionObserver, sem bibliotecas).
 */
(function () {
  "use strict";

  var elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Sem suporte ou com movimento reduzido: mostra tudo imediatamente
  if (reduceMotion || !("IntersectionObserver" in window)) {
    elements.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach(function (el, index) {
    // Pequeno atraso em cascata para itens irmãos (cards e perguntas)
    el.style.transitionDelay = (index % 3) * 90 + "ms";
    observer.observe(el);
  });
})();
