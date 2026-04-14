/* ============================================================
   TOUREASE PH — data.js  v2
   Single source of truth. Update PACKAGES here to change all pages.
   ============================================================ */

/* ══════════════════════════════════════
   KLOOK AFFILIATE — auto-append ?aid=118547
   Call klookUrl() on every Klook link
══════════════════════════════════════ */
function klookUrl(base) {
  try {
    const u = new URL(base);
    u.searchParams.set("aid", "118547");
    return u.toString();
  } catch {
    const sep = base.includes("?") ? "&" : "?";
    return base + sep + "aid=118547";
  }
}

/* Auto-attach affiliate ID to every existing Klook anchor on page load */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('a[href*="klook.com"]').forEach(a => {
    a.href = klookUrl(a.href);
  });
});

/* ══════════════════════════════════════
   PACKAGES
══════════════════════════════════════ */
var PACKAGES = [
  {
    id: 1,
    title:      "Palawan Paradise Escape",
    location:   "Palawan",
    slug:       "palawan-paradise",
    basePrice:  12999,
    duration:   "3D2N",
    category:   "Premium",
    featured:   true,
    overview:   "Enjoy the tropical beauty of Palawan with island hopping and hotel stay.",
    highlights: "Island hopping, lagoons, snorkeling, sunset views.",
    notes:      "Bring sunscreen and swimwear.",
    cover:      "https://upload.wikimedia.org/wikipedia/commons/1/13/Kayangan_Lake%2C_Coron_-_Palawan.jpg",
    itinerary: [
      {
        day: "Day 1", title: "Arrival & Check-in",
        desc: "Arrive at Puerto Princesa Airport. Transfer to hotel and check in. Afternoon welcome orientation. Dinner at your leisure.",
        icon: "plane", tags: ["Arrival", "Hotel"]
      },
      {
        day: "Day 2", title: "Island Hopping Adventure",
        desc: "Full-day island hopping tour — visit Big Lagoon, Small Lagoon, and Secret Lagoon. Snorkeling stops and beach lunch included.",
        icon: "boat", tags: ["Hopping", "Snorkeling", "Lunch"]
      },
      {
        day: "Day 3", title: "Departure Day",
        desc: "Free morning at the beach or optional city tour. Check-out and transfer to airport for your flight home.",
        icon: "plane", tags: ["Check-out", "Departure"]
      },
    ],
    inclusions: ["Hotel Stay (2 nights)", "Island Tour", "Snorkeling Gear", "Boat Transfers", "Tour Guide"],
    exclusions: ["Airfare", "Personal Expenses", "Entrance Fees"],
    klookLink:  "https://www.klook.com/en-PH/activity/2889-island-hopping-el-nido-palawan/",
    pricing: [
      { tier: "Budget",   price: 9999,  desc: "No airfare, basic hotel" },
      { tier: "Standard", price: 12999, desc: "Includes hotel and tours" },
      { tier: "Premium",  price: 17999, desc: "All-inclusive package" },
    ],
  },
  {
    id: 2,
    title:      "Pangasinan Island Getaway",
    location:   "Pangasinan",
    slug:       "pangasinan-getaway",
    basePrice:  2999,
    duration:   "2D1N",
    category:   "Budget",
    featured:   true,
    overview:   "Explore the famous Hundred Islands in Pangasinan.",
    highlights: "Island hopping, snorkeling, picnic on islands.",
    notes:      "Bring food and water for the day tours.",
    cover:      "https://gttp.images.tshiftcdn.com/257413/x/0/pangasinan-angeles-hundred-islands-shutterstock-378550525.jpg",
    itinerary: [
      {
        day: "Day 1", title: "Arrival & Hotel Check-in",
        desc: "Arrive at Alaminos and check in at your resort. Rest and freshen up. Short orientation walk around the area.",
        icon: "plane", tags: ["Arrival", "Hotel"]
      },
      {
        day: "Day 2", title: "Hundred Islands Tour",
        desc: "Island hopping across Hundred Islands National Park — visit Governor's Island, Children's Island, and Quezon Island. Picnic lunch on the beach.",
        icon: "boat", tags: ["Island Hopping", "Picnic", "Snorkeling"]
      },
    ],
    inclusions: ["Island Tour", "Boat Rental", "Picnic Lunch", "National Park Fee"],
    exclusions: ["Airfare", "Meals (except picnic)"],
    klookLink:  "https://www.klook.com/en-PH/activity/pangasinan-hundred-islands/",
    pricing: [
      { tier: "Budget",   price: 1999, desc: "Basic tour only" },
      { tier: "Standard", price: 2999, desc: "Includes picnic and activities" },
    ],
  },
  {
    id: 3,
    title:      "Boracay All-In Vacation",
    location:   "Boracay",
    slug:       "boracay-all-in",
    basePrice:  8999,
    duration:   "3D2N",
    category:   "Standard",
    featured:   true,
    overview:   "Relax and party in Boracay with full package experience.",
    highlights: "White Beach, water sports, nightlife.",
    notes:      "Book in advance during peak season (Dec–Apr).",
    cover:      "https://static.cdntap.com/tap-assets-prod/wp-content/uploads/sites/11/2023/10/shutterstock_1497294326-1.jpg",
    itinerary: [
      {
        day: "Day 1", title: "Arrive in Paradise",
        desc: "Fly into Caticlan Airport. Bangka boat to Boracay Island. Check in at your beachfront hotel. Sunset walk along White Beach Station 1.",
        icon: "plane", tags: ["Arrival", "Hotel", "Beach"]
      },
      {
        day: "Day 2", title: "Beach & Water Sports",
        desc: "Morning island hopping tour with snorkeling stops at Crocodile Island and Crystal Cove. Afternoon free for water sports — jet ski, parasailing, banana boat. Evening at D'Mall.",
        icon: "boat", tags: ["Island Hopping", "Water Sports", "D'Mall"]
      },
      {
        day: "Day 3", title: "Free Day & Departure",
        desc: "Lazy morning at the beach. Optional massage session or souvenir shopping. Check-out and bangka boat back to Caticlan.",
        icon: "plane", tags: ["Leisure", "Check-out", "Departure"]
      },
    ],
    inclusions: ["Hotel Stay (2 nights)", "Island Hopping Tour", "Water Sports (1 session)", "Bangka Transfers"],
    exclusions: ["Airfare", "Nightlife Expenses", "Additional Activities"],
    klookLink:  "https://www.klook.com/en-PH/activity/boracay-island-hopping/",
    pricing: [
      { tier: "Budget",   price: 5999,  desc: "Basic hotel, no airfare" },
      { tier: "Standard", price: 8999,  desc: "Beach hotel + tours" },
      { tier: "Premium",  price: 13999, desc: "Beachfront villa + all activities" },
    ],
  },
];

/* ══════════════════════════════════════
   REVIEWS
══════════════════════════════════════ */
const REVIEWS = [
  { name: "Maria Santos",    dest: "Palawan",    stars: 5, initial: "M", text: "Absolutely seamless! TourEase handled everything — I just showed up and enjoyed. Best vacation ever." },
  { name: "Carlo Reyes",     dest: "Boracay",    stars: 5, initial: "C", text: "Super accommodating ang team. May mga tanong ako kung kelan pa lang, sumasagot agad sila. Highly recommended!" },
  { name: "Jen Lim",         dest: "Pangasinan", stars: 5, initial: "J", text: "Perfect family trip! Kids loved the Hundred Islands. Very affordable pa — worth every peso." },
  { name: "Paolo dela Cruz",  dest: "Palawan",   stars: 5, initial: "P", text: "The island hopping in El Nido exceeded all expectations. Crystal clear water and amazing service throughout." },
  { name: "Anna Villanueva",  dest: "Boracay",   stars: 5, initial: "A", text: "Booked 2 days before! TourEase fixed everything in 24 hours. Napakagaling ng serbisyo. 5 stars!" },
  { name: "Ryan Cruz",        dest: "Palawan",   stars: 5, initial: "R", text: "Very professional and transparent with pricing. No hidden charges. Will book again for our anniversary!" },
];

/* ══════════════════════════════════════
   HOTELS — keyed by destination
══════════════════════════════════════ */
const HOTELS_DATA = {
  Boracay: [
    { name: "Shangri-La Boracay",          type: "Luxury Resort",   price: "₱15,000–50,000", rating: 4.7, reviews: 3092, meals: "✅ Breakfast + Welcome Drink",     freeMeal: true,  klook: "https://www.klook.com/en-PH/hotel/shangrila-boracay/" },
    { name: "Henann Crystal Sands Resort", type: "Beach Resort",    price: "₱5,000–15,000",  rating: 4.3, reviews: 1941, meals: "✅ Breakfast Buffet + Cocktail",    freeMeal: true,  klook: "https://www.klook.com/en-PH/hotel/henann-boracay/" },
    { name: "The Lind Boracay",            type: "Boutique Hotel",  price: "₱8,000–25,000",  rating: 4.5, reviews: 1135, meals: "✅ Breakfast + D'Mall Shuttle",     freeMeal: true,  klook: "https://www.klook.com/en-PH/hotel/lind-boracay/" },
    { name: "La Carmela de Boracay",       type: "Budget Hotel",    price: "₱2,500–6,000",   rating: 3.6, reviews: 2931, meals: "❌ No free meals",                  freeMeal: false, klook: "https://www.klook.com/en-PH/hotel/la-carmela-boracay/" },
  ],
  Palawan: [
    { name: "Astoria Palawan",              type: "Beach Resort",   price: "₱6,000–20,000",  rating: 4.6, reviews: 2481, meals: "✅ Dinner Buffet + Breakfast",       freeMeal: true,  klook: "https://www.klook.com/en-PH/hotel/astoria-palawan/" },
    { name: "Seda Lio (El Nido)",           type: "Beach Resort",   price: "₱8,000–22,000",  rating: 4.5, reviews: 1056, meals: "✅ Breakfast Buffet + Pool Bar",     freeMeal: true,  klook: "https://www.klook.com/en-PH/hotel/seda-lio-el-nido/" },
    { name: "Two Seasons Coron Bayside",    type: "Boutique Hotel", price: "₱5,000–14,000",  rating: 4.4, reviews: 726,  meals: "✅ Breakfast + BOGO Drinks",        freeMeal: true,  klook: "https://www.klook.com/en-PH/hotel/two-seasons-coron/" },
    { name: "Hue Hotels Puerto Princesa",   type: "City Hotel",     price: "₱3,500–9,000",   rating: 4.4, reviews: 1396, meals: "✅ Breakfast + Rooftop Bar",         freeMeal: true,  klook: "https://www.klook.com/en-PH/hotel/hue-puerto-princesa/" },
  ],
  Pangasinan: [
    { name: "Puerto Del Sol Beach Resort",  type: "Beach Resort",   price: "₱3,500–9,000",   rating: 4.3, reviews: 832,  meals: "✅ FREE Breakfast Buffet",          freeMeal: true,  klook: "https://www.klook.com/en-PH/hotel/puerto-del-sol/" },
    { name: "De Porch",                     type: "Boutique Hotel", price: "₱3,000–7,000",   rating: 4.8, reviews: 45,   meals: "✅ Breakfast + Free Karaoke",       freeMeal: true,  klook: "https://www.klook.com/en-PH/hotel/de-porch-pangasinan/" },
    { name: "Birdland Beach Club",          type: "Eco Beach Club", price: "₱2,000–6,000",   rating: 3.9, reviews: 239,  meals: "❌ No free meals",                  freeMeal: false, klook: "https://www.klook.com/en-PH/hotel/birdland-pangasinan/" },
  ],
};

/* ══════════════════════════════════════
   ISLAND HOPPING TOURS
══════════════════════════════════════ */
const ISLAND_HOPPING = [
  { dest: "Palawan", name: "El Nido Island Hopping Tour A", duration: "Full Day", price: "₱1,200–1,800 / pax", highlights: "Lagoons, Hidden Beach, Cathedral Cave", klook: "https://www.klook.com/en-PH/activity/2889-island-hopping-el-nido-palawan/" },
  { dest: "Palawan", name: "Coron Ultimate Tour", duration: "Full Day", price: "₱2,200 / pax", highlights: "Kayangan Lake, Twin Lagoons, Barracuda Lake", klook: "https://www.klook.com/en-PH/activity/coron-tour-palawan/" },
  { dest: "Boracay", name: "Boracay Island Hopping", duration: "Half Day", price: "₱800–1,200 / pax", highlights: "Crystal Cove, Crocodile Island, Snorkeling", klook: "https://www.klook.com/en-PH/activity/boracay-island-hopping/" },
  { dest: "Pangasinan", name: "Hundred Islands Day Tour", duration: "Full Day", price: "₱700–1,000 / pax", highlights: "Governor's Is., Children's Is., Quezon Is.", klook: "https://www.klook.com/en-PH/activity/pangasinan-hundred-islands/" },
];

/* ══════════════════════════════════════
   AIRFARE GUIDE (static reference)
══════════════════════════════════════ */
const AIRFARE = {
  Palawan:    { airports: ["Puerto Princesa (PPS)", "El Nido (ENI)", "Coron/Busuanga (USU)"], fromMNL: "₱1,500–6,000", duration: "~1h 20min", tip: "Cebu Pacific and AirAsia offer cheapest fares 3–6 weeks ahead." },
  Boracay:    { airports: ["Caticlan (MPH)", "Kalibo (KLO)"], fromMNL: "₱800–4,000", duration: "~50min", tip: "Caticlan is closest (20min to beach). Kalibo is cheaper but 2hr van ride." },
  Pangasinan: { airports: [], fromMNL: "Bus: ₱350–600", duration: "~4–5 hrs bus", tip: "No direct flights. Take Victory Liner or Five Star bus from Cubao/Pasay." },
};

/* ══════════════════════════════════════
   NIGHTLIFE (static reference)
══════════════════════════════════════ */
const NIGHTLIFE = [
  { dest: "Boracay", name: "Epic Boracay", type: "Beach Club & Bar",    desc: "Iconic beachfront bar at Station 2. Fire dancers nightly. Best sunset view on the island.",       price: "Free entry · ₱200–500 drinks", open: "3PM–3AM",  url: "https://www.tripadvisor.com.ph/Attraction_Review-d1968987-Boracay.html" },
  { dest: "Boracay", name: "Summer Place",  type: "Nightclub",           desc: "Biggest nightclub on the island with international DJs every weekend and full production shows.",   price: "₱300–500 cover",              open: "10PM–4AM", url: "https://www.tripadvisor.com.ph/Attraction_Review-Boracay-Summer-Place.html" },
  { dest: "Boracay", name: "Red Pirates Pub", type: "Beach Bar",         desc: "Chilled beach bar right on White Beach. Famous for fire shows, cheap buckets, and live acoustic.", price: "₱150–400 drinks",             open: "5PM–2AM",  url: "https://www.tripadvisor.com.ph/Restaurant_Review-Boracay.html" },
  { dest: "Boracay", name: "Hey Jude",      type: "Live Music Bar",      desc: "Classic Beatles-themed bar with live bands nightly. Must-visit for music lovers on the island.",    price: "No cover · ₱100–300 drinks",  open: "6PM–2AM",  url: "https://www.tripadvisor.com.ph/Restaurant_Review-Boracay-Hey-Jude.html" },
  { dest: "Palawan", name: "Ka-Lui Restaurant", type: "Dinner + Live Music", desc: "Iconic bamboo hut restaurant with live Filipino folk music and fresh seafood. Reservation required.", price: "₱600–1,200/person",        open: "11AM–10PM", url: "https://www.tripadvisor.com.ph/Restaurant_Review-Puerto_Princesa-Ka_Lui.html" },
  { dest: "Palawan", name: "Kinabuch Bar & Grill", type: "Rooftop Bar",  desc: "Chill rooftop vibe in Puerto Princesa with live acoustic bands and affordable Filipino pub grub.",  price: "₱200–600",                    open: "4PM–1AM",  url: "https://www.tripadvisor.com.ph/Restaurant_Review-Puerto_Princesa-Kinabuch.html" },
  { dest: "Palawan", name: "The Pukka Bar",  type: "Beach Club",          desc: "El Nido's most popular sunset bar. Floor-to-ceiling views over Bacuit Bay. Cocktails and bites.", price: "₱300–800",                    open: "4PM–12AM", url: "https://www.tripadvisor.com.ph/Restaurant_Review-El_Nido-Pukka_Bar.html" },
];
