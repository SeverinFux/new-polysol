/**
 * Inhalte der Startseite.
 *
 * Fachliche Aussagen stützen sich auf polysol.ch. Bildquellen: src/content/image-credits.ts.
 * Dienstleistungen stehen in src/content/services.ts.
 * Ein Bild-Slot mit dem Wert `null` zeigt den neutralen Platzhalter (public/images/platzhalter.svg).
 */

export type ImageAsset = {
  src: string;
  alt: string;
  /** Bildausschnitt, CSS object-position (z. B. "60% 40%"). */
  position?: string;
};

/* ------------------------------------------------------------------ Hero */

export const hero = {
  title: "Wir sind Ihr persönlicher IT-Partner.",
  lead: "Wir entwickeln, optimieren und betreuen Ihre IT.",
  more: "Alle Leistungen",
  moreHref: "/#dienstleistungen",
  // Foto (Luzern, Pilatus und See in der Dämmerung), im Bild bereits blau eingefärbt und links
  // abgedunkelt (Quelle: src/content/image-credits.ts). Original-Hintergrund jederzeit austauschbar.
  background: {
    src: "/images/hero-foto.jpg",
    alt: "",
    position: "70% 50%",
  } as ImageAsset,
};

/* ---------------------------------------------------------- Kundenlogos */

export type CustomerLogo = {
  name: string;
  src: string;
  width: number;
  height: number;
};

export const customerLogos = {
  caption: "Kunden und Partner",
  // TODO(Asset): TESTLOGOS mit erfundenen Namen (public/images/logos-test/) – nur zur Ansicht des
  // Kundenbands. Vor dem Livegang durch echte, freigegebene Kundenlogos ersetzen.
  logos: [
    { name: "Rotmatt", src: "/images/logos-test/rotmatt.svg", width: 139, height: 40 },
    { name: "Kernhalde", src: "/images/logos-test/kernhalde.svg", width: 210, height: 40 },
    { name: "Nordbach", src: "/images/logos-test/nordbach.svg", width: 157, height: 40 },
    { name: "Seewerk", src: "/images/logos-test/seewerk.svg", width: 143, height: 40 },
    { name: "Tellfeld", src: "/images/logos-test/tellfeld.svg", width: 173, height: 40 },
    { name: "Lindmatt AG", src: "/images/logos-test/lindmatt.svg", width: 189, height: 40 },
  ] as CustomerLogo[],
};

/* ------------------------------------------------------------- Über uns */

/**
 * Fliesstext mit Hervorhebungen: Textstellen zwischen **doppelten Sternen** werden betont.
 * Der erste Absatz ist der Einstieg und wird grösser gesetzt.
 */
export const about = {
  title: "Gute Software beginnt mit Zuhören.",
  paragraphs: [
    "Wir sind ein kleines IT-Team aus Alpnachstad. Bevor wir Code schreiben, wollen wir verstehen, wie Ihr Unternehmen arbeitet.",
    "Sie haben **feste Ansprechpartner**, die Ihre Systeme kennen – und die Sie direkt anrufen können, wenn etwas nicht läuft.",
    "Wir bringen über 30 Jahre IT-Erfahrung mit, viel davon rund um Microsoft Dynamics AX. Und wenn das Projekt fertig ist, bleiben wir da.",
  ],
  link: { label: "Lernen Sie uns kennen", href: "/#kontakt" },
  image: {
    src: "/images/photos/team-besprechung.jpg",
    alt: "Drei Kollegen besprechen sich gemeinsam an einem Tisch mit Laptop",
    position: "50% 40%",
  } as ImageAsset,
};

/* ---------------------------------------------------------------- Kontakt */

export const contact = {
  title: "Sprechen wir miteinander",
  intro:
    "Erzählen Sie uns kurz, worum es geht – ein neues Projekt, eine Frage zu Dynamics AX oder ein Problem mit Ihrer IT. Wir melden uns persönlich bei Ihnen.",
};
