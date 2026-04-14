/* ============================================================
   TOUREASE PH — animations.js  v2
   Scroll-reveal · Navbar scroll · Mobile hamburger menu
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();
  initNavbarScroll();
  initMobileMenu();
});

/* ── Scroll Reveal ── */
function initScrollReveal() {
  const selectors = [
    ".pkg-card", ".dest-card", ".review-card", ".info-card",
    ".section-header", ".trust-item", ".stat", ".quick-link-card",
    ".confirm-card", ".cta-banner h2", ".cta-banner p", "[data-reveal]"
  ];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });

  document.querySelectorAll(selectors.join(",")).forEach((el, i) => {
    el.classList.add("reveal");
    // Stagger siblings in a grid
    const siblings = el.parentElement
      ? [...el.parentElement.children].filter(c => c.tagName === el.tagName)
      : [];
    const idx = siblings.indexOf(el) % 4;
    if (idx > 0) el.classList.add(`reveal-delay-${idx}`);
    observer.observe(el);
  });
}

/* ── Navbar Scroll ── */
function initNavbarScroll() {
  const nav = document.querySelector(".navbar");
  if (!nav) return;
  const update = () => nav.classList.toggle("scrolled", window.scrollY > 50);
  window.addEventListener("scroll", update, { passive: true });
  update();
}

/* ── Mobile Hamburger Menu ── */
function initMobileMenu() {
  const btn    = document.getElementById("menuBtn");
  const mobile = document.getElementById("navMobile");
  if (!btn || !mobile) return;

  btn.addEventListener("click", () => {
    const open = mobile.classList.toggle("open");
    // Animate the 3 bars into X
    const bars = btn.querySelectorAll("span");
    if (open) {
      bars[0].style.transform = "translateY(7px) rotate(45deg)";
      bars[1].style.opacity   = "0";
      bars[2].style.transform = "translateY(-7px) rotate(-45deg)";
    } else {
      bars.forEach(b => { b.style.transform = ""; b.style.opacity = ""; });
    }
  });

  // Close on link click
  mobile.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      mobile.classList.remove("open");
      btn.querySelectorAll("span").forEach(b => { b.style.transform = ""; b.style.opacity = ""; });
    });
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (!btn.contains(e.target) && !mobile.contains(e.target)) {
      mobile.classList.remove("open");
      btn.querySelectorAll("span").forEach(b => { b.style.transform = ""; b.style.opacity = ""; });
    }
  });
}
