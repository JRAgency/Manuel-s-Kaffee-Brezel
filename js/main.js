/* ============================================================
   Manuel's Kaffee & Brezel — Interaktionen
   ============================================================ */
(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById("header");
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile drawer ---------- */
  const burger = document.getElementById("burger");
  const drawer = document.getElementById("drawer");
  const toggleDrawer = (open) => {
    const willOpen = open ?? !drawer.classList.contains("open");
    drawer.classList.toggle("open", willOpen);
    burger.classList.toggle("open", willOpen);
    burger.setAttribute("aria-expanded", String(willOpen));
    document.body.style.overflow = willOpen ? "hidden" : "";
  };
  burger.addEventListener("click", () => toggleDrawer());
  drawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => toggleDrawer(false));
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) toggleDrawer(false);
  });

  /* ---------- Smooth scroll with header offset ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 62;
      window.scrollTo({ top: y, behavior: prefersReduced ? "auto" : "smooth" });
    });
  });

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  }

  /* ---------- Live opening status ---------- */
  // Mo–Sa 08:00–18:00, So geschlossen
  function updateStatus() {
    const now = new Date();
    const day = now.getDay(); // 0 = So
    const mins = now.getHours() * 60 + now.getMinutes();
    const open = 8 * 60, close = 18 * 60;
    const isOpenDay = day >= 1 && day <= 6;
    const isOpen = isOpenDay && mins >= open && mins < close;

    const dot = document.querySelector("#heroStatus .status-dot");
    const txt = document.getElementById("heroStatusText");
    if (txt && dot) {
      if (isOpen) {
        dot.classList.remove("closed");
        const closeH = 18;
        txt.textContent = `Jetzt geöffnet · bis ${closeH}:00 Uhr`;
      } else {
        dot.classList.add("closed");
        // Determine next opening
        let nextTxt = "Jetzt geschlossen";
        if (isOpenDay && mins < open) nextTxt = "Öffnet heute um 08:00 Uhr";
        else nextTxt = day === 6 ? "Geschlossen · Mo wieder ab 08:00 Uhr" : (day === 0 ? "Sonntag Ruhetag · Mo ab 08:00 Uhr" : "Geschlossen · morgen ab 08:00 Uhr");
        txt.textContent = nextTxt;
      }
    }

    // Highlight today's row in the hours table
    document.querySelectorAll("#hours .hours__row").forEach((row) => {
      row.classList.remove("today");
      if (Number(row.dataset.day) === day) {
        row.classList.add("today");
        const t = row.querySelector(".t");
        if (t && !row.querySelector(".today-pill")) {
          const pill = document.createElement("span");
          pill.className = "today-pill";
          pill.textContent = isOpen ? "geöffnet" : "heute";
          t.appendChild(document.createTextNode(" "));
          t.appendChild(pill);
        }
      }
    });
  }
  updateStatus();
  setInterval(updateStatus, 60 * 1000);

  /* ---------- Consent-gated Google Map ---------- */
  const loadMapBtn = document.getElementById("loadMap");
  const mapWrap = document.getElementById("mapWrap");
  const mapConsent = document.getElementById("mapConsent");
  const MAP_SRC =
    "https://maps.google.com/maps?q=Neulandstra%C3%9Fe%2012%2C%2074889%20Sinsheim&t=&z=15&ie=UTF8&iwloc=&output=embed";

  function injectMap() {
    const iframe = document.createElement("iframe");
    iframe.src = MAP_SRC;
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.title = "Standort von Manuel's Kaffee & Brezel in Sinsheim";
    iframe.setAttribute("allowfullscreen", "");
    if (mapConsent) mapConsent.style.display = "none";
    mapWrap.appendChild(iframe);
  }
  if (loadMapBtn) {
    loadMapBtn.addEventListener("click", () => {
      try { localStorage.setItem("mk_map_consent", "1"); } catch (e) {}
      injectMap();
    });
  }
  try {
    if (localStorage.getItem("mk_map_consent") === "1") injectMap();
  } catch (e) {}

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Subtle hero parallax (desktop only) ---------- */
  if (!prefersReduced && window.matchMedia("(min-width: 900px)").matches) {
    const heroMedia = document.querySelector(".hero__media");
    if (heroMedia) {
      let ticking = false;
      window.addEventListener(
        "scroll",
        () => {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            const y = Math.min(window.scrollY, 700);
            heroMedia.style.transform = `translateY(${y * 0.12}px)`;
            ticking = false;
          });
        },
        { passive: true }
      );
    }
  }
})();
