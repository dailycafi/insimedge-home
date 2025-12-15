const observerOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -10% 0px",
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("reveal-visible");
      if (entry.target.dataset.delay) {
        entry.target.style.transitionDelay = `${entry.target.dataset.delay}ms`;
      }
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const counters = document.querySelectorAll("[data-target]");
const animateNumber = (el) => {
  const target = parseFloat(el.dataset.target);
  const isFloat = !Number.isInteger(target);
  const duration = 2000;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    const current = target * eased;
    el.textContent = isFloat ? current.toFixed(1) : Math.round(current).toLocaleString();
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateNumber(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const hero = document.querySelector(".hero");
const orb = document.querySelector(".orb");

if (hero && orb) {
  hero.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    orb.style.transform = `translate(${x}px, ${y}px)`;
  });

  hero.addEventListener("pointerleave", () => {
    orb.style.transform = "";
  });
}

const sparklines = document.querySelectorAll(".sparkline");

const renderSparkline = (el) => {
  const points = el.dataset.points?.split(",").map((n) => Number(n.trim())) || [];
  if (!points.length) return;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const width = el.clientWidth;
  const height = el.clientHeight;
  const step = width / (points.length - 1 || 1);

  let path = "";
  points.forEach((value, index) => {
    const x = index * step;
    const normalized = (value - min) / (max - min || 1);
    const y = height - normalized * height;
    path += `${index === 0 ? "M" : "L"}${x},${y} `;
  });

  el.innerHTML = `
    <svg width="${width}" height="${height}">
      <path d="${path}" fill="none" stroke="url(#sparkGradient)" stroke-width="2" stroke-linecap="round" />
      <defs>
        <linearGradient id="sparkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#58d5ff" />
          <stop offset="100%" stop-color="#4038ff" />
        </linearGradient>
      </defs>
    </svg>
  `;
};

sparklines.forEach(renderSparkline);

window.addEventListener("resize", () => {
  sparklines.forEach(renderSparkline);
});


