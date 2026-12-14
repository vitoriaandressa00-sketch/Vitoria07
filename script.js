/* =========================================================
   CONFIGURAÇÃO
   ========================================================= */

// Seu número com DDI 55 + DDD + número, só dígitos
const WHATSAPP = "5561993759853";

// Sufixo acrescentado à mensagem conforme o link da bio (?origem=pessoal / ?origem=profissional)
const ORIGENS = {
  pessoal: " (vim pelo perfil pessoal)",
  profissional: " (vim pelo perfil profissional)",
};

/* ========================================================= */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Links do WhatsApp ---------- */
  var params = new URLSearchParams(window.location.search);
  var origem = (params.get("origem") || "").toLowerCase().trim();
  var sufixo = ORIGENS[origem] || "";

  document.querySelectorAll("[data-wa]").forEach(function (link) {
    var msg = (link.getAttribute("data-msg") || "Oi, Vitória! Vim pela sua página 🎬") + sufixo;
    link.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
    link.target = "_blank";
    link.rel = "noopener";
  });

  /* ---------- Depoimentos ainda não preenchidos ----------
     Cards com marcadores [ ] ficam escondidos; sem nenhum card real, a seção inteira some. */
  var reviewsSection = document.querySelector("[data-reviews]");
  if (reviewsSection) {
    var cards = reviewsSection.querySelectorAll(".review");
    var real = 0;
    cards.forEach(function (card) {
      if (/\[(DEPOIMENTO|NOME|NEGÓCIO)/.test(card.textContent)) card.hidden = true;
      else real++;
    });
    if (real === 0) reviewsSection.hidden = true;
  }

  /* ---------- Reveal ao rolar ---------- */
  var reveals = document.querySelectorAll(".reveal");
  var credits = document.querySelector(".credits");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
    if (credits) credits.classList.add("is-rolling");
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) { io.observe(el); });

    if (credits) {
      var creditsIo = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          credits.classList.add("is-rolling");
          creditsIo.disconnect();
        }
      }, { threshold: 0.2 });
      creditsIo.observe(credits);
    }
  }

  /* ---------- Botão flutuante ----------
     Aparece depois que o botão da abertura sai da tela
     e some quando o CTA final está visível (para não duplicar). */
  var fab = document.getElementById("fab");
  var heroCta = document.getElementById("hero-cta");
  var finalCta = document.getElementById("final-cta");

  if (fab && heroCta && finalCta && "IntersectionObserver" in window) {
    var heroGone = false;
    var finalVisible = false;
    var update = function () { fab.classList.toggle("is-shown", heroGone && !finalVisible); };

    new IntersectionObserver(function (entries) {
      var e = entries[0];
      heroGone = !e.isIntersecting && e.boundingClientRect.top < 0;
      update();
    }).observe(heroCta);

    new IntersectionObserver(function (entries) {
      finalVisible = entries[0].isIntersecting;
      update();
    }, { threshold: 0.4 }).observe(finalCta);
  } else if (fab) {
    fab.classList.add("is-shown");
  }
})();
