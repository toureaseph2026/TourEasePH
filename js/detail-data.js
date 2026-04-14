/* ============================================================
   TOUREASE PH — detail-data.js
   Hotels & Island Hopping data keyed by destination.
   Firebase-ready: replace with Firestore queries when live.
   ============================================================ */

const HOTELS_BY_DEST = {
  Boracay: [
    { name: "Shangri-La Boracay",          type: "Luxury Resort",   price: "₱15,000–50,000", rating: 4.7, reviews: 3092, meals: "✅ Breakfast + Welcome Drink",     freeMeal: true  },
    { name: "Henann Crystal Sands Resort", type: "Beach Resort",    price: "₱5,000–15,000",  rating: 4.3, reviews: 1941, meals: "✅ Breakfast Buffet + Cocktail",    freeMeal: true  },
    { name: "The Lind Boracay",            type: "Boutique Hotel",  price: "₱8,000–25,000",  rating: 4.5, reviews: 1135, meals: "✅ Breakfast + D'Mall Shuttle",     freeMeal: true  },
    { name: "Fairways & Bluewater",        type: "Golf Resort",     price: "₱5,000–18,000",  rating: 4.2, reviews: 2854, meals: "✅ Breakfast + Kids eat FREE",      freeMeal: true  },
    { name: "La Carmela de Boracay",       type: "Budget Hotel",    price: "₱2,500–6,000",   rating: 3.6, reviews: 2931, meals: "❌ No free meals",                  freeMeal: false },
  ],
  Palawan: [
    { name: "Astoria Palawan",              type: "Beach Resort",    price: "₱6,000–20,000",  rating: 4.6, reviews: 2481, meals: "✅ Nightly Dinner Buffet + Breakfast", freeMeal: true  },
    { name: "Princesa Garden Resort & Spa", type: "Island Resort",   price: "₱4,000–12,000",  rating: 4.3, reviews: 1601, meals: "✅ Breakfast + Free Kayak",             freeMeal: true  },
    { name: "Hue Hotels Puerto Princesa",   type: "City Hotel",      price: "₱3,500–9,000",   rating: 4.4, reviews: 1396, meals: "✅ Breakfast Daily + Rooftop Bar",      freeMeal: true  },
    { name: "Seda Lio (El Nido)",           type: "Beach Resort",    price: "₱8,000–22,000",  rating: 4.5, reviews: 1056, meals: "✅ Breakfast Buffet + Pool Bar",        freeMeal: true  },
    { name: "Two Seasons Coron Bayside",    type: "Boutique Hotel",  price: "₱5,000–14,000",  rating: 4.4, reviews: 726,  meals: "✅ Breakfast Buffet + BOGO Drinks",   freeMeal: true  },
  ],
  Pangasinan: [
    { name: "Puerto Del Sol Beach Resort", type: "Beach Resort", price: "₱3,500–9,000",  rating: 4.3, reviews: 832, meals: "✅ FREE Breakfast Buffet", freeMeal: true  },
    { name: "De Porch",                    type: "Boutique Hotel", price: "₱3,000–7,000", rating: 4.8, reviews: 45,  meals: "✅ Breakfast + Free Karaoke", freeMeal: true  },
    { name: "Casa Almarenzo B&B",          type: "Bed & Breakfast", price: "₱2,500–5,500", rating: 4.1, reviews: 187, meals: "✅ Breakfast + Free Kayak", freeMeal: true  },
    { name: "Birdland Beach Club",         type: "Eco Beach Club", price: "₱2,000–6,000",  rating: 3.9, reviews: 239, meals: "❌ No free meals", freeMeal: false },
    { name: "Patar White Beach Resort",    type: "Beach Resort", price: "₱2,000–5,000",   rating: 4.5, reviews: 617, meals: "❌ Basic amenities only", freeMeal: false },
  ],
};

const ISLAND_HOPPING_BY_DEST = {
  Boracay: [
    { name: "Standard Island Hopping",        duration: "4–5 hrs",   groupRate: "₱800–1,500",    privateRate: "₱5,000–10,000",  bestFor: "Barkada, Family",  highlights: "Crocodile Island · Crystal Cove · Coral Garden · Puka Beach" },
    { name: "Private Hopping + Kawa Bath",     duration: "Full day",  groupRate: "—",              privateRate: "₱8,000–15,000",  bestFor: "Couple, Honeymoon", highlights: "Custom stops · Kawa Bath · ATV option · Parasailing add-on" },
    { name: "Sunset Sailing Cruise",           duration: "2 hrs",     groupRate: "₱800–1,200",    privateRate: "₱5,000–8,000",   bestFor: "Couple, Solo",     highlights: "White Beach sunset sail · Swimming stop · Island views" },
  ],
  Palawan: [
    { name: "Honda Bay Island Hopping",        duration: "Full day",  groupRate: "₱1,000–1,500",  privateRate: "₱5,000–8,000",   bestFor: "Family, Barkada",  highlights: "Cowrie Island · Luli Island · Starfish Island · Snake Island" },
    { name: "Underground River Tour (UNESCO)", duration: "Full day",  groupRate: "₱1,800–2,500",  privateRate: "₱5,000–8,000",   bestFor: "Everyone",         highlights: "Sabang Beach · UNESCO Cave · Bat cave · Paddleboat tour" },
    { name: "Tour A — Big & Small Lagoon",     duration: "Full day",  groupRate: "₱1,200–1,500",  privateRate: "₱12,000–15,000", bestFor: "First timers ⭐",   highlights: "Big Lagoon · Small Lagoon · Secret Beach · 7 Commandos Beach" },
    { name: "Tour B — Caves & Beaches",        duration: "Full day",  groupRate: "₱1,200–1,500",  privateRate: "₱12,000–15,000", bestFor: "Adventure seekers", highlights: "Cudugnon Cave · Cathedral Cave · Entalula Beach" },
    { name: "Tour A — Lakes & Lagoons (Coron)",duration: "Full day",  groupRate: "₱1,200–1,800",  privateRate: "₱5,000–9,000",   bestFor: "Everyone ⭐",       highlights: "Kayangan Lake · Twin Lagoon · Barracuda Lake · Coral Garden" },
    { name: "3D2N Coron–El Nido Expedition",   duration: "3D2N",      groupRate: "₱7,500–11,000", privateRate: "₱45,000–80,000", bestFor: "Adventurers",      highlights: "10–15 remote islands · Camping · Fire show · Night sky" },
  ],
  Pangasinan: [
    { name: "Bolinao Island Hopping",          duration: "Full day",  groupRate: "₱500–800/pax",  privateRate: "₱2,000–4,000",   bestFor: "Barkada",          highlights: "Santiago Island · Silaqui Island · Dewey Island · Capones Lighthouse" },
  ],
};
