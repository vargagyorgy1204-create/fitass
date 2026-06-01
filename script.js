const sectionTargets = [
  "about",
  "directions",
  "signup",
  "trainers",
  "location"
].map((id) => document.getElementById(id));

const navLinks = Array.from(document.querySelectorAll(".nav-link"));

const heroVideo = document.querySelector(".hero-video");
const heroSource = heroVideo ? heroVideo.querySelector("source") : null;

if (heroVideo && heroSource) {
  const heroPlaylist = [
    "assets/video/hero.mp4",
    "assets/video/hero-alt-1.mp4",
    "assets/video/hero-alt-2.mp4"
  ];

  const initialIndex = 2;
  let currentIndex = initialIndex;

  const playByIndex = (index) => {
    currentIndex = (index + heroPlaylist.length) % heroPlaylist.length;
    heroSource.setAttribute("src", heroPlaylist[currentIndex]);
    heroVideo.load();
    heroVideo.play().catch(() => {});
  };

  heroVideo.addEventListener("ended", () => {
    playByIndex(currentIndex + 1);
  });

  heroVideo.addEventListener("error", () => {
    playByIndex(currentIndex + 1);
  });

  playByIndex(initialIndex);
}

function setActiveLink() {
  const scrollY = window.scrollY + 160;
  let activeId = "about";

  sectionTargets.forEach((section) => {
    if (section && section.offsetTop <= scrollY) {
      activeId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute("href") || "";
    link.classList.toggle("active", href === `#${activeId}`);
  });
}

setActiveLink();
window.addEventListener("scroll", setActiveLink, { passive: true });

const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => revealObserver.observe(item));

function createSlider(sliderEl, autoMs = 3000) {
  if (!sliderEl) return;

  const configuredSpeed = Number(sliderEl.dataset.speed);
  if (Number.isFinite(configuredSpeed) && configuredSpeed >= 800) {
    autoMs = configuredSpeed;
  }

  const track = sliderEl.querySelector(".slider-track");
  const slides = Array.from(sliderEl.querySelectorAll(".slide"));
  const dotsWrap = sliderEl.querySelector(".slider-dots");
  let current = 0;
  let timer = null;
  let startX = 0;
  let isDragging = false;

  function renderDots() {
    dotsWrap.innerHTML = "";
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.className = "slider-dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `${i + 1}. dia`);
      dot.addEventListener("click", () => {
        goTo(i);
        restart();
      });
      dotsWrap.appendChild(dot);
    });
  }

  function updateDots() {
    Array.from(dotsWrap.children).forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
    });
  }

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    updateDots();
  }

  function next() {
    goTo(current + 1);
  }

  function startAuto() {
    timer = setInterval(next, autoMs);
  }

  function stopAuto() {
    clearInterval(timer);
    timer = null;
  }

  function restart() {
    stopAuto();
    startAuto();
  }

  sliderEl.addEventListener("pointerdown", (event) => {
    isDragging = true;
    startX = event.clientX;
    stopAuto();
    sliderEl.setPointerCapture(event.pointerId);
  });

  sliderEl.addEventListener("pointerup", (event) => {
    if (!isDragging) return;
    const distance = event.clientX - startX;
    if (distance > 50) goTo(current - 1);
    if (distance < -50) goTo(current + 1);
    isDragging = false;
    restart();
    sliderEl.releasePointerCapture(event.pointerId);
  });

  sliderEl.addEventListener("pointercancel", () => {
    isDragging = false;
    restart();
  });

  sliderEl.addEventListener("mouseenter", stopAuto);
  sliderEl.addEventListener("mouseleave", startAuto);

  renderDots();
  goTo(0);
  startAuto();
}

function createAbout3DCarousel(root, autoMs = 2600) {
  if (!root) return;

  const configuredSpeed = Number(root.dataset.speed);
  if (Number.isFinite(configuredSpeed) && configuredSpeed >= 1000) {
    autoMs = configuredSpeed;
  }

  const stage = root.querySelector(".about-carousel-stage");
  const cards = Array.from(root.querySelectorAll(".about-card"));
  const dotsWrap = root.querySelector(".about-carousel-dots");
  const prevBtn = root.querySelector("[data-about-prev]");
  const nextBtn = root.querySelector("[data-about-next]");

  if (!stage || !dotsWrap || cards.length < 2) return;

  let current = 0;
  let timer = null;
  let dragStartX = 0;
  let dragging = false;

  function updateDots() {
    Array.from(dotsWrap.children).forEach((dot, index) => {
      dot.classList.toggle("active", index === current);
    });
  }

  function updateCards() {
    cards.forEach((card, index) => {
      const prevIndex = (current - 1 + cards.length) % cards.length;
      const nextIndex = (current + 1) % cards.length;

      card.classList.remove("is-active", "is-prev", "is-next", "is-hidden");

      if (index === current) {
        card.classList.add("is-active");
      } else if (index === prevIndex) {
        card.classList.add("is-prev");
      } else if (index === nextIndex) {
        card.classList.add("is-next");
      } else {
        card.classList.add("is-hidden");
      }
    });

    updateDots();
  }

  function goTo(index) {
    current = (index + cards.length) % cards.length;
    updateCards();
  }

  function next() {
    goTo(current + 1);
  }

  function prev() {
    goTo(current - 1);
  }

  function stopAuto() {
    clearInterval(timer);
    timer = null;
  }

  function startAuto() {
    stopAuto();
    timer = setInterval(next, autoMs);
  }

  function restartAuto() {
    startAuto();
  }

  function renderDots() {
    dotsWrap.innerHTML = "";
    cards.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "about-dot";
      dot.setAttribute("aria-label", `${index + 1}. kép`);
      dot.addEventListener("click", () => {
        goTo(index);
        restartAuto();
      });
      dotsWrap.appendChild(dot);
    });
  }

  prevBtn?.addEventListener("click", () => {
    prev();
    restartAuto();
  });

  nextBtn?.addEventListener("click", () => {
    next();
    restartAuto();
  });

  stage.addEventListener("pointerdown", (event) => {
    dragging = true;
    dragStartX = event.clientX;
    stopAuto();
    stage.setPointerCapture(event.pointerId);
  });

  stage.addEventListener("pointerup", (event) => {
    if (!dragging) return;

    const distance = event.clientX - dragStartX;
    if (distance > 45) prev();
    if (distance < -45) next();

    dragging = false;
    restartAuto();
    stage.releasePointerCapture(event.pointerId);
  });

  stage.addEventListener("pointercancel", () => {
    dragging = false;
    restartAuto();
  });

  root.addEventListener("mouseenter", stopAuto);
  root.addEventListener("mouseleave", startAuto);
  root.addEventListener("focusin", stopAuto);
  root.addEventListener("focusout", startAuto);

  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      prev();
      restartAuto();
    }

    if (event.key === "ArrowRight") {
      next();
      restartAuto();
    }
  });

  renderDots();
  goTo(0);
  startAuto();
}

createAbout3DCarousel(document.getElementById("aboutCarousel3d"));
createSlider(document.querySelector('[data-slider="about-dark"]'));

const trainingCards = document.querySelectorAll(".training-card");

trainingCards.forEach((card) => {
  const btn = card.querySelector(".card-toggle");
  btn.addEventListener("click", () => {
    const expanded = card.classList.toggle("expanded");
    btn.textContent = expanded ? "Elrejtés" : "Részletek";
  });
});

const trainingCarousel = document.getElementById("trainingCarousel");
const trainingPrev = document.getElementById("trainingPrev");
const trainingNext = document.getElementById("trainingNext");

function scrollTraining(direction = 1) {
  const card = trainingCarousel.querySelector(".training-card");
  if (!card) return;
  const gap = 16;
  const amount = card.getBoundingClientRect().width + gap;
  trainingCarousel.scrollBy({ left: amount * direction, behavior: "smooth" });
}

trainingPrev.addEventListener("click", () => scrollTraining(-1));
trainingNext.addEventListener("click", () => scrollTraining(1));

const trainerCards = document.querySelectorAll(".trainer-card");

trainerCards.forEach((card) => {
  const openBtn = card.querySelector(".trainer-expand");
  const closeBtn = card.querySelector(".trainer-close");
  const media = card.querySelector(".trainer-media");

  const syncExpandButton = () => {
    const isOpen = card.classList.contains("open");
    openBtn.textContent = isOpen ? "−" : "+";
    openBtn.setAttribute("aria-label", isOpen ? "Bezárás" : "Részletek megnyitása");
  };

  openBtn.addEventListener("click", () => {
    card.classList.toggle("open");
    syncExpandButton();
  });

  closeBtn.addEventListener("click", () => {
    card.classList.remove("open");
    syncExpandButton();
  });

  const playMedia = () => {
    if (!media) return;
    if (media.currentTime > 0 && media.ended) {
      media.currentTime = 0;
    }
    media.play().catch(() => {});
  };

  const pauseMedia = () => {
    if (!media) return;
    media.pause();
    media.currentTime = 0;
  };

  card.addEventListener("mouseenter", playMedia);
  card.addEventListener("mouseleave", pauseMedia);

  syncExpandButton();
});

const selector = document.getElementById("priceSelector");
const selectorBtn = document.getElementById("selectorBtn");
const selectorLabel = document.getElementById("selectorLabel");
const selectorMenu = document.getElementById("selectorMenu");
const priceList = document.getElementById("priceList");

const priceData = {
  group: {
    label: "Csoportos edzések",
    rows: [
      ["Egyszeri edzés", "5 000 Ft"],
      ["Bérlet (4 edzés - 1 hónap)", "18 000 Ft"],
      ["Bérlet (8 edzés - 1 hónap)", "34 000 Ft"],
      ["Bérlet (12 edzés - 1 hónap)", "48 000 Ft"],
      ["Bérlet (24 edzés - 3 hónap)", "92 000 Ft"]
    ],
    subhead: "Korlátlan bérletek csoportos edzésekre",
    unlimited: [
      ["Korlátlan kártya 3 hónapra", "120 000 Ft"],
      ["Korlátlan kártya 6 hónapra", "230 000 Ft"]
    ]
  },
  personal: {
    label: "Személyes edzések",
    rows: [
      ["Egyszeri személyi edzés", "12 000 Ft"],
      ["Bérlet (4 edzés - 1 hónap)", "44 000 Ft"],
      ["Bérlet (8 edzés - 1 hónap)", "84 000 Ft"],
      ["Bérlet (12 edzés - 1 hónap)", "120 000 Ft"],
      ["Bérlet (24 edzés - 3 hónap)", "228 000 Ft"]
    ],
    subhead: "Korlátlan személyes támogatás",
    unlimited: [
      ["VIP kártya 3 hónapra", "290 000 Ft"],
      ["VIP kártya 6 hónapra", "560 000 Ft"]
    ]
  },
  split: {
    label: "Split edzések",
    rows: [
      ["Egyszeri split edzés", "8 500 Ft"],
      ["Bérlet (4 edzés - 1 hónap)", "31 000 Ft"],
      ["Bérlet (8 edzés - 1 hónap)", "59 000 Ft"],
      ["Bérlet (12 edzés - 1 hónap)", "84 000 Ft"],
      ["Bérlet (24 edzés - 3 hónap)", "162 000 Ft"]
    ],
    subhead: "Korlátlan split csomagok",
    unlimited: [
      ["Split kártya 3 hónapra", "198 000 Ft"],
      ["Split kártya 6 hónapra", "382 000 Ft"]
    ]
  }
};

let currentPlan = "group";

function renderPrices(planKey) {
  const plan = priceData[planKey];
  if (!plan) return;

  selectorLabel.textContent = plan.label;

  const rows = [...plan.rows]
    .map(
      ([name, value]) =>
        `<div class="price-row"><span class="price-title">${name}</span><span class="price-dot"></span><span class="price-value">${value}</span></div>`
    )
    .join("");

  const unlimitedRows = [...plan.unlimited]
    .map(
      ([name, value]) =>
        `<div class="price-row"><span class="price-title">${name}</span><span class="price-dot"></span><span class="price-value">${value}</span></div>`
    )
    .join("");

  priceList.innerHTML = `${rows}<div class="price-subhead">${plan.subhead}</div>${unlimitedRows}`;
}

selectorBtn.addEventListener("click", () => {
  const isOpen = selector.classList.toggle("open");
  selectorBtn.setAttribute("aria-expanded", String(isOpen));
});

selectorMenu.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;

  const plan = target.dataset.plan;
  if (!plan) return;

  currentPlan = plan;
  renderPrices(currentPlan);
  selector.classList.remove("open");
  selectorBtn.setAttribute("aria-expanded", "false");
});

document.addEventListener("click", (event) => {
  if (!selector.contains(event.target)) {
    selector.classList.remove("open");
    selectorBtn.setAttribute("aria-expanded", "false");
  }
});

renderPrices(currentPlan);

const signupForm = document.getElementById("signupForm");
const submitBtn = document.getElementById("submitBtn");
const formMsg = document.getElementById("formMsg");

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!signupForm.checkValidity()) {
    formMsg.textContent = "Kérjük, töltse ki az összes mezőt.";
    formMsg.style.color = "#ffd5c6";
    return;
  }

  submitBtn.classList.add("loading");
  submitBtn.textContent = "Feldolgozás...";
  formMsg.textContent = "";

  setTimeout(() => {
    submitBtn.classList.remove("loading");
    submitBtn.textContent = "Jelentkezz";
    formMsg.textContent = "Sikeres jelentkezés! Hamarosan felvesszük Önnel a kapcsolatot.";
    formMsg.style.color = "#90f0b7";
    signupForm.reset();
  }, 1300);
});
