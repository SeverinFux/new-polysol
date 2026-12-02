import type { ImageAsset } from "./landing";

/**
 * Referenzen & Projekte (Seite /referenzen).
 *
 * So funktioniert's
 * -----------------
 * - Reihenfolge auf der Seite = Reihenfolge im Array `projects`.
 * - `size: "gross"`: erscheint als Zeile (Titel + `kurztext`) in der Projektbühne und verlinkt auf /referenzen/<slug>.
 *   Braucht mindestens ein Bild in `bilder`: [0] erscheint bei Hover im grossen Bildplatz links, im
 *   quadratischen Platz rechts oben erscheint das `logo`. Ein Bild mit `mobil: true` erscheint auf dem
 *   Handy direkt bei der Zeile (ohne Markierung das erste). Weitere Bilder sind optional.
 * - `size: "klein"`: erscheint unter «Weitere Projekte» mit Logo, Titel und Text – nicht klickbar.
 * - `logo` ist Pflicht: Es erscheint bei «Weitere Projekte» und auf der Unterseite.
 * - `null` als Bild zeigt eine ruhige Fläche «Bild folgt».
 * - `detail` (optional) füllt die Unterseite mit Kapiteln. Ohne `detail` zeigt die Unterseite
 *   eine schlanke Fassung aus Titel, Beschreibung und erstem Bild.
 *
 * Keine unbestätigten Aussagen über Kunden, Technologien oder Ergebnisse eintragen.
 */

export type ProjectLogo = {
  src: string;
  /** Name des Kunden bzw. Produkts – wird als Alternativtext verwendet. */
  alt: string;
  width: number;
  height: number;
};

/** Bild eines Projekts; `mobil: true` markiert das Bild für die Handy-Ansicht. */
export type ProjectImage = ImageAsset & { mobil?: true };

/* ------------------------------------------------------- Projekt-Unterseiten */

/** Punkt einer Liste auf der Unterseite (Funktionen, Einsatzmöglichkeiten, Mehrwert). */
export type DetailItem = { title: string; text: string };

/**
 * Inhaltsblöcke einer Projekt-Unterseite – frei kombinierbar, Reihenfolge = Reihenfolge auf der
 * Seite. Weitere Projekte stellen sich ihre Seite aus denselben Bausteinen zusammen.
 *
 * - "text":      Kapitel mit Zwischentitel und Absätzen, optional mit grossem Bild daneben.
 * - "list":      Kapitel mit Aufzählung (z. B. Funktionen) auf getönter Fläche.
 * - "statement": zentrale Aussage auf einer Farbfläche, optional mit Bild daneben.
 * - "gallery":   Bilder bzw. Software-Visualisierungen in einem redaktionellen Raster.
 */
export type DetailBlock =
  | {
      kind: "text";
      /** Kleiner Kapitelname über dem Titel, z. B. «Ausgangslage». */
      eyebrow?: string;
      title: string;
      paragraphs: string[];
      image?: ImageAsset | null;
      imageSide?: "left" | "right";
      /** Bildbeschreibung unter dem Bild: was ist zu sehen? */
      caption?: string;
    }
  | { kind: "list"; eyebrow?: string; title: string; intro?: string; items: DetailItem[] }
  | { kind: "statement"; text: string; tone?: "light" | "dark"; image?: ImageAsset | null }
  | { kind: "gallery"; eyebrow?: string; title?: string; images: (ImageAsset | null)[] };

export type ProjectDetail = {
  /** Kurzbeschreibung im Seitenkopf (ein bis zwei Sätze). */
  lead: string;
  /** Beschreibung für Suchmaschinen. */
  metaDescription: string;
  /** Grosses Bild im Seitenkopf (`null` = Fläche «Bild folgt»). */
  heroImage: ImageAsset | null;
  /** Bildbeschreibung unter dem grossen Bild im Seitenkopf (optional). */
  heroCaption?: string;
  blocks: DetailBlock[];
};

export type Project = {
  size: "gross" | "klein";
  /** Eindeutig: Adresse der Unterseite (/referenzen/<slug>) und Anker (/referenzen#<slug>). */
  slug: string;
  titel: string;
  /**
   * Ein kurzer Satz für die Zeile in der Projektbühne. Höchstens ca. 100 Zeichen; unter ca. 75 bleibt
   * er auf dem Laptop einzeilig – so passt die ganze Bühne ohne Scrollen auf den Bildschirm.
   */
  kurztext: string;
  /** Kurze Unterzeile auf der Unterseite (optional). */
  untertitel?: string;
  /** Gross: 2–4 Sätze, erscheint in der Projektreihe auf /referenzen. Klein: 3–5 Sätze. */
  beschreibung: string;
  logo: ProjectLogo;
  /** Gross: mindestens ein Bild (siehe oben). Klein: wird nicht angezeigt. */
  bilder: (ProjectImage | null)[];
  /** Ausführliche Unterseite (optional, nur bei grossen Projekten). */
  detail?: ProjectDetail;
};

export const referencesPage = {
  title: "Referenzen & Projekte",
  /** Kurzbeschreibung für Suchmaschinen. */
  description:
    "Ausgewählte Projekte von PolySol – von individueller Software über automatisierte Geschäftsprozesse bis zur IT-Infrastruktur.",
  intro:
    "Von individueller Software bis zur IT-Infrastruktur – entdecken Sie, welche Herausforderungen wir gemeinsam mit unseren Kunden lösen.",
  /** Titel des Abschnitts mit den kleineren Projekten. */
  moreTitle: "Weitere Projekte",
};

/** Abschluss der Projektbühne: Einladung zum eigenen Projekt. */
export const projectInquiry = {
  /** Grosse Aussage im CTA-Block. */
  title: "Denken Sie ruhig gross.",
  /** Ein bis zwei Sätze darunter. */
  text: "Eine eigene Applikation, ein automatisierter Ablauf oder gleich die ganze IT – erzählen Sie uns, was Sie vorhaben. Wir hören zu und zeigen Ihnen, was möglich ist.",
  button: "Projekt besprechen",
  /** Der Kontaktbereich steht in der Fusszeile jeder Seite. */
  href: "#kontakt",
};

/**
 * Standardbilder der Bühne (beim Laden und wenn kein Projekt aktiv ist).
 * Reihenfolge: [0] gross links, [1] quadratisch rechts oben.
 */
export const standardBilder: ImageAsset[] = [
  { src: "/images/photos/serverschrank.jpg", alt: "Serverschrank mit Switches und vielen sauber gesteckten Netzwerkkabeln", position: "50% 30%" },
  { src: "/images/photos/laptop-tippen.jpg", alt: "Hände tippen auf der Tastatur eines Laptops", position: "22% 45%" },
];

export const projects: Project[] = [
  {
    size: "gross",
    slug: "krabbix",
    /*
     * TODO(Inhalt): Prototyp «Krabbix» – Texte vor dem Livegang mit PolySol abstimmen.
     * Die Bilder sind nachgebaute Oberflächen mit Beispieldaten (keine echten Kunden).
     */
    titel: "Krabbix (Prototyp)",
    kurztext: "Automatisiert wiederkehrende Arbeit mit Dateien – direkt im Browser.",
    untertitel: "Webapplikation für automatisierte Dokumentenprozesse.",
    beschreibung:
      "Krabbix ist ein Prototyp, der wiederkehrende dateibasierte Prozesse im Unternehmensnetzwerk automatisiert – bedient bequem im Browser. Die Anwendung liest Informationen aus Dateien, verarbeitet Daten, aktualisiert Inhalte und löst darauf basierend weitere Abläufe aus. So gehen aktualisierte Rechnungen automatisch an Kunden, und geänderte Adressdaten landen ohne Abtippen in den bestehenden Dateien.",
    // TODO(Asset): Testlogo – durch das echte Krabbix-Logo ersetzen.
    logo: { src: "/images/logos-test/krabbix.svg", alt: "Krabbix (Testlogo)", width: 150, height: 40 },
    bilder: [
      { src: "/images/projects/krabx/dashboard.jpg", alt: "Übersicht von Krabbix mit zuletzt verarbeiteten Dateien und aktiven Abläufen", position: "0% 0%", mobil: true },
      { src: "/images/projects/krabx/workflow.jpg", alt: "Ablauf-Editor von Krabbix: neue Datei erkannt, Rechnungsdaten auslesen, Rechnung per E-Mail senden", position: "20% 30%" },
      { src: "/images/projects/krabx/abgleich.jpg", alt: "Adressabgleich in Krabbix mit Vorher-nachher-Ansicht der geänderten Kundendaten", position: "25% 20%" },
    ],
    /* Unterseite /referenzen/krabbix – drei Kapitel: Idee, Alltag, Funktionen. */
    detail: {
      lead: "Ein Prototyp, der zeigt, wie sich wiederkehrende Arbeit mit Dateien im Unternehmensnetzwerk automatisieren lässt – vom Auslesen der Daten bis zum nächsten Arbeitsschritt.",
      metaDescription:
        "Krabbix (Prototyp) automatisiert wiederkehrende dateibasierte Prozesse im Unternehmen: Dateien auslesen, Daten verarbeiten, Inhalte aktualisieren und weitere Abläufe auslösen.",
      heroImage: { src: "/images/projects/krabx/dashboard.jpg", alt: "Übersicht von Krabbix mit Kennzahlen, verarbeiteten Dateien und Abläufen", position: "0% 0%" },
      heroCaption:
        "Die Übersicht von Krabbix: oben vier Kennzahlen zum aktuellen Tag, darunter die zuletzt verarbeiteten Dateien mit Ablauf, Ergebnis und Status. Rechts lassen sich die eingerichteten Abläufe mit einem Schalter ein- und ausschalten. Alle Daten im Bild sind Beispieldaten.",
      blocks: [
        {
          kind: "text",
          eyebrow: "Ausgangslage und Idee",
          title: "Vom Ordner bis zum Kunden – ohne Abtippen",
          paragraphs: [
            "Viele Abläufe in einem Unternehmen beginnen mit einer Datei. Eine Rechnung wird erstellt, abgelegt, geöffnet, kontrolliert und schliesslich per E-Mail verschickt – Tag für Tag, Datei für Datei. Schwierig ist das nicht, aber es wiederholt sich und bindet Zeit, die anderswo fehlt.",
            "Krabbix setzt genau hier an. Ein Ablauf wird einmal im Browser beschrieben: welcher Ordner beobachtet wird, welche Angaben aus einer Datei gelesen werden und was danach geschehen soll. Ab dann arbeitet Krabbix im Hintergrund – und meldet sich nur, wenn etwas nicht passt.",
          ],
          image: { src: "/images/projects/krabx/workflow.jpg", alt: "Ablauf-Editor mit den Schritten Auslöser, Daten auslesen, Bedingung und Aktion", position: "30% 40%" },
          imageSide: "right",
          caption:
            "Der Ablauf «Rechnungsversand» im Editor: Taucht im Rechnungsordner auf dem Fileserver eine neue PDF- oder XML-Datei auf, liest Krabbix Kundennummer, Betrag, E-Mail-Adresse und Fälligkeit aus und verschickt die Rechnung. Fehlt die E-Mail-Adresse, entsteht stattdessen eine Aufgabe für die Buchhaltung. Rechts: die Zuordnung der Felder und das Ergebnis eines Testlaufs.",
        },
        {
          kind: "text",
          eyebrow: "Im Alltag",
          title: "Adressen aktuell halten – und jede Änderung sehen",
          paragraphs: [
            "Zieht ein Kunde um oder ändert seine Rechnungsadresse, muss die neue Angabe nachgeführt werden. Krabbix vergleicht eingehende Adressmeldungen mit dem bestehenden Kundenstamm und schreibt die Änderungen direkt in die vorhandene Datei – ohne dass jemand eine Zeile abtippen muss.",
            "Damit dabei nichts unbemerkt geschieht, legt Krabbix jede Änderung offen. Was eindeutig ist, wird übernommen; was unklar ist, wartet, bis jemand es geprüft hat. Im Verlauf bleibt jeder Schritt mit Uhrzeit nachvollziehbar.",
          ],
          // Symbolbild (Wikimedia Commons, siehe image-credits.ts) – Ausschnitt rechts, ohne Firmenschriftzug.
          image: { src: "/images/photos/buero-arbeitsplatz.jpg", alt: "Mitarbeiterin an ihrem Arbeitsplatz im Büro, mit Bildschirm, Telefon und Unterlagen", position: "100% 50%" },
          imageSide: "left",
          caption:
            "Ein ganz normaler Arbeitsplatz im Büro: Bildschirm, Telefon, Notizzettel und ein Stapel Unterlagen auf dem Tisch. Genau hier landen Adressänderungen, Rechnungen und Dokumente – und genau hier soll Krabbix Routinearbeit abnehmen, damit mehr Zeit für das Wesentliche bleibt. (Symbolbild)",
        },
        {
          kind: "list",
          eyebrow: "Funktionen und Mehrwert",
          title: "Was Krabbix leistet",
          intro: "Vier Bausteine, die sich zu ganz unterschiedlichen Abläufen kombinieren lassen.",
          items: [
            { title: "Dateien auslesen", text: "Krabbix liest Angaben direkt aus Dateien – etwa Kundennummer, Betrag oder E-Mail-Adresse einer Rechnung." },
            { title: "Daten verarbeiten", text: "Die gelesenen Daten werden geprüft und weiterverarbeitet. Fehlt etwas, geht die Datei zur Prüfung." },
            { title: "Inhalte aktualisieren", text: "Ergebnisse landen direkt in bestehenden Dateien – die gewohnte Ablage bleibt, wie sie ist." },
            { title: "Abläufe auslösen", text: "Auf Basis der Daten startet der nächste Schritt, zum Beispiel der Versand einer Rechnung per E-Mail." },
          ],
        },
      ],
    },
  },
  {
    size: "gross",
    slug: "kassalink",
    /*
     * TODO(Inhalt): Beispielprojekt mit erfundenem Namen und Testlogo – vor dem Livegang durch ein
     * echtes, freigegebenes Projekt ersetzen oder die Angaben mit PolySol bestätigen.
     */
    titel: "Kassalink",
    kurztext: "Webshop und Ladenkasse mit gemeinsamem Lager.",
    untertitel: "Schnittstelle zwischen Webshop, Kassensystem und Warenwirtschaft.",
    beschreibung:
      "Ein Fachgeschäft verkauft im Laden und online – bisher mit zwei getrennten Lagerbeständen, die abends von Hand abgeglichen wurden. Kassalink verbindet Webshop, Kassensystem und Warenwirtschaft: Jeder Verkauf, ob an der Kasse oder im Warenkorb, bucht den Bestand sofort um. Online erscheint nur, was wirklich im Regal steht, und Bestellungen landen ohne Abtippen in der Buchhaltung.",
    // TODO(Asset): Testlogo – durch das echte Logo ersetzen.
    logo: { src: "/images/logos-test/kassalink.svg", alt: "Kassalink (Testlogo)", width: 156, height: 40 },
    bilder: [
      {
        src: "/images/projects/kassalink/checkout.jpg",
        alt: "Hände mit Kreditkarte vor einem Laptop, auf dem der Warenkorb eines Webshops geöffnet ist",
        position: "45% 55%",
        mobil: true,
      },
    ],
  },
  {
    size: "gross",
    slug: "rigbook",
    /*
     * TODO(Inhalt): Beispielprojekt mit erfundenem Namen und Testlogo – vor dem Livegang durch ein
     * echtes, freigegebenes Projekt ersetzen oder die Angaben mit PolySol bestätigen.
     */
    titel: "Rigbook",
    kurztext: "Mietgeräte und Packlisten – im Lager per Scan erfasst.",
    untertitel: "Lager- und Mietverwaltung für eine Eventtechnik-Firma.",
    beschreibung:
      "Für einen Anbieter von Licht- und Tontechnik haben wir die Verwaltung des Mietparks neu aufgebaut. Jedes Gerät und jedes Case trägt einen Code, der beim Verladen und bei der Rückgabe gescannt wird. Aus dem Auftrag entsteht automatisch die Packliste – und das Lager sieht jederzeit, was unterwegs ist, was zurückkommt und was in die Wartung muss.",
    // TODO(Asset): Testlogo – durch das echte Logo ersetzen.
    logo: { src: "/images/logos-test/rigbook.svg", alt: "Rigbook (Testlogo)", width: 136, height: 40 },
    bilder: [
      {
        src: "/images/projects/rigbook/eventtechnik.jpg",
        alt: "Rollbare Racks mit Stromverteilern und Lichttechnik hinter einer Bühne, dazwischen viele Kabel",
        position: "50% 70%",
        mobil: true,
      },
    ],
  },
  {
    size: "klein",
    slug: "projekt-a",
    // TODO(Inhalt): Platzhalterprojekt – Titel, Text und Logo ersetzen.
    titel: "Projekt A",
    kurztext: "Platzhalter für ein kleineres Projekt.",
    beschreibung:
      "Hier steht später eine kurze Beschreibung des Projekts. Sie erzählt die Ausgangslage und was PolySol beigetragen hat. Zum Schluss folgt, was die Lösung heute im Alltag leistet. Drei bis fünf Sätze reichen, um das Projekt verständlich einzuordnen – ganz ohne eigene Unterseite.",
    logo: { src: "/images/logos-test/seewerk.svg", alt: "Seewerk (Testlogo)", width: 143, height: 40 },
    bilder: [],
  },
  {
    size: "klein",
    slug: "projekt-b",
    // TODO(Inhalt): Platzhalterprojekt – Titel, Text und Logo ersetzen.
    titel: "Projekt B",
    kurztext: "Platzhalter für ein kleineres Projekt.",
    beschreibung:
      "Auch dieses Projekt ist ein Platzhalter. Die Beschreibung erzählt kurz, worum es ging und wie wir mit dem Kunden zusammengearbeitet haben. Danach folgt, was heute anders läuft als vorher. Ein natürlicher Absatz genügt – Aufzählungen, Tags oder Kennzahlen braucht es dafür nicht.",
    logo: { src: "/images/logos-test/nordbach.svg", alt: "Nordbach (Testlogo)", width: 157, height: 40 },
    bilder: [],
  },
  {
    size: "klein",
    slug: "projekt-c",
    // TODO(Inhalt): Platzhalterprojekt – Titel, Text und Logo ersetzen.
    titel: "Projekt C",
    kurztext: "Platzhalter für ein kleineres Projekt.",
    beschreibung:
      "Ein weiteres Platzhalterprojekt. Hier steht später in wenigen Sätzen, mit welcher Aufgabe der Kunde zu uns kam und wie wir sie gemeinsam gelöst haben. Am Ende steht, was die Lösung heute im Alltag erleichtert.",
    logo: { src: "/images/logos-test/kernhalde.svg", alt: "Kernhalde (Testlogo)", width: 210, height: 40 },
    bilder: [],
  },
  {
    size: "klein",
    slug: "projekt-d",
    // TODO(Inhalt): Platzhalterprojekt – Titel, Text und Logo ersetzen.
    titel: "Projekt D",
    kurztext: "Platzhalter für ein kleineres Projekt.",
    beschreibung:
      "Auch dieses Projekt ist ein Platzhalter. Ein kurzer Absatz genügt: Ausgangslage, unser Beitrag und was sich für den Kunden verändert hat – verständlich formuliert und ohne Fachjargon.",
    logo: { src: "/images/logos-test/lindmatt.svg", alt: "Lindmatt AG (Testlogo)", width: 189, height: 40 },
    bilder: [],
  },
];

export const largeProjects = () => projects.filter((project) => project.size === "gross");
export const smallProjects = () => projects.filter((project) => project.size === "klein");

/** Adresse der Unterseite eines grossen Projekts. */
export function projectHref(project: Pick<Project, "slug">) {
  return `/referenzen/${project.slug}`;
}

/** Bild für die Handy-Ansicht: das markierte, sonst das erste. */
export function mobileImage(project: Project) {
  return project.bilder.find((bild) => bild?.mobil) ?? project.bilder[0] ?? null;
}

/** Nur grosse Projekte haben eine Unterseite. */
export function getLargeProject(slug: string) {
  return largeProjects().find((project) => project.slug === slug);
}

/** Inhalt der Unterseite – ohne eigenes `detail` eine schlanke Fassung aus den Grunddaten. */
export function projectDetail(project: Project): ProjectDetail {
  return (
    project.detail ?? {
      lead: project.beschreibung,
      metaDescription: project.beschreibung,
      heroImage: project.bilder[0] ?? null,
      blocks: [],
    }
  );
}

/** Texte der Verkaufsfläche am Ende jeder Projekt-Unterseite. */
export const projectSalesCta = {
  title: "Auch interessant für Ihr Unternehmen?",
  text: "Wir entwickeln individuelle Lösungen, abgestimmt auf Ihre Anforderungen, Prozesse und bestehende IT-Infrastruktur.",
  button: "Individuelle Preisanfrage",
};
