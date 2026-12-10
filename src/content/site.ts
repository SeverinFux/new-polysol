/**
 * Firmendaten und Navigation.
 *
 * Kontaktangaben und Ansprechpartner übernommen von polysol.ch (Stand November 2026) –
 * vor dem Livegang prüfen. Hinweis: Die Website läuft auf polysol.ch, die E-Mail-Adresse
 * dort lautet auf polysol.com.
 */
export const company = {
  name: "PolySol GmbH",
  /** Kurzer Satz neben dem Logo in der Fusszeile (angelehnt an den Hero der Startseite). */
  claim: "Ihr persönlicher IT-Partner aus Alpnachstad.",
  email: "info@polysol.com",
  phone: "+41 44 586 57 75",
  phoneHref: "tel:+41445865775",
  address: {
    street: "Dellacher 23",
    postalCode: "6053",
    city: "Alpnachstad",
    canton: "OW",
  },
} as const;

/**
 * Verantwortlich für die Website (Impressum).
 * E-Mail noch offen: solange leer, steht auf /impressum sichtbar «E-Mail: noch ausstehend».
 * Adresse optional: erscheint nur, wenn eingetragen.
 */
export const webResponsible = {
  name: "Noe Studiger",
  address: "",
  email: "",
};

/** Firma, die die Website umgesetzt hat (Impressum). */
export const webAgency = {
  name: "Coact",
  website: "coactcf.ch",
  /** Zuständig bei Coact für diese Website. */
  person: "Severin Fux",
  href: "https://coactcf.ch",
};

export type ContactPerson = {
  name: string;
  role: string;
  /** Kurzbeschreibung, gestützt auf polysol.ch (Seite «Ihre Ansprechpartner»). */
  description: string;
  /** Porträt von polysol.ch, Rahmen entfernt. */
  photo: string;
};

export const contactPersons: ContactPerson[] = [
  {
    name: "Stefan Kale",
    role: "Software Engineering & Beratung",
    description:
      "Dipl. Elektroingenieur HTL mit Nachdiplomstudien in Wirtschaftsingenieurwesen und Software Engineering. Über 30 Jahre IT-Erfahrung.",
    photo: "/images/team/stefan-kale.jpg",
  },
  {
    name: "Daniel Künzler",
    role: "Projekte & Beratung",
    description:
      "Kennt IT-Management aus der Praxis und leitet Ihre Projekte – mit über 20 Jahren IT-Erfahrung.",
    photo: "/images/team/daniel-kuenzler.jpg",
  },
];

export type NavItem = {
  label: string;
  /** Immer mit führendem «/», damit die Links auch von Unterseiten aus funktionieren. */
  href: `/${string}`;
  /** Unterpunkte erscheinen als Dropdown (Desktop) bzw. eingerückt (Mobile). */
  children?: { label: string; description: string; href: `/${string}`; image: string }[];
};

/**
 * «Dienstleistungen» springt auf der Startseite zu den Kacheln; die Unterseiten erreicht man über
 * das Dropdown. Die Unterpunkte werden in Header.tsx aus src/content/services.ts ergänzt.
 */
export const navItems: NavItem[] = [
  { label: "Über uns", href: "/#ueber-uns" },
  { label: "Dienstleistungen", href: "/#dienstleistungen" },
  { label: "Referenzen & Projekte", href: "/referenzen" },
];

/** «Kontakt» führt immer zum Kontaktbereich (Telefon/E-Mail) auf der Startseite. */
export const contactNavItem: NavItem = { label: "Kontakt", href: "/#kontakt" };
