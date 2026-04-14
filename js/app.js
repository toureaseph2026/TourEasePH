/* ============================================================
   TOUREASE PH — app.js
   Homepage: render featured packages + reviews from Firestore
   Falls back to static data.js PACKAGES if Firestore unavailable
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  loadFeaturedPackages();
  renderReviews();
});

async function loadFeaturedPackages() {
  const grid = document.getElementById("packageGrid");
  if (!grid) return;

  grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--gray)">Loading packages...</div>`;

  try {
    const { db } = await import("../firebase/config.js");
    const { collection, getDocs, query, where } =
      await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");

    const snap = await getDocs(query(collection(db, "packages"), where("active", "==", true)));
    let packages = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    const featured = packages.filter(p => p.featured);
    renderPackageCards(grid, featured.length ? featured : packages.slice(0, 3));
  } catch (e) {
    // Fallback to static data
    const featured = PACKAGES.filter(p => p.featured);
    renderPackageCards(grid, featured);
  }
}

function renderPackageCards(grid, packages) {
  if (!packages.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--gray)">No packages available.</p>`;
    return;
  }
  grid.innerHTML = packages.map(pkg => {
    const minPrice = pkg.basePrice || Math.min(...(pkg.pricing||[{price:0}]).map(t => t.price));
    return `
      <div class="pkg-card ${pkg.featured ? 'featured' : ''}">
        <img class="pkg-card-img" src="${pkg.cover}" alt="${pkg.title}"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"/>
        <div class="pkg-card-img-placeholder" style="display:none">🏝️</div>
        <div class="pkg-card-body">
          <div class="pkg-card-meta">
            <span class="pkg-badge badge-${(pkg.category||'standard').toLowerCase()}">${pkg.category}</span>
            <span class="pkg-duration">⏱ ${pkg.duration}</span>
          </div>
          <div class="pkg-card-title">${pkg.title}</div>
          <div class="pkg-card-loc">📍 ${pkg.location}</div>
          <div class="pkg-card-desc">${pkg.overview}</div>
          <div class="pkg-card-footer">
            <div class="pkg-price">₱${minPrice.toLocaleString()}<span>starts at / pax</span></div>
            <a href="package-detail.html?slug=${pkg.slug}" class="btn btn-primary">View Details</a>
          </div>
        </div>
      </div>`;
  }).join("");
}

/* ── Reviews (still static) ── */
function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  if (!grid) return;
  grid.innerHTML = REVIEWS.map(r => `
    <div class="review-card">
      <div class="review-stars">${"⭐".repeat(r.stars)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-author">
        <div class="review-avatar">${r.initial}</div>
        <div>
          <div class="review-name">${r.name}</div>
          <div class="review-dest">${r.dest}</div>
        </div>
      </div>
    </div>`).join("");
}
