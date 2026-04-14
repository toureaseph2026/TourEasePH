/* ============================================================
   TOUREASE PH — js/admin-shell.js
   Auth guard + shared admin navbar injector.
   Imported as ES module by every admin page.
   ============================================================ */

import { auth } from "../firebase/config.js";
import { onAuthStateChanged, signOut }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

/* ── Inject navbar first, then auth guard fills in user email ── */
document.addEventListener("DOMContentLoaded", () => {
  const nav  = document.getElementById("adminNav");
  if (!nav) return;

  const page = location.pathname.split("/").pop();

  // Render nav HTML — includes placeholder for email
  nav.innerHTML = `
    <div class="admin-nav-brand">
      <a href="index.html" class="logo admin-logo" target="_blank"><img src="logo.jpeg" alt="TourEase PH" class="logo-img"><span class="logo-text">TourEase <em>PH</em></span></a>
      <span class="admin-tag">Admin</span>
    </div>
    <ul class="admin-nav-links">
      <li><a href="dashboard.html"       class="${page === "dashboard.html"       ? "active" : ""}">📊 Dashboard</a></li>
      <li><a href="bookings.html"        class="${page === "bookings.html"        ? "active" : ""}">📋 Bookings</a></li>
      <li><a href="manage-packages.html" class="${page === "manage-packages.html" ? "active" : ""}">📦 Packages</a></li>
      <li><a href="manage-pricing.html"  class="${page === "manage-pricing.html"  ? "active" : ""}">💰 Pricing</a></li>
      <li><a href="airfare-tracker.html" class="${page === 'airfare-tracker.html' ? 'active' : ''}">✈️ Airfare</a></li>
      <li><a href="tourease-calculator.html" class="${page === 'tourease-calculator.html' ? 'active' : ''}">🧮 Calculator</a></li>
      <li><a href="quote-builder.html" class="${page === 'quote-builder.html' ? 'active' : ''}">🖼️ Quote Builder</a></li>
    </ul>
    <div class="admin-nav-right">
      <span class="admin-user" id="adminUserEmail">—</span>
      <button class="btn-signout" onclick="window.adminSignOut()">Sign Out</button>
    </div>
  `;

  // Auth guard — runs after nav is injected so #adminUserEmail exists
  onAuthStateChanged(auth, user => {
    if (!user) {
      location.href = "login.html";
      return;
    }
    const emailEl = document.getElementById("adminUserEmail");
    if (emailEl) emailEl.textContent = user.email;
  });
});

window.adminSignOut = async () => {
  await signOut(auth);
  location.href = "login.html";
};
