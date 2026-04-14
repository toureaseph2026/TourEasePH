/* ============================================================
   TOUREASE PH — js/packages.js
   Filter, sort, and render logic for packages.html
   Firebase-ready: replace loadPackages() body when DB is live
   ============================================================ */

let activeFilters = { dest: "all", tier: "all" };
let activeSort    = "default";
let allPackages   = [];

document.addEventListener("DOMContentLoaded", () => {
  loadPackages();
  bindFilters();
  bindSort();
  applyURLParams();
});

/* ── Data source ─────────────────────────────────────────────
   FIREBASE: replace this function body with:

   const { db } = await import("../firebase/config.js");
   const { collection, getDocs } =
     await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
   const snap = await getDocs(collection(db, "packages"));
   allPackages = snap.docs.map(d => ({ id: d.id, ...d.data() }));
   renderGrid();
──────────────────────────────────────────────────────────── */
async function loadPackages() {
  try {
    const { db } = await import("../firebase/config.js");
    const { collection, getDocs } =
      await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    const snap = await getDocs(collection(db, "packages"));
    allPackages = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      .filter(p => p.active !== false);
  } catch (e) {
    allPackages = PACKAGES; // fallback to static data
  }
  renderGrid();
  populateDestFilters(); // build dynamic destination pills
}

function populateDestFilters() {
  const container = document.getElementById("destFilter");
  if (!container) return;
  const locations = ["all", ...new Set(allPackages.map(p => p.location))];
  container.innerHTML = locations.map(loc => `
    <button class="pill ${loc === activeFilters.dest ? "active" : ""}"
      data-dest="${loc}">${loc === "all" ? "All" : loc}</button>
  `).join("");
  // Re-bind filter clicks
  container.querySelectorAll(".pill").forEach(btn => {
    btn.addEventListener("click", () => {
      container.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      activeFilters.dest = btn.dataset.dest;
      renderGrid();
    });
  });
}

function bindFilters() {
  document.querySelectorAll("#destFilter .pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#destFilter .pill").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      activeFilters.dest = btn.dataset.dest;
      renderGrid();
    });
  });
  document.querySelectorAll("#tierFilter .pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#tierFilter .pill").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      activeFilters.tier = btn.dataset.tier;
      renderGrid();
    });
  });
}

function bindSort() {
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    activeSort = e.target.value;
    renderGrid();
  });
}

function applyURLParams() {
  const dest  = new URLSearchParams(location.search).get("dest");
  if (!dest) return;
  const match = document.querySelector(`#destFilter [data-dest="${dest}"]`);
  if (!match) return;
  document.querySelectorAll("#destFilter .pill").forEach(p => p.classList.remove("active"));
  match.classList.add("active");
  activeFilters.dest = dest;
  renderGrid();
}

function renderGrid() {
  const grid       = document.getElementById("packageGrid");
  const emptyState = document.getElementById("emptyState");
  const countEl    = document.getElementById("resultsCount");

  let results = [...allPackages];
  if (activeFilters.dest !== "all") results = results.filter(p => p.location  === activeFilters.dest);
  if (activeFilters.tier !== "all") results = results.filter(p => p.category === activeFilters.tier);
  if (activeSort === "price-asc")   results.sort((a, b) => a.basePrice - b.basePrice);
  if (activeSort === "price-desc")  results.sort((a, b) => b.basePrice - a.basePrice);
  if (activeSort === "default")     results.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

  countEl.textContent = `${results.length} package${results.length !== 1 ? "s" : ""} found`;

  if (!results.length) {
    grid.innerHTML = "";
    emptyState.style.display = "block";
    return;
  }
  emptyState.style.display = "none";
  grid.innerHTML = results.map(buildCard).join("");
}

function buildCard(pkg) {
  const minPrice = Math.min(...pkg.pricing.map(t => t.price));
  return `
    <div class="pkg-card ${pkg.featured ? "featured" : ""}">
      <img class="pkg-card-img" src="${pkg.cover}" alt="${pkg.title}" loading="lazy"
        onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"/>
      <div class="pkg-card-img-placeholder" style="display:none">🏝️</div>
      <div class="pkg-card-body">
        <div class="pkg-card-meta">
          <span class="pkg-badge badge-${pkg.category.toLowerCase()}">${pkg.category}</span>
          <span class="pkg-duration">⏱ ${pkg.duration}</span>
        </div>
        <div class="pkg-card-title">${pkg.title}</div>
        <div class="pkg-card-loc">📍 ${pkg.location}</div>
        <div class="pkg-card-desc">${pkg.overview}</div>
        <div class="pkg-highlights">
          ${pkg.inclusions.slice(0, 3).map(i => `<span class="highlight-tag">✅ ${i}</span>`).join("")}
        </div>
        <div class="pkg-card-footer">
          <div class="pkg-price">₱${minPrice.toLocaleString()}<span>starts at / pax</span></div>
          <a href="package-detail.html?slug=${pkg.slug}" class="btn btn-primary">View Details</a>
        </div>
      </div>
    </div>`;
}

function resetFilters() {
  activeFilters = { dest: "all", tier: "all" };
  activeSort    = "default";
  document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".pill[data-dest='all'], .pill[data-tier='all']")
    .forEach(p => p.classList.add("active"));
  document.getElementById("sortSelect").value = "default";
  renderGrid();
}
