/* ============================================================
   TOUREASE PH — detail.js  v2
   Visual timeline · Rich itinerary icons · Firebase-ready
   ============================================================ */

let currentPkg   = null;
let selectedTier = null;

document.addEventListener("DOMContentLoaded", () => {
  loadPackage();
  initStickyBar();
});

/* ── Load (Firestore-ready) ── */
async function loadPackage() {
  const slug = new URLSearchParams(location.search).get("slug");

  try {
    const { db }   = await import("../firebase/config.js");
    const { collection, getDocs, query, where } =
      await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    const snap = await getDocs(query(collection(db, "packages"), where("slug", "==", slug)));
    if (!snap.empty) {
      currentPkg = { id: snap.docs[0].id, ...snap.docs[0].data() };
    }
  } catch (_) {}

  if (!currentPkg) currentPkg = PACKAGES.find(p => p.slug === slug);

  if (!currentPkg) {
    document.getElementById("heroTitle").textContent = "Package not found.";
    return;
  }

  document.title = `${currentPkg.title} — TourEase PH`;
  renderHero();
  renderOverview();
  renderTimeline();
  renderInclusions();
  renderPricingTiers();
  renderHotels();
  renderIslandHopping();
  renderNightlife();
}

/* ── Hero ── */
function renderHero() {
  const p = currentPkg;
  document.getElementById("heroTitle").textContent = p.title;
  const bg = document.getElementById("detailHero");
  if (bg) bg.style.backgroundImage = `url('${p.cover}')`;
  ["heroLoc","heroMeta"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = id === "heroLoc" ? `📍 ${p.location}` : `⏱ ${p.duration} · ${p.category}`;
  });
  const priceEl = document.getElementById("heroPrice");
  if (priceEl) priceEl.textContent = `From ₱${p.basePrice.toLocaleString()}`;
  const stickyTitle = document.getElementById("stickyTitle");
  if (stickyTitle) stickyTitle.textContent = p.title;
}

/* ── Overview ── */
function renderOverview() {
  const el = document.getElementById("pkgOverview");
  if (el) el.textContent = currentPkg.overview;
  const h = document.getElementById("pkgHighlights");
  if (h) h.textContent = currentPkg.highlights;
  const n = document.getElementById("pkgNotes");
  if (n) n.textContent = currentPkg.notes;
}

/* ── Visual Timeline (Day-by-day with icons) ── */
const ICON_MAP = {
  plane: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>`,
  boat:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M2 20a2.4 2.4 0 0 0 2 1 2.4 2.4 0 0 0 2-1 2.4 2.4 0 0 1 2-1 2.4 2.4 0 0 1 2 1 2.4 2.4 0 0 0 2 1 2.4 2.4 0 0 0 2-1 2.4 2.4 0 0 1 2-1 2.4 2.4 0 0 1 2 1"/><path d="M6 12v5M18 12v5M3 12h18l-1.5-6H4.5L3 12z"/></svg>`,
  bed:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M2 4v16M2 8h20v12M2 8v4h20M7 8v4"/><rect x="5" y="4" width="4" height="4"/></svg>`,
  bar:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M8 22H16M12 11V22M3 2H21L16 8H8L3 2Z"/></svg>`,
  fork:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>`,
  sun:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
};
const ICON_COLORS = { plane:"#0077B6", boat:"#00A8CC", bed:"#3A7D5E", bar:"#7C3AED", fork:"#D97706", sun:"#C9951A" };

function renderTimeline() {
  const container = document.getElementById("itineraryTimeline");
  if (!container || !currentPkg.itinerary) return;

  container.innerHTML = currentPkg.itinerary.map((step, i) => {
    const icon  = step.icon || (i === 0 ? "plane" : i === currentPkg.itinerary.length - 1 ? "plane" : "boat");
    const color = ICON_COLORS[icon] || "#0077B6";
    const tags  = (step.tags || []).map(t =>
      `<span class="tl-tag">${t}</span>`
    ).join("");
    const isLast = i === currentPkg.itinerary.length - 1;
    return `
      <div class="tl-item ${isLast ? 'tl-last' : ''}">
        <div class="tl-left">
          <div class="tl-icon-wrap" style="background:${color}18;border-color:${color}40;color:${color}">
            ${ICON_MAP[icon] || ICON_MAP.sun}
          </div>
          ${!isLast ? '<div class="tl-line"></div>' : ''}
        </div>
        <div class="tl-body">
          <div class="tl-day-label">${step.day}</div>
          <h3 class="tl-title">${step.title}</h3>
          <p class="tl-desc">${step.desc}</p>
          ${tags ? `<div class="tl-tags">${tags}</div>` : ''}
        </div>
      </div>`;
  }).join("");
}

/* ── Inclusions / Exclusions ── */
function renderInclusions() {
  const inc = document.getElementById("inclusionsList");
  const exc = document.getElementById("exclusionsList");
  if (inc) inc.innerHTML = currentPkg.inclusions.map(i =>
    `<li><span class="inc-check">✓</span>${i}</li>`).join("");
  if (exc) exc.innerHTML = currentPkg.exclusions.map(e =>
    `<li><span class="exc-x">✗</span>${e}</li>`).join("");
}

/* ── Pricing Tiers ── */
function renderPricingTiers() {
  const container = document.getElementById("pricingTiers");
  if (!container) return;
  const tiers = currentPkg.pricing || [];
  selectedTier = tiers[1] || tiers[0];

  container.innerHTML = tiers.map((t, i) => `
    <div class="tier-card ${i === 1 || (i === 0 && tiers.length === 1) ? 'tier-selected' : ''}"
         onclick="selectTier(${i})" id="tierCard${i}">
      ${i === 1 ? '<div class="tier-popular">Most Popular</div>' : ''}
      <div class="tier-name">${t.tier}</div>
      <div class="tier-price">₱${t.price.toLocaleString()}<span>/pax</span></div>
      <div class="tier-desc">${t.desc}</div>
    </div>
  `).join("");

  updateBookBtn();
}

window.selectTier = (i) => {
  const tiers = currentPkg.pricing;
  selectedTier = tiers[i];
  document.querySelectorAll(".tier-card").forEach((c, j) => {
    c.classList.toggle("tier-selected", j === i);
  });
  updateBookBtn();
};

function updateBookBtn() {
  const btn = document.getElementById("bookNowBtn");
  if (btn && selectedTier)
    btn.href = `booking.html?slug=${currentPkg.slug}&tier=${encodeURIComponent(selectedTier.tier)}`;
}

/* ── Hotels ── */
function renderHotels() {
  const container = document.getElementById("hotelsList");
  if (!container) return;
  const hotels = (HOTELS_DATA || {})[currentPkg.location] || [];
  if (!hotels.length) { container.innerHTML = "<p style='color:var(--gray)'>No hotel data available.</p>"; return; }
  container.innerHTML = hotels.map(h => `
    <div class="hotel-card">
      <div class="hotel-card-top">
        <div>
          <div class="hotel-name">${h.name}</div>
          <div class="hotel-type">${h.type}</div>
        </div>
        <div class="hotel-rating">⭐ ${h.rating} <span>(${h.reviews.toLocaleString()})</span></div>
      </div>
      <div class="hotel-meals ${h.freeMeal ? 'meal-yes' : 'meal-no'}">${h.meals}</div>
      <div class="hotel-footer">
        <span class="hotel-price">${h.price} / night</span>
        <a href="${klookUrl(h.klook)}" target="_blank" rel="noopener" class="hotel-klook-btn">
          Book on Klook ↗
        </a>
      </div>
    </div>
  `).join("");
}

/* ── Island Hopping ── */
function renderIslandHopping() {
  const container = document.getElementById("islandHoppingList");
  if (!container) return;
  const tours = (ISLAND_HOPPING || []).filter(t => t.dest === currentPkg.location);
  if (!tours.length) { container.innerHTML = "<p style='color:var(--gray)'>No tour data available.</p>"; return; }
  container.innerHTML = tours.map(t => `
    <div class="ih-card">
      <div class="ih-name">${t.name}</div>
      <div class="ih-meta">⏱ ${t.duration} · ${t.highlights}</div>
      <div class="ih-footer">
        <span class="ih-price">${t.price}</span>
        <a href="${klookUrl(t.klook)}" target="_blank" rel="noopener" class="hotel-klook-btn">
          Book on Klook ↗
        </a>
      </div>
    </div>
  `).join("");
}

/* ── Sticky Bar ── */
function initStickyBar() {
  const bar = document.getElementById("stickyBar");
  if (!bar) return;
  let shown = false;
  window.addEventListener("scroll", () => {
    const past = window.scrollY > 400;
    if (past !== shown) {
      shown = past;
      bar.style.transform = past ? "translateY(0)" : "translateY(-100%)";
      bar.style.opacity   = past ? "1" : "0";
    }
  }, { passive: true });
}

/* ── Nightlife Cards ── */
function renderNightlife() {
  const section = document.getElementById("sectionNightlife");
  const container = document.getElementById("nightlifeGrid");
  if (!container) return;
  const spots = (NIGHTLIFE || []).filter(n => n.dest === currentPkg.location);
  if (!spots.length) { if (section) section.style.display = "none"; return; }
  if (section) section.style.display = "";
  container.innerHTML = spots.map(s => `
    <div class="nl-card">
      <div class="nl-type-tag">${s.type}</div>
      <div class="nl-name">${s.name}</div>
      <div class="nl-desc">${s.desc}</div>
      <div class="nl-meta">
        <span class="nl-price">${s.price}</span>
        <span class="nl-open">🕐 ${s.open}</span>
      </div>
      ${s.url ? `<a href="${s.url}" target="_blank" rel="noopener" class="nl-btn">View Details ↗</a>` : ""}
    </div>
  `).join("");
}
