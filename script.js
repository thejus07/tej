const navToggle = document.querySelector(".nav__toggle");
const navLinks = document.querySelector(".nav__links");
const yearEl = document.getElementById("year");
const progressBar = document.querySelector(".scroll-progress");
const tiltCards = document.querySelectorAll(".card, .hero__card");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const avatarImg = document.getElementById("avatar");
const heroSphere = document.getElementById("hero-sphere");

// 3D sphere particles behind hero avatar
const SPHERE_RADIUS = 150;
const SPHERE_PARTICLE_COUNT = 300;
const SPHERE_CLASSES = ["hero__sphere-particle--accent", "hero__sphere-particle--accent2", "hero__sphere-particle--accent3"];

if (heroSphere && !prefersReducedMotion) {
  for (let i = 0; i < SPHERE_PARTICLE_COUNT; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / SPHERE_PARTICLE_COUNT);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const x = SPHERE_RADIUS * Math.sin(phi) * Math.cos(theta);
    const y = SPHERE_RADIUS * Math.sin(phi) * Math.sin(theta);
    const z = SPHERE_RADIUS * Math.cos(phi);
    const dot = document.createElement("div");
    dot.className = "hero__sphere-particle " + SPHERE_CLASSES[i % SPHERE_CLASSES.length];
    dot.style.transform = `translate3d(${x}px, ${y}px, ${z}px)`;
    heroSphere.appendChild(dot);
  }
}

// Toggle mobile navigation
navToggle?.addEventListener("click", () => {
  navLinks?.classList.toggle("is-open");
});

// Close mobile nav on link click
navLinks?.addEventListener("click", (e) => {
  if (e.target instanceof HTMLElement && e.target.tagName === "A") {
    navLinks.classList.remove("is-open");
  }
});

// Scroll reveal for sections
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".section, .card, .hero__card").forEach((el) => {
  el.classList.add("will-reveal");
  observer.observe(el);
});

// Scroll progress indicator
const updateProgress = () => {
  if (!progressBar) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
};

window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// Parallax tilt for cards/hero panel
if (!prefersReducedMotion) {
  const tiltStrength = 10;
  tiltCards.forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = ((x / rect.width) * 2 - 1) * tiltStrength;
      const rotateX = ((y / rect.height) * -2 + 1) * tiltStrength;
      el.style.setProperty("--tiltX", `${rotateX.toFixed(2)}deg`);
      el.style.setProperty("--tiltY", `${rotateY.toFixed(2)}deg`);
    });

    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--tiltX", "0deg");
      el.style.setProperty("--tiltY", "0deg");
    });
  });
}

// Avatar fallback if image missing
if (avatarImg) {
  const setMissing = () => {
    avatarImg.classList.add("is-missing");
    avatarImg.setAttribute("data-initials", "TM");
  };
  avatarImg.addEventListener("error", setMissing);
  if (!avatarImg.complete || avatarImg.naturalWidth === 0) {
    avatarImg.addEventListener("load", () => {
      if (avatarImg.naturalWidth === 0) setMissing();
    });
  }
}

// Set current year
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

