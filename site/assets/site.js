(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scene2 = document.getElementById("scene2");
  const posterFrame = document.querySelector(".poster-reveal__frame");
  const posterImage = document.querySelector(".poster-reveal__img");
  const posterVeil = document.querySelector(".poster-reveal__veil");
  const posterCaption = document.querySelector(".poster-reveal__caption");
  const transition = document.getElementById("scene3-transition");
  const scene3Copy = document.querySelector(".scene3-copy");
  const scene3Visual = document.querySelector(".scene3-visual");
  const cards = Array.from(document.querySelectorAll(".module-card"));

  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
  const ease = (value) => value * value * (3 - 2 * value);

  let ticking = false;

  function applyScene2() {
    if (!scene2 || !posterFrame || !posterImage || !posterVeil || !posterCaption) return;

    // Poster is intentionally static; remove scroll reveal.
    posterFrame.style.opacity = "1";
    posterFrame.style.transform = "none";
    posterFrame.style.clipPath = "none";
    posterImage.style.opacity = "1";
    posterImage.style.transform = "none";
    posterImage.style.clipPath = "none";
    posterVeil.style.opacity = "0.75";
    posterCaption.style.opacity = "1";
    posterCaption.style.transform = "none";
  }

  function applyScene3() {
    if (!transition || !scene3Copy || !scene3Visual) return;

    const rect = transition.getBoundingClientRect();
    const total = Math.max(1, transition.offsetHeight - window.innerHeight);
    const raw = clamp(-rect.top / total);
    const progress = reduceMotion.matches ? 1 : ease(raw);

    scene3Copy.style.opacity = String(progress);
    scene3Copy.style.transform = `translate3d(0, ${(1 - progress) * 40}px, 0) scale(${1 - progress * 0.02})`;

    scene3Visual.style.opacity = String(progress);
    scene3Visual.style.transform = `translate3d(0, ${(1 - progress) * 30}px, 0) scale(${1 - progress * 0.03})`;
    scene3Visual.style.clipPath = `inset(${Math.round((1 - progress) * 100)}% 0 0 0)`;

    cards.forEach((card, index) => {
      const start = 0.15 + index * 0.08;
      const cardProgress = clamp((progress - start) / 0.35);
      card.style.opacity = String(cardProgress);
      card.style.transform = `translate3d(0, ${(1 - cardProgress) * 24}px, 0)`;
    });
  }

  function update() {
    try {
      applyScene2();
    } catch (error) {
      console.error("Scene 2 reveal failed", error);
    }
    try {
      applyScene3();
    } catch (error) {
      console.error("Scene 3 reveal failed", error);
    }
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    update();
    ticking = false;
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  window.addEventListener("load", requestUpdate);

  reduceMotion.addEventListener?.("change", requestUpdate);
  requestUpdate();
})();

(() => {
  const modal = document.getElementById("threeModal");
  const frame = document.getElementById("threeFrame");
  if (!modal || !frame) return;

  const openers = Array.from(document.querySelectorAll("[data-3d-open]"));
  const closers = Array.from(document.querySelectorAll("[data-3d-close]"));
  let lastFocus = null;
  let scrolled = false;

  const apply3d = () => {
    try {
      const doc = frame.contentDocument;
      const layer = doc && doc.getElementById("threeLayer");
      const original = doc && doc.getElementById("originalLayer");
      if (!layer || !original) return false;
      layer.style.setProperty("opacity", "1", "important");
      original.style.setProperty("opacity", "0", "important");
      return true;
    } catch (e) {}
    return false;
  };

  const retry3d = () => {
    if (apply3d()) return;
    setTimeout(retry3d, 250);
  };

  const openModal = () => {
      lastFocus = document.activeElement;
      modal.hidden = false;
      document.body.classList.add("three-modal-open");
      try { frame.contentWindow.scrollTo(0, 420); } catch (e) {}
      setTimeout(retry3d, 120);
      const close = modal.querySelector("[data-3d-close]");
      if (close) close.focus();
    };

  const closeModal = () => {
    modal.hidden = true;
    document.body.classList.remove("three-modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  openers.forEach((el) => el.addEventListener("click", () => {
    openModal();
    apply3d();
    setTimeout(retry3d, 120);
    setTimeout(retry3d, 600);
  }));
  closers.forEach((el) => el.addEventListener("click", closeModal));
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
  frame.addEventListener("load", () => {
    if (scrolled) return;
    scrolled = true;
    try { frame.contentWindow.scrollTo(0, 420); } catch (e) {}
    setTimeout(retry3d, 900);
  });
})();
