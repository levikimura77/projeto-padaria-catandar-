const root = document.documentElement;
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const mobile = window.matchMedia("(max-width: 840px)");
const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.querySelector("span").textContent = open ? "×" : "☰";
  nav.classList.toggle("is-open", open);
}

root.classList.add("enhanced");
menuToggle.hidden = false;
menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
nav.addEventListener("click", event => {
  if (!event.target.closest("a") || !nav.classList.contains("is-open")) return;
  const target = document.querySelector(event.target.closest("a").hash);
  setMenu(false);
  target?.setAttribute("tabindex", "-1");
  target?.focus({ preventScroll: true });
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !nav.classList.contains("is-open")) return;
  setMenu(false);
  menuToggle.focus();
});
document.addEventListener("pointerdown", event => {
  if (!event.target.closest(".site-header")) setMenu(false);
});
mobile.addEventListener("change", () => setMenu(false));

const marquee = document.querySelector(".marquee");
const marqueeToggle = marquee.querySelector("button");
marquee.dataset.paused = "false";
marqueeToggle.hidden = false;
marqueeToggle.addEventListener("click", () => {
  const paused = marquee.dataset.paused === "false";
  marquee.dataset.paused = String(paused);
  marqueeToggle.setAttribute("aria-label", paused ? "Retomar faixa animada" : "Pausar faixa animada");
  marqueeToggle.setAttribute("aria-pressed", String(paused));
  marqueeToggle.firstElementChild.textContent = paused ? "▷" : "Ⅱ";
});
new IntersectionObserver(([entry]) => {
  marquee.dataset.inView = String(entry.isIntersecting);
}).observe(marquee);

const rail = document.querySelector(".gallery-rail");
const railControls = document.querySelector(".gallery-controls");
const railPrev = railControls.querySelector("[data-rail-prev]");
const railNext = railControls.querySelector("[data-rail-next]");
const railProgress = document.querySelector(".rail-progress span");
let drag = null;
let blockPhotoClick = false;

function updateRail() {
  const range = Math.max(0, rail.scrollWidth - rail.clientWidth);
  const position = Math.min(range, Math.max(0, rail.scrollLeft));
  const fraction = rail.clientWidth / rail.scrollWidth;
  railPrev.disabled = position < 2;
  railNext.disabled = range - position < 2;
  railProgress.style.width = fraction * 100 + "%";
  railProgress.style.transform = "translateX(" + (position / rail.scrollWidth / fraction * 100) + "%)";
}

function moveRail(direction) {
  const [first, second] = rail.children;
  rail.scrollBy({ left: (second.offsetLeft - first.offsetLeft) * direction, behavior: motion.matches ? "instant" : "smooth" });
}

railControls.hidden = false;
railPrev.addEventListener("click", () => moveRail(-1));
railNext.addEventListener("click", () => moveRail(1));
rail.addEventListener("scroll", updateRail, { passive: true });
new ResizeObserver(updateRail).observe(rail);

rail.addEventListener("pointerdown", event => {
  blockPhotoClick = false;
  if (event.pointerType !== "mouse" || event.button !== 0 || event.ctrlKey || event.metaKey) return;
  drag = { pointer: event.pointerId, start: event.clientX, left: rail.scrollLeft, active: false };
});
rail.addEventListener("pointermove", event => {
  if (drag?.pointer !== event.pointerId) return;
  if (event.buttons !== 1) {
    finishDrag(event);
    return;
  }

  const distance = event.clientX - drag.start;
  if (!drag.active && Math.abs(distance) < 8) return;
  if (!drag.active) {
    drag.active = true;
    rail.setPointerCapture(event.pointerId);
    rail.dataset.dragging = "";
  }

  rail.scrollLeft = drag.left - distance;
  event.preventDefault();
});
function finishDrag(event) {
  if (drag?.pointer !== event.pointerId) return;
  blockPhotoClick = drag.active;
  drag = null;
  delete rail.dataset.dragging;
  if (rail.hasPointerCapture(event.pointerId)) rail.releasePointerCapture(event.pointerId);
}
rail.addEventListener("pointerup", finishDrag);
rail.addEventListener("pointercancel", finishDrag);
rail.addEventListener("lostpointercapture", finishDrag);
rail.addEventListener("dragstart", event => event.preventDefault());
rail.addEventListener("click", event => {
  if (!blockPhotoClick) return;
  blockPhotoClick = false;
  if (event.detail === 0) return;
  event.preventDefault();
  event.stopPropagation();
}, true);

const dialog = document.querySelector(".lightbox");
const dialogImage = dialog.querySelector("img");
const dialogCaption = dialog.querySelector(".lightbox-caption");
const photoLinks = [...rail.querySelectorAll("[data-photo]")];
let openedFrom;
let photoIndex;

function showPhoto(index) {
  photoIndex = (index + photoLinks.length) % photoLinks.length;
  const photo = photoLinks[photoIndex];
  dialogImage.src = photo.href;
  dialogImage.alt = photo.querySelector("img").alt;
  dialogCaption.textContent = (photoIndex + 1) + " / " + photoLinks.length + " · " + photo.dataset.title;
}

rail.addEventListener("click", event => {
  const photo = event.target.closest("[data-photo]");
  if (!photo || !dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  openedFrom = photo;
  showPhoto(photoLinks.indexOf(photo));
  dialog.showModal();
});
dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
dialog.querySelector("[data-photo-prev]").addEventListener("click", () => showPhoto(photoIndex - 1));
dialog.querySelector("[data-photo-next]").addEventListener("click", () => showPhoto(photoIndex + 1));
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") showPhoto(photoIndex - 1);
  if (event.key === "ArrowRight") showPhoto(photoIndex + 1);
});
dialog.addEventListener("close", () => openedFrom?.focus({ preventScroll: true }));

const segmenter = new Intl.Segmenter("pt-BR", { granularity: "grapheme" });

function prepareLetters(element) {
  const text = element.textContent;
  element.setAttribute("aria-label", text);
  const fragment = document.createDocumentFragment();

  for (const token of text.split(/(\s+)/u)) {
    if (!token || /^\s+$/u.test(token)) {
      fragment.append(token);
      continue;
    }

    const word = document.createElement("span");
    word.className = "react-word";
    word.setAttribute("aria-hidden", "true");
    for (const { segment } of segmenter.segment(token)) {
      const letter = document.createElement("span");
      letter.className = "react-letter";
      letter.textContent = segment;
      word.append(letter);
    }
    fragment.append(word);
  }

  element.replaceChildren(fragment);
  return [...element.querySelectorAll(".react-letter")];
}

const typedTitles = new Map();
document.querySelectorAll("[data-react]").forEach(element => {
  if (element.children.length) return;
  const letters = prepareLetters(element);
  if (element.hasAttribute("data-typewriter")) typedTitles.set(element, letters);
});
document.querySelectorAll(".gallery .section-title em").forEach(prepareLetters);

document.addEventListener("pointerover", event => {
  if (motion.matches || !pointer.matches) return;
  const letter = event.target.closest(".react-letter");
  if (!letter || letter.classList.contains("pending")) return;
  letter.classList.add("is-reacting");
  window.setTimeout(() => letter.classList.remove("is-reacting"), 290);
});

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const scenes = gsap.matchMedia();
  scenes.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.timeline({ defaults: { duration: .76, ease: "power3.out", clearProps: "transform,opacity" } })
      .from(".hero-frame", { clipPath: "inset(0 0 0 100%)", duration: 1.15, clearProps: "clipPath" }, 0)
      .from(".hero-media img", { scale: 1.11, duration: 1.5 }, 0)
      .from(".hero-location", { y: 14, opacity: 0 }, .08)
      .from(".hero-title [data-enter]", { yPercent: 100, stagger: .1 }, .14)
      .from(".hero-description, .hero-copy > div[data-enter], .hero-bottom", { y: 17, opacity: 0, stagger: .09 }, .37);

    for (const element of document.querySelectorAll("[data-reveal]")) {
      gsap.from(element, {
        y: 23, opacity: 0, duration: .63, ease: "power3.out", clearProps: "transform,opacity",
        scrollTrigger: { trigger: element, start: "top 94%", once: true }
      });
    }

    const typingTimers = [];
    for (const [title, letters] of typedTitles) {
      letters.forEach(letter => letter.classList.add("type-letter", "pending"));
      ScrollTrigger.create({
        trigger: title,
        start: "top 91%",
        once: true,
        onEnter: () => {
          letters.forEach((letter, index) => {
            typingTimers.push(window.setTimeout(() => {
              letters[index - 1]?.classList.remove("cursor");
              letter.classList.remove("pending");
              if (index < letters.length - 1) letter.classList.add("cursor");
            }, index * 47));
          });
        }
      });
    }

    gsap.fromTo(".about-frame img", { yPercent: -9 }, {
      yPercent: 0, ease: "none",
      scrollTrigger: { trigger: ".about-visual", start: "top bottom", end: "bottom top", scrub: true }
    });

    for (const frame of document.querySelectorAll(".about-frame, [data-photo-reveal]")) {
      gsap.from(frame, {
        clipPath: "inset(0 0 15% 0)", duration: .82, ease: "power3.out", clearProps: "clipPath",
        scrollTrigger: { trigger: frame, start: "top 94%", once: true }
      });
    }

    for (const card of document.querySelectorAll(".offer-card")) {
      gsap.from(card.children, {
        y: 18, opacity: 0, stagger: .09, duration: .63, ease: "power3.out", clearProps: "transform,opacity",
        scrollTrigger: { trigger: card, start: "top 92%", once: true }
      });
    }

    gsap.from(".rating-track i", {
      scaleX: 0, stagger: .07, duration: .72, ease: "power3.out", clearProps: "transform",
      scrollTrigger: { trigger: "[data-rating-list]", start: "top 93%", once: true }
    });

    gsap.fromTo(".gallery-rail li:nth-child(even)", { y: 19 }, {
      y: -9, ease: "none",
      scrollTrigger: { trigger: ".gallery-rail", start: "top bottom", end: "bottom top", scrub: true }
    });

    return () => {
      typingTimers.forEach(timer => window.clearTimeout(timer));
      for (const letters of typedTitles.values()) {
        letters.forEach(letter => letter.classList.remove("pending", "cursor"));
      }
    };
  });

  scenes.add("(min-width: 841px) and (prefers-reduced-motion: no-preference)", () => {
    const story = document.querySelector(".story");
    const chapters = gsap.utils.toArray(".story-chapter", story);
    const layers = gsap.utils.toArray(".story-layer", story);
    story.classList.add("has-scroll-photos");

    chapters.slice(1).forEach((chapter, index) => {
      const layer = layers[index + 1];
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: chapter, start: "top 86%", end: "top 48%", scrub: .24 }
      })
        .fromTo(layer, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)" }, 0)
        .fromTo(layer.querySelector("img"), { scale: 1.11 }, { scale: 1 }, 0);
    });

    return () => story.classList.remove("has-scroll-photos");
  });

  document.fonts.ready.then(() => ScrollTrigger.refresh());
}
