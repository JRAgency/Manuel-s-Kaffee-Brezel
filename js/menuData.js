/* ============================================================
   Manuel's Kaffee & Brezel — Speisekarte (Datenquelle)
   ------------------------------------------------------------
   Zentrale, erweiterbare Datenstruktur.
   Neue Produkte einfach im passenden Kategorie-Array ergänzen:
     { name, price, desc?, badge? }
     badge: "Empfehlung" | "Beliebt" | "Bestseller" | "Neu"
   Preise exakt aus der Original-Speisekarte übernommen.
   ============================================================ */
window.MENU_DATA = {
  // Hinweis: Das Icon wird in menu.js über den "key" gemappt (einheitliches Line-Icon-Set).
  categories: [
    { key: "kaffee",      label: "Kaffee",     intro: "Handverlesene Bohnen, mit Ruhe frisch gebrüht." },
    { key: "fruehstueck", label: "Frühstück",  feature: true, intro: "Der schönste Start in den Tag — frisch für dich zubereitet." },
    { key: "smoothies",   label: "Smoothies",  intro: "Frisch gemixt · jede Sorte 5,50 €" },
    { key: "fresh",       label: "Fresh",      intro: "Alle frisch gepresst · 350 ml" },
    { key: "cocktails",   label: "Cocktails",  intro: "Cremige Café-Cocktails, frisch gemixt." },
    { key: "schokolade",  label: "Schokolade", intro: "Warm, cremig und verführerisch." },
    { key: "kakao",       label: "Kakao",      intro: "Mit warmer Milch." },
    { key: "tee",         label: "Tee",        intro: "Premium Bio-Qualität." },
    { key: "limonaden",   label: "Limonaden",  intro: "Fruchtig & spritzig · jede Sorte 4,80 €" },
    { key: "croissants",  label: "Croissants", intro: "Buttrig, frisch, französisch inspiriert." }
  ],

  items: {
    kaffee: [
      { name: "Ristretto", price: "2,40 €" },
      { name: "Espresso", price: "2,50 €" },
      { name: "Doppio", price: "3,50 €" },
      { name: "Americano", price: "3,20 €" },
      { name: "Macchiato", price: "3,00 €" },
      { name: "Kaffee mit Milch", price: "3,50 €" },
      { name: "Cappuccino", price: "3,50 €", badge: "Beliebt" },
      { name: "Latte Macchiato", price: "3,50 €" },
      { name: "Kaffee mit laktosefreier Milch", price: "3,50 €" }
    ],

    fruehstueck: [
      { name: "Nach englischer Art", price: "14,50 €" },
      { name: "Deutsches Frühstück", price: "14,00 €" },
      { name: "À la Française", price: "15,50 €" },
      { name: "Nach Manuel's Art", price: "16,50 €", badge: "Empfehlung" }
    ],

    smoothies: [
      { name: "All Day Choco", price: "5,50 €" },
      { name: "Tropical Boost", price: "5,50 €" },
      { name: "Green Energy", price: "5,50 €" },
      { name: "Fitness Delight", price: "5,50 €" },
      { name: "Melon Splash", price: "5,50 €" },
      { name: "Vanilla Sunset", price: "5,50 €" },
      { name: "Berry Red", price: "5,50 €" },
      { name: "Straw Basil", price: "5,50 €" },
      { name: "Peanut Butter Cake", price: "5,50 €" },
      { name: "Berry Lime", price: "5,50 €" }
    ],

    fresh: [
      { name: "Orange", price: "5,80 €" },
      { name: "Karotte", price: "6,80 €" },
      { name: "Apfel", price: "5,80 €" },
      { name: "Mischung Ihrer Wahl", price: "6,80 €" }
    ],

    cocktails: [
      { name: "Kaffee Cocktail", price: "4,80 €" },
      { name: "Bananen Cocktail", price: "4,80 €" },
      { name: "Beeren Cocktail", price: "5,50 €" },
      { name: "Milch Cocktail", price: "4,80 €" },
      { name: "Schokoladen Cocktail", price: "4,80 €" }
    ],

    schokolade: [
      { name: "Heiße Schokolade", price: "4,80 €", desc: "Mit Schlagsahne und Mandeln" }
    ],

    kakao: [
      { name: "Kakao", price: "3,90 €", desc: "Mit warmer Milch" }
    ],

    tee: [
      { name: "Premium Bio Tee", price: "3,00 €" }
    ],

    limonaden: [
      { name: "Pfirsich", price: "4,80 €" },
      { name: "Zitrone", price: "4,80 €" },
      { name: "Mandarine", price: "4,80 €" },
      { name: "Apfel-Granatapfel", price: "4,80 €" },
      { name: "Erdbeer-Zitrone", price: "4,80 €" }
    ],

    croissants: [
      { name: "Croissant Royal", price: "4,20 €" },
      { name: "Croissant Italienisch", price: "4,00 €" }
    ]
  }
};
