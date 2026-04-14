/* ============================================================
   TOUREASE PH — js/booking.js
   Multi-step booking form: validation, live summary, Firebase submit
   ============================================================ */

let currentStep    = 1;
let selectedPayment = "GCash";

document.addEventListener("DOMContentLoaded", () => {
  setMinDate();
  populatePackages();
  prefillFromURL();
  bindPaymentOptions();
  bindLiveSummary();
  bindFormSubmit();
});

function setMinDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  document.getElementById("travelDate").min = tomorrow.toISOString().split("T")[0];
}

async function populatePackages() {
  const sel = document.getElementById("packageSelect");

  try {
    const { db } = await import("../firebase/config.js");
    const { collection, getDocs } =
      await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    const snap = await getDocs(collection(db, "packages"));
    const firestorePkgs = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      .filter(p => p.active !== false);
    if (firestorePkgs.length > 0) {
      // Replace global PACKAGES with Firestore data so tiers/prices stay in sync
      window._BOOKING_PACKAGES = firestorePkgs;
    }
  } catch (e) {
    // Use static data
  }

  const pkgList = window._BOOKING_PACKAGES || PACKAGES;
  pkgList.forEach(p => {
    const opt = document.createElement("option");
    opt.value       = p.slug;
    opt.textContent = `${p.title} — ${p.location}`;
    sel.appendChild(opt);
  });
  sel.addEventListener("change", () => { populateTiers(sel.value); updateSummary(); });
}

function populateTiers(slug) {
  const tierSel = document.getElementById("tierSelect");
  tierSel.innerHTML = '<option value="">— Select tier —</option>';
  const pkgList = window._BOOKING_PACKAGES || PACKAGES;
  const pkg = pkgList.find(p => p.slug === slug);
  if (!pkg) return;
  pkg.pricing.forEach(t => {
    const opt = document.createElement("option");
    opt.value         = t.tier;
    opt.dataset.price = t.price;
    opt.textContent   = `${t.tier} — ₱${t.price.toLocaleString()} / pax`;
    tierSel.appendChild(opt);
  });
  if (pkg.pricing.length > 1) tierSel.selectedIndex = 2;
  else tierSel.selectedIndex = 1;
  tierSel.dispatchEvent(new Event("change"));
}

function prefillFromURL() {
  const params = new URLSearchParams(location.search);
  const slug   = params.get("slug");
  const tier   = params.get("tier");
  if (!slug) return;
  const sel = document.getElementById("packageSelect");
  sel.value = slug;
  populateTiers(slug);
  if (tier) {
    [...document.getElementById("tierSelect").options]
      .forEach(o => { if (o.value === tier) o.selected = true; });
  }
  updateSummary();
}

function bindPaymentOptions() {
  document.querySelectorAll(".payment-option").forEach(label => {
    label.addEventListener("click", () => {
      document.querySelectorAll(".payment-option").forEach(l => l.classList.remove("selected"));
      label.classList.add("selected");
      selectedPayment = label.querySelector("input[type='radio']").value;
      document.getElementById("sumPayment").textContent = selectedPayment;
    });
  });
}

function bindLiveSummary() {
  ["packageSelect","tierSelect","pax","travelDate"].forEach(id => {
    document.getElementById(id)?.addEventListener("change", updateSummary);
    document.getElementById(id)?.addEventListener("input",  updateSummary);
  });
}

function updateSummary() {
  const slug    = document.getElementById("packageSelect").value;
  const tierVal = document.getElementById("tierSelect").value;
  const pax     = parseInt(document.getElementById("pax").value) || 0;
  const date    = document.getElementById("travelDate").value;
  const pkg     = PACKAGES.find(p => p.slug === slug);

  if (pkg) {
    document.getElementById("summaryTitle").textContent     = pkg.title;
    document.getElementById("summaryLocation").textContent  = `📍 ${pkg.location} · ${pkg.duration}`;
    document.getElementById("summaryImg").src               = pkg.cover;
    document.getElementById("summaryImg").style.display    = "block";
    document.getElementById("summaryPlaceholder").style.display = "none";
  } else {
    document.getElementById("summaryTitle").textContent    = "Select a package";
    document.getElementById("summaryLocation").textContent = "";
    document.getElementById("summaryImg").style.display   = "none";
    document.getElementById("summaryPlaceholder").style.display = "flex";
  }

  const tierOpt  = document.querySelector(`#tierSelect option[value="${tierVal}"]`);
  const unitPrice = tierOpt ? parseInt(tierOpt.dataset.price) : 0;
  const total     = unitPrice * pax;

  document.getElementById("sumTier").textContent     = tierVal || "—";
  document.getElementById("sumPax").textContent      = pax > 0 ? `${pax} pax` : "—";
  document.getElementById("sumDate").textContent     = date ? formatDate(date) : "—";
  document.getElementById("summaryTotal").textContent= total > 0 ? `₱${total.toLocaleString()}` : "₱0";
}

function formatDate(str) {
  return new Date(str + "T00:00:00").toLocaleDateString("en-PH", { year:"numeric", month:"short", day:"numeric" });
}

/* ── Step Navigation ── */
function goToStep(n) {
  if (n > currentStep && !validateStep(currentStep)) return;
  document.getElementById(`formStep${currentStep}`).classList.add("hidden");
  document.getElementById(`formStep${n}`).classList.remove("hidden");
  for (let i = 1; i <= 3; i++) {
    const dot = document.getElementById(`step${i}Dot`);
    dot.classList.remove("active","done");
    if (i === n) dot.classList.add("active");
    if (i < n)  dot.classList.add("done");
  }
  currentStep = n;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ── Validation ── */
function validateStep(step) {
  let valid = true;
  if (step === 1) {
    valid = vf("fullName",  v => v.length >= 3,                             "nameError",    "Full name must be at least 3 characters.")
          & vf("email",     v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),     "emailError",   "Enter a valid email address.")
          & vf("contact",   v => /^09\d{9}$/.test(v),                      "contactError", "Enter a valid PH mobile number (09XXXXXXXXX).");
  }
  if (step === 2) {
    const today = new Date(); today.setHours(0,0,0,0);
    valid = vf("packageSelect", v => v !== "",                              "packageError", "Please select a package.")
          & vf("tierSelect",    v => v !== "",                              "tierError",    "Please select a pricing tier.")
          & vf("pax",           v => v >= 1 && v <= 50,                    "paxError",     "Enter a valid number of pax (1–50).")
          & vf("travelDate",    v => v && new Date(v) > today,             "dateError",    "Please select a future travel date.");
  }
  return !!valid;
}

function vf(id, rule, errId, msg) {
  const el = document.getElementById(id);
  const ok = rule(el.value);
  el.classList.toggle("invalid", !ok);
  el.classList.toggle("valid", ok);
  document.getElementById(errId).textContent = ok ? "" : msg;
  return ok;
}

/* ── Form Submit ── */
function bindFormSubmit() {
  document.getElementById("bookingForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const terms = document.getElementById("agreeTerms");
    if (!terms.checked) {
      document.getElementById("termsError").textContent = "Please agree to the booking terms.";
      return;
    }
    document.getElementById("termsError").textContent = "";
    const data = collectFormData();
    showOverlay(true);
    try {
      await submitBooking(data);
      const ref = "TE-" + Date.now().toString(36).toUpperCase();
      location.href = `confirmation.html?ref=${ref}&name=${encodeURIComponent(data.name)}&pkg=${encodeURIComponent(data.packageTitle)}`;
    } catch (err) {
      showOverlay(false);
      alert("Something went wrong. Please try again or contact us directly.");
      console.error("Booking error:", err);
    }
  });
}

function collectFormData() {
  const slug      = document.getElementById("packageSelect").value;
  const pkgList2  = window._BOOKING_PACKAGES || PACKAGES;
  const pkg       = pkgList2.find(p => p.slug === slug);
  const tierVal   = document.getElementById("tierSelect").value;
  const tierOpt   = document.querySelector(`#tierSelect option[value="${tierVal}"]`);
  const pax       = parseInt(document.getElementById("pax").value);
  const unitPrice = tierOpt ? parseInt(tierOpt.dataset.price) : 0;
  return {
    name:            document.getElementById("fullName").value.trim(),
    email:           document.getElementById("email").value.trim(),
    contact:         document.getElementById("contact").value.trim(),
    packageSlug:     slug,
    packageTitle:    pkg?.title    || "",
    location:        pkg?.location || "",
    tier:            tierVal,
    pax,
    unitPrice,
    totalPrice:      unitPrice * pax,
    travelDate:      document.getElementById("travelDate").value,
    paymentMethod:   selectedPayment,
    specialRequests: document.getElementById("specialRequests").value.trim(),
    status:          "Pending",
  };
}

/* ── Firebase Submit ─────────────────────────────────────────
   LOCAL MODE: works without Firebase (logs to console).
   FIREBASE MODE: set window.USE_FIREBASE = true before this
   script loads (add to firebase/config.js after init):
     window.USE_FIREBASE = true;
──────────────────────────────────────────────────────────── */
async function submitBooking(data) {
  if (!window.USE_FIREBASE) {
    console.log("📦 [Local mode] Booking:", data);
    await new Promise(r => setTimeout(r, 1200));
    return;
  }
  const { db } = await import("../firebase/config.js");
  const { collection, addDoc, serverTimestamp } =
    await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
  await addDoc(collection(db, "bookings"), {
    ...data,
    status:    "Pending",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

function showOverlay(show) {
  document.getElementById("submittingOverlay").classList.toggle("hidden", !show);
}

/* ── Flights Needed Toggle ── */
window.toggleFlights = () => {
  const sw   = document.getElementById("flightToggleSw");
  const det  = document.getElementById("flightsDetail");
  const wrap = sw?.closest(".flights-toggle-wrap");
  if (!sw || !det) return;
  const on = sw.classList.toggle("on");
  sw.setAttribute("aria-checked", on);
  det.classList.toggle("hidden", !on);
  wrap?.classList.toggle("active", on);
};
