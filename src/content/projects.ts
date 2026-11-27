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
  /** Optionaler Zwischentitel, z. B. «Wo CrabiX hilft». */
  title?: string;
  paragraphs: string[];
};

type ProjectBase = {
  /** Eindeutig, wird als Anker verwendet (/referenzen#crabix). */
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
  /** Das Kontaktformular steht in der Fusszeile jeder Seite – der Link bleibt auf dieser Seite. */
  link: { label: "Projekt anfragen", href: "#kontakt" },
  /** Beschriftung der leeren Logo-Fläche. */
  logoPlaceholder: "Ihr Logo",
  /** Eintrag in der Sprungnavigation im Seitenkopf. */
  navLabel: "Ihr Projekt",
};

export const projects: Project[] = [
  {
    id: "crabix",
    size: "large",
    layout: "imageLead",
    // TODO(Inhalt): «CrabiX» ist ein Platzhaltername – vor dem Livegang bestätigen.
    name: "CrabiX",
    subtitle: "Automatisierte Prozesse im Unternehmensnetzwerk.",
    description: [
      "CrabiX automatisiert wiederkehrende dateibasierte Prozesse innerhalb eines Unternehmens. Die Software liest Informationen aus Dateien, verarbeitet Daten, aktualisiert Inhalte und löst darauf basierend weitere Abläufe aus.",
      "So können beispielsweise aktualisierte Rechnungen automatisch an Kunden versendet oder geänderte Adressdaten in bestehenden Dateien übernommen werden.",
    ],
    sections: [
      {
        title: "Wo CrabiX hilft",
        paragraphs: [
          "Typische Aufgaben sind der automatisierte Versand von Rechnungen und Dokumenten und das Aktualisieren von Adressdaten. CrabiX liest Dateiinhalte aus, verarbeitet sie weiter und schreibt Ergebnisse direkt in bestehende Dateien – überall dort, wo sich Arbeitsschritte regelmässig wiederholen.",
        ],
      },
      {
        title: "Unser Beitrag",
        paragraphs: ["PolySol war an der Entwicklung von CrabiX beteiligt."],
      },
    ],
    statement: "Wiederkehrende Arbeit mit Dateien läuft im Hintergrund – automatisch.",
    statementTone: "dark",
    // TODO(Asset): durch Screenshots, Prozessdarstellungen oder Projektbilder ersetzen.
    images: [null, null, null],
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
