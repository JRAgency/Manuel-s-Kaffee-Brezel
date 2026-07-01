/* ============================================================
   Manuel's Kaffee & Brezel — Speisekarte (Rendering & Interaktion)
   Baut Pill-Navigation + Produktkarten aus MENU_DATA.
   Kategoriewechsel: weiches Fade / Slide / Scale.
   ============================================================ */
(function () {
  "use strict";

  const data = window.MENU_DATA;
  const root = document.getElementById("menu-root");
  if (!data || !root) return;

  const nav = document.getElementById("menu-nav");
  const panel = document.getElementById("menu-panel");
  const grid = document.getElementById("menu-grid");
  const introEl = document.getElementById("menu-intro");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const BADGE_CLASS = {
    "Empfehlung": "empfehlung",
    "Beliebt": "beliebt",
    "Bestseller": "bestseller",
    "Neu": "neu"
  };

  /* ---------- Einheitliches Line-Icon-Set (24×24, stroke=currentColor) ---------- */
  const ICONS = {
    // Kaffeetasse mit Dampf
    kaffee:
      '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v2"/><path d="M10 2v2"/><path d="M14 2v2"/>',
    // Besteck (Gabel & Messer)
    fruehstueck:
      '<path d="M6 2v4a2.5 2.5 0 0 0 5 0V2"/><path d="M8.5 2v4"/><path d="M8.5 8.4V22"/><path d="M17.2 2c-1.5 1.8-1.5 6.8 0 8.8"/><path d="M17.2 10.8V22"/>',
    // Becher mit Trinkhalm
    smoothies:
      '<path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8"/><path d="M5 8h14"/><path d="M7 15a6.5 6.5 0 0 1 5 0 6.5 6.5 0 0 0 5 0"/><path d="m12 8 1-6 3 1.4"/>',
    // Zitrusfrucht
    fresh:
      '<path d="M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z"/><path d="M19.65 15.66A8 8 0 0 1 8.35 4.34"/><path d="m14 10-5.5 5.5"/><path d="M14 17.85V10H6.15"/>',
    // Cocktailglas
    cocktails:
      '<path d="M8 22h8"/><path d="M12 11v11"/><path d="m19 3-7 8-7-8Z"/>',
    // Tasse mit Dampf (Schokolade)
    schokolade:
      '<path d="M4 8h12v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M16 9h2.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 2.2c-.7.9-.7 1.8 0 2.7"/><path d="M12 2.2c-.7.9-.7 1.8 0 2.7"/>',
    // Becher (Kakao)
    kakao:
      '<path d="M7 8h10l-1.2 11.2a2 2 0 0 1-2 1.8H10.2a2 2 0 0 1-2-1.8z"/><path d="M6 8h12"/><path d="M9.5 2.6c-.6.8-.6 1.6 0 2.4"/><path d="M13 2.6c-.6.8-.6 1.6 0 2.4"/>',
    // Teetasse mit Blatt
    tee:
      '<path d="M5 9h10v3a5 5 0 0 1-5 5 5 5 0 0 1-5-5z"/><path d="M15 10h2.2a2.3 2.3 0 0 1 0 4.6H15"/><path d="M4 20h11"/><path d="M9.9 3.2c1.6 0 2.8 1.2 2.8 2.8-1.6 0-2.8-1.2-2.8-2.8Z"/>',
    // Glas mit Trinkhalm & Zitronenscheibe
    limonaden:
      '<path d="M6 4h12l-1.1 15.2a2 2 0 0 1-2 1.8H9.1a2 2 0 0 1-2-1.8z"/><path d="M13.6 4 12 10.3"/><path d="M6.6 9.5h10.8"/><circle cx="10" cy="14.4" r="1.8"/><path d="M10 12.6v3.6"/>',
    // Croissant (Halbmond mit Kerben)
    croissants:
      '<path d="M4.2 15.3c-.6-.3-.6-1.1 0-1.4 2.3-1.3 3.6-4.1 6.2-5.5 2.8-1.5 6.2-1.1 8.5.6.5.4.3 1.3-.4 1.4-2.5.3-5 .2-7.4 1.4-2.5 1.3-3.8 3.6-4.9 5.9-.3.6-1.2.6-1.6.1z"/><path d="M9.2 10.2 10.6 12.6"/><path d="m13 9 1.3 2.3"/>'
  };

  function iconSVG(key) {
    const inner = ICONS[key] || ICONS.kaffee;
    return (
      '<svg class="menu-pill__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      inner + "</svg>"
    );
  }

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  /* ---------- Build category pills ---------- */
  data.categories.forEach((cat, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "menu-pill" + (idx === 0 ? " active" : "");
    btn.dataset.key = cat.key;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
    btn.innerHTML = iconSVG(cat.key) + '<span class="menu-pill__label">' + esc(cat.label) + "</span>";
    btn.addEventListener("click", () => select(cat.key));
    nav.appendChild(btn);
  });

  /* ---------- Card markup ---------- */
  function cardHTML(item, i, featured) {
    const badge = item.badge
      ? '<span class="menu-badge menu-badge--' +
        (BADGE_CLASS[item.badge] || "beliebt") +
        '">' + esc(item.badge) + "</span>"
      : "";
    const desc = item.desc ? '<p class="menu-card__desc">' + esc(item.desc) + "</p>" : "";
    return (
      '<article class="menu-card' + (featured ? " menu-card--feature" : "") +
      '" style="--i:' + i + '">' +
      badge +
      '<div class="menu-card__head">' +
      '<h4 class="menu-card__name">' + esc(item.name) + "</h4>" +
      '<span class="menu-card__price">' + esc(item.price) + "</span>" +
      "</div>" +
      desc +
      "</article>"
    );
  }

  /* ---------- Render a category ---------- */
  let current = null;
  function render(key) {
    const cat = data.categories.find((c) => c.key === key);
    const items = data.items[key] || [];
    const featured = !!cat.feature;

    grid.dataset.cols = featured ? "2" : "3";
    panel.classList.toggle("is-feature", featured);
    introEl.textContent = cat.intro || "";
    grid.innerHTML = items.map((it, i) => cardHTML(it, i, featured)).join("");

    // Stagger-in cards on next frame
    requestAnimationFrame(() => {
      grid.querySelectorAll(".menu-card").forEach((c) => c.classList.add("in"));
    });
  }

  /* ---------- Select with soft transition ---------- */
  function select(key) {
    if (key === current) return;

    nav.querySelectorAll(".menu-pill").forEach((p) => {
      const on = p.dataset.key === key;
      p.classList.toggle("active", on);
      p.setAttribute("aria-selected", on ? "true" : "false");
    });

    if (prefersReduced || current === null) {
      current = key;
      render(key);
      return;
    }

    grid.classList.add("switching");
    window.setTimeout(() => {
      current = key;
      render(key);
      grid.classList.remove("switching");
    }, 280);
  }

  /* ---------- Render on first scroll into view ---------- */
  let inited = false;
  function init() {
    if (inited) return;
    inited = true;
    select(data.categories[0].key);
  }

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            init();
            io.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(root);
  } else {
    init();
  }
})();
