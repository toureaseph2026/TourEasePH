# 🔥 TourEase PH — Firebase Setup Guide

A plain-English guide. No coding experience needed.

---

## STEP 1 — Create a Firebase Project

1. Go to **https://console.firebase.google.com**
2. Click **"Add project"**
3. Name it: `tourease-ph`
4. Disable Google Analytics (not needed)
5. Click **"Create project"**

---

## STEP 2 — Create a Web App

1. Inside your project, click the **`</>`** (Web) icon
2. App nickname: `tourease-web`
3. Click **"Register app"**
4. You'll see a `firebaseConfig` object — **copy it**
5. Open `firebase/config.js` and paste your values in the marked area

```js
// Paste your values here:
const firebaseConfig = {
  apiKey:            "AIza...",
  authDomain:        "tourease-ph.firebaseapp.com",
  projectId:         "tourease-ph",
  storageBucket:     "tourease-ph.appspot.com",
  messagingSenderId: "123456789",
  appId:             "1:123:web:abc123"
};
```

---

## STEP 3 — Create Firestore Database

1. In Firebase Console → **Build → Firestore Database**
2. Click **"Create database"**
3. Choose **"Start in test mode"** (we'll secure it later)
4. Pick region: **asia-southeast1 (Singapore)** — closest to PH
5. Click **Done**

---

## STEP 4 — Seed Your Data

1. Open your website (any page)
2. Open browser Console (F12 → Console tab)
3. Type this and press Enter:
```js
import('./firebase/firestore-structure.js').then(m => m.seedFirestore())
```
4. You'll see ✅ messages for each package/hotel/activity
5. Check Firebase Console → Firestore to confirm

---

## STEP 5 — Set Security Rules

1. Firebase Console → **Firestore → Rules tab**
2. Replace everything with the contents of `firebase/firestore.rules`
3. Click **Publish**

---

## STEP 6 — Enable Admin Login

1. Firebase Console → **Build → Authentication**
2. Click **"Get started"**
3. Enable **Email/Password** provider
4. Click **"Add user"**
5. Enter your email + a strong password
6. This is your admin login for the dashboard

---

## 📁 Firestore Structure

```
/packages       ← Tour packages (public read)
  palawan-paradise/
  boracay-all-in/
  pangasinan-getaway/

/bookings       ← Customer bookings (admin read, public create)
  {auto-id}/
    name, email, contact
    packageTitle, tier, pax
    totalPrice, travelDate
    status: "Pending" | "Confirmed" | "Paid" | "Completed"
    createdAt

/hotels         ← Hotel listings (public read)
  shangri-la-boracay/
  astoria-palawan/
  ...

/activities     ← Island hopping tours (public read)
  elnido-tour-a/
  boracay-island-hopping-group/
  ...
```

---

## ✅ You're Live When:

- [ ] `firebaseConfig` filled in `config.js`
- [ ] Firestore database created
- [ ] Data seeded (packages + hotels + activities)
- [ ] Security rules published
- [ ] Admin email/password created
- [ ] Booking form tested end-to-end
