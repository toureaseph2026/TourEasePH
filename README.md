# 🇵🇭 TourEase PH — Travel & Tour Booking Website

A complete, production-ready travel booking website for Philippine destinations.
Built with plain HTML, CSS, and JavaScript. No frameworks. No build tools.

---

## 📁 Project Structure

```
tourease-ph/
├── index.html                  ← Homepage
├── packages.html               ← Browse all packages
├── package-detail.html         ← Single package (itinerary, pricing, hotels)
├── booking.html                ← 3-step booking form
├── confirmation.html           ← Booking success page
├── hotels.html                 ← Hotel guide by destination
├── activities.html             ← Island hopping tours
├── airfare.html                ← Flight routes & tips
├── nightlife.html              ← Bars & nightlife guide
│
├── admin/
│   ├── login.html              ← Firebase Auth gate
│   ├── dashboard.html          ← Stats + recent bookings
│   ├── bookings.html           ← View/filter/update bookings
│   ├── manage-packages.html    ← Add/edit/delete packages
│   └── manage-pricing.html     ← Update tier prices
│
├── css/
│   ├── main.css                ← Global styles, variables, layout
│   ├── components.css          ← Cards, buttons, badges
│   ├── packages.css            ← Packages listing page
│   ├── package-detail.css      ← Package detail page
│   ├── booking.css             ← Booking form
│   └── admin.css               ← Admin panel
│
├── js/
│   ├── data.js                 ← All content (single source of truth)
│   ├── app.js                  ← Homepage render
│   ├── packages.js             ← Filter + sort
│   ├── detail.js               ← Package detail render
│   ├── detail-data.js          ← Hotels + island hopping by destination
│   ├── booking.js              ← Form logic + Firebase submit
│   └── admin-shell.js          ← Auth guard + admin navbar
│
├── firebase/
│   ├── config.js               ← ⚠️  Paste your Firebase config here
│   ├── firestore-structure.js  ← DB schema + seed script
│   └── firestore.rules         ← Security rules (paste into Firebase Console)
│
├── FIREBASE_SETUP.md           ← Step-by-step Firebase guide
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start

### 1. Clone
```bash
git clone https://github.com/YOUR_USERNAME/tourease-ph.git
cd tourease-ph
```

### 2. Open locally
```bash
# Option A: VS Code Live Server (recommended)
# Option B:
npx serve .
```
Open `http://localhost:3000` — the site works in local mode without Firebase.

### 3. Connect Firebase (optional for local testing)
Follow **[FIREBASE_SETUP.md](./FIREBASE_SETUP.md)** — takes about 10 minutes.

---

## ☁️ Deploy

### GitHub Pages
1. Push to GitHub
2. Go to repo **Settings → Pages → Source: main branch / root**
3. Your site is live at `https://YOUR_USERNAME.github.io/tourease-ph/`

### Firebase Hosting (recommended — handles routing better)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting   # public dir: .  |  single-page app: No
firebase deploy
```

---

## 🗄️ Firestore Collections

| Collection | Public Read | Public Write | Purpose |
|---|---|---|---|
| `packages` | ✅ | ❌ | Tour packages |
| `bookings` | ❌ | ✅ (create only) | Customer bookings |
| `hotels` | ✅ | ❌ | Hotel listings |
| `activities` | ✅ | ❌ | Island hopping tours |

---

## 🛠️ Tech Stack

| | Technology |
|---|---|
| Frontend | HTML5 · CSS3 · Vanilla JS |
| Database | Firebase Firestore |
| Auth | Firebase Authentication |
| Hosting | Firebase Hosting / GitHub Pages |
| Fonts | Google Fonts (Playfair Display + DM Sans) |

---

## 📞 Contact

📞 0956-367-0965 · 0949-145-4491 · 💳 GCash · BDO
