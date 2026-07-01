# Manuel's Kaffee & Brezel — Website-Demo

Unverbindliche Design-Demo, erstellt von **JR Agency Services** für *Manuel's Kaffee & Brezel*, Neulandstraße 12, 74889 Sinsheim.

## Ansehen

Zwei Wege:

1. **Einfach doppelklicken** auf `index.html` — öffnet direkt im Browser (keine Installation nötig).
2. **Lokaler Server** (empfohlen für 100 % korrektes Verhalten):
   ```bash
   npx serve .
   # Alternative mit Python:  python -m http.server 4173
   # danach die angezeigte URL im Browser öffnen
   ```

## Aufbau

```
index.html          — komplette Startseite (alle Sektionen)
css/styles.css      — Design-System & Layout
js/main.js          — Interaktionen (Reveal, Menü, Live-Öffnungsstatus, Karte)
favicon.svg         — Marken-Emblem
images/             — Bildmaterial
```

## Sektionen

Hero · Highlight-Ticker · Über uns + Kennzahlen · Spezialitäten (Frühstück · Brezeln · Kaffee) ·
Galerie · Google-Bewertungen · Instagram · Standort/Öffnungszeiten/Kontakt · Footer.

## Technische Highlights

- Vollständig **responsiv** (Smartphone, Tablet, Desktop)
- **Live-Öffnungsstatus** („Jetzt geöffnet / geschlossen") aus den echten Öffnungszeiten
- **DSGVO-freundliche Karte**: Google Maps lädt erst nach aktivem Klick
- **SEO**: Title, Meta-Description, Open Graph, `LocalBusiness`-JSON-LD (lokale Sichtbarkeit), Alt-Texte
- Sanfte Scroll-Animationen, Hover-Effekte, klickbare Telefon-/Adress-/Instagram-Links
- Klickbare Telefonnummer, Adresse mit Google-Maps-Verlinkung, kein Kontaktformular (wie gewünscht)

## Hinweise für die finale Version

- **Bilder**: aktuell hochwertige, lizenzfreie Platzhalter von [Pexels](https://www.pexels.com) (kommerziell frei nutzbar, keine Namensnennung nötig). Für den Live-Auftritt idealerweise durch **echte Fotos** aus dem Café ersetzen — authentischer und stärker.
- **Schriften**: Fraunces + Inter über Google Fonts. Für maximale DSGVO-Konformität werden diese in der Live-Version selbst gehostet.
- **Bewertungstexte**: sinngemäß aus echten Google-Rezensionen formuliert (nicht 1:1 kopiert), Namen als Beispiel.
- **Domain**: Platzhalter `manuels-kaffee-brezel.de` in den Meta-Tags — wird auf die echte Domain angepasst.
- **Impressum & Datenschutz**: für den Live-Betrieb ergänzen wir die Pflichtseiten.

---
© Manuel's Kaffee & Brezel · Demo & Gestaltung: JR Agency Services
