import type { ImageAsset } from "./landing";

/**
 * Referenzen & Projekte (Seite /referenzen).
 *
 * So funktioniert's
 * -----------------
 * - Reihenfolge auf der Seite = Reihenfolge im Array `projects`.
 * - `size` bestimmt die Gewichtung: "large" belegt zwei bis drei Rasterzeilen, "small" eine
 *   flache Zeile über die volle Breite.
 * - `layout` wählt die Anordnung innerhalb der Grösse (siehe Typen unten). Abwechseln wirkt am besten.
 * - `images`: Reihenfolge = Bildreihenfolge im Raster. `null` zeigt eine ruhige Fläche
 *   «Bild folgt» – so lässt sich ein Platz reservieren, bis das echte Bild da ist.
 *   Fehlende Bilder sind kein Problem: Das Raster schliesst die Lücken selbst.
 *   Bilder, die im gewählten Layout keinen festen Platz haben, erscheinen in einer Zeile darunter.
 * - Texte als Absätze (Array von Strings), keine Hervorhebungen.
 * - `detail` (optional) gibt einem Projekt eine eigene Unterseite unter /referenzen/<id>.
 *   In der Übersicht erscheint dann der Link «Projekt entdecken ↗», und die ergänzenden
 *   `sections` werden dort weggelassen (sie gehören auf die Unterseite) – das hält die Übersicht
 *   kompakt. Ohne `detail` steht das Projekt vollständig auf der Übersicht.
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

export type ProjectSection = {
  /** Optionaler Zwischentitel, z. B. «Wo KrabX hilft». */
  title?: string;
  paragraphs: string[];
};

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

type ProjectBase = {
  /** Eindeutig, wird als Anker verwendet (/referenzen#krabx). */
  id: string;
  name: string;
  subtitle: string;
  /** Hauptbeschreibung, ein oder mehrere Absätze. */
  description: string[];
  /** Ergänzende Textabschnitte (Funktionsweise, Anwendungsfälle, Beitrag von PolySol). */
  sections?: ProjectSection[];
  logo?: ProjectLogo;
  images: (ImageAsset | null)[];
  /** Hinterlegt das ganze Projekt mit einer leicht getönten Fläche über die volle Breite. */
  background?: "none" | "tint";
  /** Eigene Unterseite /referenzen/<id> (optional). */
  detail?: ProjectDetail;
};

export type LargeProject = ProjectBase & {
  size: "large";
  /**
   * - "imageLead": grosses Hauptbild links über zwei Zeilen, rechts Titel und Text, darunter ein
   *   Bild. Darunter: Bild · Textabschnitte · Aussage (Textfläche zwischen Bild und Farbfläche).
   * - "textLead": links Titel und Text, rechts ein breites neben einem schmalen Bild.
   *   Darunter: breites Bild links, Textabschnitte und Aussage rechts.
   * Platz für vier Bilder; weitere erscheinen in einer zusätzlichen Zeile.
   */
  layout: "imageLead" | "textLead";
  /** Kurze, zentrale Aussage auf einer dezenten Farbfläche (optional). */
  statement?: string;
  statementTone?: "light" | "dark";
};

export type SmallProject = ProjectBase & {
  size: "small";
  /**
   * - "logoLeft":  Logo · Text · Bild (bzw. kurzer Zusatztext)
   * - "logoRight": Text · Bild (bzw. kurzer Zusatztext) · Logo
   * Ein Bild wird nur verwendet, wenn kein `aside` gesetzt ist.
   */
  layout: "logoLeft" | "logoRight";
  /** Kurzer Zusatztext anstelle des ergänzenden Bildes (optional). */
  aside?: string;
};

export type Project = LargeProject | SmallProject;

export const referencesPage = {
  title: "Referenzen & Projekte",
  /** Kurzbeschreibung für Suchmaschinen. */
  description:
    "Ausgewählte Projekte von PolySol – von individueller Software über automatisierte Geschäftsprozesse bis zur IT-Infrastruktur.",
  intro:
    "Von individueller Software bis zur IT-Infrastruktur – entdecken Sie, welche Herausforderungen wir gemeinsam mit unseren Kunden lösen.",
  /** Kleiner Titel der Sprungnavigation im Seitenkopf. */
  jumpNavLabel: "Projekte entdecken",
};

/** Letzte Zeile der Seite: freier Platz für das nächste Projekt. */
export const projectInquiry = {
  id: "ihr-projekt",
  title: "Vielleicht steht hier bald Ihr Projekt.",
  text: "Sie benötigen eine individuelle IT-Lösung oder möchten bestehende Abläufe verbessern? Gemeinsam finden wir heraus, wie wir Sie unterstützen können.",
  /** Der Kontaktbereich steht in der Fusszeile jeder Seite – der Link bleibt auf dieser Seite. */
  link: { label: "Projekt anfragen", href: "#kontakt" },
  /** Beschriftung der leeren Logo-Fläche. */
  logoPlaceholder: "Ihr Logo",
  /** Eintrag in der Sprungnavigation im Seitenkopf. */
  navLabel: "Ihr Projekt",
};

export const projects: Project[] = [
  {
    id: "krabx",
    size: "large",
    layout: "imageLead",
    /*
     * TODO(Inhalt): Prototyp «KrabX» – Texte vor dem Livegang mit PolySol abstimmen.
     * Die Bilder sind nachgebaute Oberflächen mit Beispieldaten (keine echten Kunden).
     */
    name: "KrabX (Prototyp)",
    subtitle: "Webapplikation für automatisierte Dokumentenprozesse.",
    description: [
      "KrabX ist ein Prototyp, der wiederkehrende dateibasierte Prozesse im Unternehmensnetzwerk automatisiert – bedient bequem im Browser. Die Anwendung liest Informationen aus Dateien, verarbeitet Daten, aktualisiert Inhalte und löst darauf basierend weitere Abläufe aus.",
      "So gehen aktualisierte Rechnungen automatisch an Kunden, und geänderte Adressdaten landen ohne Abtippen in den bestehenden Dateien.",
    ],
    statement: "Wiederkehrende Arbeit mit Dateien läuft im Hintergrund – automatisch.",
    statementTone: "dark",
    images: [
      { src: "/images/projects/krabx/dashboard.jpg", alt: "Übersicht von KrabX mit zuletzt verarbeiteten Dateien und aktiven Abläufen", position: "0% 0%" },
      { src: "/images/projects/krabx/workflow.jpg", alt: "Ablauf-Editor von KrabX: neue Datei erkannt, Rechnungsdaten auslesen, Rechnung per E-Mail senden", position: "20% 30%" },
      { src: "/images/projects/krabx/abgleich.jpg", alt: "Adressabgleich in KrabX mit Vorher-nachher-Ansicht der geänderten Kundendaten", position: "25% 20%" },
    ],
    /* Unterseite /referenzen/krabx – drei Kapitel: Idee, Alltag, Funktionen. */
    detail: {
      lead: "Ein Prototyp, der zeigt, wie sich wiederkehrende Arbeit mit Dateien im Unternehmensnetzwerk automatisieren lässt – vom Auslesen der Daten bis zum nächsten Arbeitsschritt.",
      metaDescription:
        "KrabX (Prototyp) automatisiert wiederkehrende dateibasierte Prozesse im Unternehmen: Dateien auslesen, Daten verarbeiten, Inhalte aktualisieren und weitere Abläufe auslösen.",
      heroImage: { src: "/images/projects/krabx/dashboard.jpg", alt: "Übersicht von KrabX mit Kennzahlen, verarbeiteten Dateien und Abläufen", position: "0% 0%" },
      heroCaption:
        "Die Übersicht von KrabX: oben vier Kennzahlen zum aktuellen Tag, darunter die zuletzt verarbeiteten Dateien mit Ablauf, Ergebnis und Status. Rechts lassen sich die eingerichteten Abläufe mit einem Schalter ein- und ausschalten. Alle Daten im Bild sind Beispieldaten.",
      blocks: [
        {
          kind: "text",
          eyebrow: "Ausgangslage und Idee",
          title: "Vom Ordner bis zum Kunden – ohne Abtippen",
          paragraphs: [
            "Viele Abläufe in einem Unternehmen beginnen mit einer Datei. Eine Rechnung wird erstellt, abgelegt, geöffnet, kontrolliert und schliesslich per E-Mail verschickt – Tag für Tag, Datei für Datei. Schwierig ist das nicht, aber es wiederholt sich und bindet Zeit, die anderswo fehlt.",
            "KrabX setzt genau hier an. Ein Ablauf wird einmal im Browser beschrieben: welcher Ordner beobachtet wird, welche Angaben aus einer Datei gelesen werden und was danach geschehen soll. Ab dann arbeitet KrabX im Hintergrund – und meldet sich nur, wenn etwas nicht passt.",
          ],
          image: { src: "/images/projects/krabx/workflow.jpg", alt: "Ablauf-Editor mit den Schritten Auslöser, Daten auslesen, Bedingung und Aktion", position: "30% 40%" },
          imageSide: "right",
          caption:
            "Der Ablauf «Rechnungsversand» im Editor: Taucht im Rechnungsordner auf dem Fileserver eine neue PDF- oder XML-Datei auf, liest KrabX Kundennummer, Betrag, E-Mail-Adresse und Fälligkeit aus und verschickt die Rechnung. Fehlt die E-Mail-Adresse, entsteht stattdessen eine Aufgabe für die Buchhaltung. Rechts: die Zuordnung der Felder und das Ergebnis eines Testlaufs.",
        },
        {
          kind: "text",
          eyebrow: "Im Alltag",
          title: "Adressen aktuell halten – und jede Änderung sehen",
          paragraphs: [
            "Zieht ein Kunde um oder ändert seine Rechnungsadresse, muss die neue Angabe nachgeführt werden. KrabX vergleicht eingehende Adressmeldungen mit dem bestehenden Kundenstamm und schreibt die Änderungen direkt in die vorhandene Datei – ohne dass jemand eine Zeile abtippen muss.",
            "Damit dabei nichts unbemerkt geschieht, legt KrabX jede Änderung offen. Was eindeutig ist, wird übernommen; was unklar ist, wartet, bis jemand es geprüft hat. Im Verlauf bleibt jeder Schritt mit Uhrzeit nachvollziehbar.",
          ],
          // Symbolbild (Wikimedia Commons, siehe image-credits.ts) – Ausschnitt rechts, ohne Firmenschriftzug.
          image: { src: "/images/photos/buero-arbeitsplatz.jpg", alt: "Mitarbeiterin an ihrem Arbeitsplatz im Büro, mit Bildschirm, Telefon und Unterlagen", position: "100% 50%" },
          imageSide: "left",
          caption:
            "Ein ganz normaler Arbeitsplatz im Büro: Bildschirm, Telefon, Notizzettel und ein Stapel Unterlagen auf dem Tisch. Genau hier landen Adressänderungen, Rechnungen und Dokumente – und genau hier soll KrabX Routinearbeit abnehmen, damit mehr Zeit für das Wesentliche bleibt. (Symbolbild)",
        },
        {
          kind: "list",
          eyebrow: "Funktionen und Mehrwert",
          title: "Was KrabX leistet",
          intro: "Vier Bausteine, die sich zu ganz unterschiedlichen Abläufen kombinieren lassen.",
          items: [
            { title: "Dateien auslesen", text: "KrabX liest Angaben direkt aus Dateien – etwa Kundennummer, Betrag oder E-Mail-Adresse einer Rechnung." },
            { title: "Daten verarbeiten", text: "Die gelesenen Daten werden geprüft und weiterverarbeitet. Fehlt etwas, geht die Datei zur Prüfung." },
            { title: "Inhalte aktualisieren", text: "Ergebnisse landen direkt in bestehenden Dateien – die gewohnte Ablage bleibt, wie sie ist." },
            { title: "Abläufe auslösen", text: "Auf Basis der Daten startet der nächste Schritt, zum Beispiel der Versand einer Rechnung per E-Mail." },
          ],
        },
      ],
    },
  },
  {
    id: "projekt-a",
    size: "small",
    layout: "logoLeft",
    // TODO(Inhalt): Platzhalterprojekt – Name, Text, Logo und Bild ersetzen.
    name: "Projekt A",
    subtitle: "Platzhalter für ein kleineres Projekt",
    description: [
      "Hier steht später eine kurze Beschreibung des Projekts: die Ausgangslage, was PolySol beigetragen hat und was die Lösung heute im Alltag leistet. Rund 40 bis 80 Wörter reichen, um das Projekt verständlich einzuordnen – ganz ohne eigene Unterseite. Logo und Bild werden ebenfalls ersetzt.",
    ],
    logo: { src: "/images/logos-test/seewerk.svg", alt: "Seewerk (Testlogo)", width: 143, height: 40 },
    images: [null],
  },
  {
    id: "projekt-b",
    size: "small",
    layout: "logoRight",
    // TODO(Inhalt): Platzhalterprojekt – Name, Text, Logo und Bild ersetzen.
    name: "Projekt B",
    subtitle: "Platzhalter für ein kleineres Projekt",
    description: [
      "Auch dieses Projekt ist ein Platzhalter. Die Beschreibung erzählt kurz, worum es ging, wie wir mit dem Kunden zusammengearbeitet haben und was heute anders läuft als vorher. Ein natürlicher Absatz genügt – Aufzählungen, Tags oder Kennzahlen braucht es dafür nicht.",
    ],
    logo: { src: "/images/logos-test/nordbach.svg", alt: "Nordbach (Testlogo)", width: 157, height: 40 },
    images: [null],
  },
];

/** Adresse der Unterseite eines Projekts – nur für Projekte mit `detail`. */
export function projectHref(project: Pick<Project, "id">) {
  return `/referenzen/${project.id}`;
}

export function projectsWithDetail() {
  return projects.filter((project): project is Project & { detail: ProjectDetail } => Boolean(project.detail));
}

export function getProject(id: string) {
  return projects.find((project) => project.id === id);
}

/** Texte der Verkaufsfläche am Ende jeder Projekt-Unterseite. */
export const projectSalesCta = {
  title: "Auch interessant für Ihr Unternehmen?",
  text: "Wir entwickeln individuelle Lösungen, abgestimmt auf Ihre Anforderungen, Prozesse und bestehende IT-Infrastruktur.",
  button: "Individuelle Preisanfrage",
};

export const projectDetailLinkLabel = "Projekt entdecken";
