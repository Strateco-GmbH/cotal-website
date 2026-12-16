# cotal-by-strateco

Website für COTAL (a STRATECO company) auf einer neuen Codebase: SvelteKit statt
WordPress/Themify, komplett eigener Code, ohne Plugins, ohne jQuery, ohne Tracker.

Vorlage ist die bestehende Seite `www.cotal.de`. Texte, Bildmarke und Kundenlogos sind
mit Freigabe des Rechteinhabers übernommen. Struktur: Startseite als One-Pager,
Referenzen, Jobs und Kontakt als eigene Seiten, dazu Über uns, Impressum und Datenschutz.

## Stack

- SvelteKit 3 (Svelte 5, Runes) + Vite 8
- Tailwind CSS v4 mit `@theme` in `src/routes/layout.css` (kein `tailwind.config.js`)
- DaisyUI 5 als Plugin, eigenes Theme `cotal` (Bordeaux `#881816`, Anthrazit, Weiß)
- Icons: `@lucide/svelte`, als Komponenten importiert
- Font: Inter Variable, selbst gehostet über `@fontsource-variable/inter` (kein Google-Fonts-Request)
- Kein Google Analytics, keine Cookies, keine Einwilligungsbanner

## Struktur

```
src/
  routes/
    layout.css              Design-Tokens, Theme, Marker-Hinterlegung
    +layout.svelte          Header + Footer, Skip-Link
    +page.svelte            Startseite: Hero, Über uns, Leistungen, Innovation, Kunden, CTA
    +error.svelte           404
    ueber-uns/              Geschichte, STRATECO-Netzwerk, Leitbild
    referenzen/             Kundenstimmen + Karussell
    jobs/                   Aufgabenfelder, Personio-Portal, Bewerbung
    kontakt/                Formular (Netlify Forms), Kontaktdaten, Standorte
    impressum/, datenschutz/
  lib/
    site.ts                 Navigation, Kontaktdaten, Kundenliste
    content.ts              1:1 Texte der Ist-Seite: Leistungen, Innovation, Leitbild, Zitate
    legal.ts                Impressumsdaten, Haftungstexte
    components/
      Header.svelte         Sticky-Header, Mobilmenü
      Footer.svelte         Spalten, Rechtliches, Meldeportal
      Typewriter.svelte     Tipp-Animation mit Marker-Hinterlegung
      ServiceItem.svelte    Icon im Kreis, Ring füllt sich beim Scrollen
      ClientCarousel.svelte Logo-Karussell mit Auto-Advance und Pfeilen
      Seo.svelte            Titel, Beschreibung, Canonical, Open Graph
      SectionHead.svelte    Kicker + Überschrift (h1/h2) + Lead
static/img/                 Logo und Kundenlogos
```

## Besonderheiten

**Hero:** Das Wort nach „COTAL Communication“ wird Buchstabe für Buchstabe getippt
(Freundlich, Kompetent, Vielseitig), ein Marker-Streifen füllt sich mit dem Wort, dann
wird gelöscht und das nächste Wort getippt. Bei `prefers-reduced-motion` steht das erste
Wort ohne Animation.

**Leistungen:** Inbound (7) und Outbound (5) mit Icon im Kreis. Der Ring um das Icon füllt
sich, sobald der Punkt in den Sichtbereich kommt, leicht gestaffelt. Bei reduzierter
Bewegung sofort gefüllt.

**Karussell:** läuft alle 4,2 s weiter, pausiert bei Hover und Tastaturfokus, Pfeile
scrollen zwei Karten.

## Entwickeln

Yarn 4 über Corepack, die Version ist in `package.json` (`packageManager`) festgelegt.

```bash
corepack enable    # einmalig pro Rechner
yarn install
yarn dev           # http://localhost:5173
yarn build
yarn preview
```

## Deployment (Netlify)

`netlify.toml` enthält Build-Befehl, Ausgabeordner (`build/`), Node-Version und Header.
Repository in Netlify verknüpfen, weitere Build-Einstellungen sind nicht nötig. Für das
Kontaktformular muss die Formularerkennung in Netlify unter „Forms“ aktiviert sein.

Domain: `cotal.de` in Netlify als Primary Domain setzen, `www.cotal.de` leitet dann dorthin um.
Die Adresse steht in `src/lib/site.ts` (`siteUrl`) und in `static/robots.txt`.

## Vor dem Livegang

- Kontaktformular läuft über Netlify Forms: Formularerkennung aktivieren und
  E-Mail-Benachrichtigung einrichten.
- Datenschutzerklärung: Abschnitte zu Analyse-Cookies, Newsletter und Google-Diensten sind als
  "gilt nicht für diese Website" markiert. Vollständige Fassung vor Livegang mit dem
  Datenschutzbeauftragten der STRATECO abgleichen.
- In Rücksprache klären (bis dahin bewusst unverändert):
  - Verantwortlicher in der Datenschutzerklärung: dort steht „STRATECO netcom GmbH“ samt eigener
    E-Mail-Adresse und Website, im Impressum „STRATECO GmbH“. Die netcom ist eine eigene,
    ausgegründete Gesellschaft. Offen ist, ob sie für COTAL verantwortlich ist.
  - Netlify in der Datenschutzerklärung nennen (Hosting und Auftragsverarbeitung), unabhängig vom
    Serverstandort. Die Aussage „Hosting in Deutschland“ mit Netlify klären: Die Region (z. B.
    Frankfurt) ist laut Doku für Functions wählbar, die diese Seite nicht nutzt. Zu statischen
    Dateien und Formulardaten nennt die Doku keinen Speicherort.
  - Kontaktformular in der Datenschutzerklärung: Netlify Forms ist nicht beschrieben, stattdessen
    steht dort „keine Weitergabe der Daten an Dritte“.
  - Kundenzitat der Westfalenhallen (Referenzen) nennt noch die „COTAL GmbH“.
- HTTPS für die Domain: die Ist-Seite `www.cotal.de` liefert derzeit kein gültiges Zertifikat.
