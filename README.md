# PolySol – Website (Landingpage)

Next.js 16 (App Router), TypeScript und Tailwind CSS 4. Umgesetzt nach dem Figma-Mockup.

## Starten

```bash
npm install      # nur beim ersten Mal
npm run dev      # Entwicklungsserver → http://localhost:3000
```

Produktionsbuild: `npm run build && npm start`.

## Struktur

```
src/app/layout.tsx                    Schrift, Metadaten, Header und Footer für alle Seiten
src/app/page.tsx                      Startseite (Hero, Kundenband, Über uns, Dienstleistungen)
src/app/dienstleistungen/*/page.tsx   Je eine Unterseite pro Dienstleistung (statisch)
src/app/globals.css                   Gestaltungssystem: Farben, Typografie, Raster, Abstände, Bewegung
src/app/actions/contact.ts            Server Action des Kontaktformulars
src/components/                       Header (mit Dropdown), Hero, About, Services, ServicePage, SiteFooter (mit Kontakt und Team) …
src/components/ServiceCard.tsx        Dienstleistungs-Kachel (Startseite und Unterseiten)
src/components/ui/                    Button/TextLink, Reveal (Einblenden), HandDrawnArrow, SiteImage
src/content/services.ts               Alle Inhalte der drei Dienstleistungen (eine Quelle für alles)
src/content/landing.ts                Texte der Startseite
src/content/site.ts                   Firmendaten, Ansprechpartner, Navigation
src/content/image-credits.ts          Bildnachweis (erscheint im Footer)
src/lib/contact-mail.ts               Hier wird später der E-Mail-Dienst angebunden
```

## Seiten und Navigation

- `/` Startseite, `/dienstleistungen/softwareentwicklung`, `/dienstleistungen/systemoptimierung`,
  `/dienstleistungen/it-infrastruktur`.
- **Dienstleistungen** (Navigation): Klick springt zu den Kacheln der Startseite; Hover oder der Pfeil
  daneben öffnet ein Dropdown mit den drei Unterseiten (Esc schliesst, mobil als eingerückte Liste).
- **Kontakt** gehört zum Footer und steht auf jeder Seite. Der Navigationspunkt «Kontakt» führt immer
  zum Formular auf der Startseite und setzt den Cursor ins Feld «Name».
- Eine neue Dienstleistung: Eintrag in `services.ts` ergänzen und einen Ordner unter
  `src/app/dienstleistungen/` mit derselben `page.tsx` anlegen (Slug anpassen).

## Gestaltungssystem (src/app/globals.css)

- **Schrift:** nur Inter, für Titel und Text. Gewichte: 400 Text, 500 Überschriften, 600–700 Beschriftungen.
- **Typografie:** feste Rollen `type-hero`, `type-h2`, `type-h3`, `type-tile`, `type-lead`, `type-body`,
  `type-small`, `type-label`. Keine Einzelgrössen in den Komponenten.
- **Seitenrand:** 40 / 40 / 112 px (Mobile / Tablet / Desktop), Inhaltsbreite 1216 px bei 1440 px.
- **Abstandsstufen** (je Zweck eine Stufe): `section-space` (zwischen Sektionen), `block-space`
  (Überschrift-Block → Inhalt), `title-space` (Überschrift → Text), `grid-gap` (zwischen Elementen).
  Ein Wert ändert sich an einer Stelle: die Variablen `--space-*` und `--page-pad`.
- **Farben:** Dunkelblau `hero`, Hellblau `tile-light`, Mittelblau `tile-dark`, helles `mist`,
  Text `ink`/`text`/`muted`.
- **Aktionen:** `ButtonLink` (eckige Fläche, Hauptaktion) und `TextLink` (sekundär, unterstrichen),
  beide mit dem handgezeichneten Pfeil.
- **Bilder:** Fotos immer mit einer versetzten farbigen Fläche kombiniert – wie im Mockup. Die vier Dienstleistungskacheln liegen als 2×2-Raster rechts neben Titel und Einleitung (Mobile 1 Spalte) mit identischen Proportionen; das Bild sitzt bewusst versetzt und hebt sich beim Hover.
- **Fokus:** gut sichtbare Outline in PolySol-Blau, auf dunklem Grund weiss.
- **Bewegung** (aus bei «Bewegung reduzieren»): Das Hero-Bild zieht beim Laden auf volle Breite auf und
  zoomt minim; Navigation und Hero-Inhalte blenden nacheinander ein. Inhalte weiter unten blenden beim
  Scrollen sanft ein (`Reveal`). Das Kundenband läuft langsam durch. Kacheln reagieren auf Hover.

## Bilder

| Bild | Quelle | Lizenz |
| --- | --- | --- |
| Testlogos Kundenband | erfundene Namen, selbst erstellt (`public/images/logos-test/`) | – |
| Teamporträts | polysol.ch (PolySol GmbH) | eigene Bilder |
| Hero-Hintergrund (Luzern, Pilatus) | Ermell, Wikimedia Commons, im Bild blau eingefärbt | CC BY-SA 4.0 |
| Notizen am Laptop | Shixart1985, Wikimedia Commons | CC BY 2.0 |
| Code am Bildschirm | Markus Spiske, Wikimedia Commons | CC0 |
| Besprechung | Kalsau, Wikimedia Commons | CC BY 2.0 |
| Netzwerk-Switch | Helpameout, Wikimedia Commons | CC BY-SA 3.0 |

Links zu den Originalen: `src/content/image-credits.ts`. Bei CC BY / CC BY-SA ist die Namensnennung
Pflicht – sie steht in der Fusszeile. Wer ein Bild ersetzt, passt dort auch den Nachweis an.

## Offene Punkte

Im Code mit `TODO(Asset)` bzw. `TODO(E-Mail-Dienst)` markiert:

- Hero-Hintergrund ist ein freies Foto (Pilatus in der Dämmerung) → bei Bedarf durch das Originalbild ersetzen (`hero` in `landing.ts`).
- Logo (`public/images/polysol-logo-transparent.png`) ist ein freigestelltes PNG → bei Gelegenheit durch die SVG-Originaldatei ersetzen.
- Kundenband zeigt **erfundene Testlogos** → durch echte, freigegebene Logos ersetzen (`customerLogos` in `landing.ts`).
- Teamporträts sind klein (210 px) → für eine grössere Darstellung neue Fotos nötig.
- Echte Projektreferenzen fehlen; die Kacheln beschreiben deshalb die Dienstleistungen.
- Kontaktformular: Validierung und Server Action funktionieren, ein E-Mail-Dienst ist noch nicht
  angebunden. Das Formular weist offen darauf hin.
- Kontaktdaten stammen von polysol.ch → vor dem Livegang prüfen. Impressum/Datenschutz fehlen noch.
