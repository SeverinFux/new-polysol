/**
 * Bildnachweis.
 *
 * Alle Fotos stammen von Wikimedia Commons und stehen unter freien Lizenzen. Bei CC BY und
 * CC BY-SA ist die Namensnennung Pflicht – sie erscheint in der Fusszeile der Website.
 * Die Bilder wurden auf 1920 px Breite verkleinert und auf der Seite zugeschnitten.
 *
 * Teamporträts: polysol.ch (eigene Bilder der PolySol GmbH).
 */
export type ImageCredit = {
  subject: string;
  author: string;
  license: string;
  source: string;
};

export const imageCredits: ImageCredit[] = [
  {
    subject: "Luzern und Pilatus (Hero)",
    author: "Ermell",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Luzern_Pilatus_and_Lake_1170975.jpg",
  },
  {
    subject: "Team am Tisch (Über uns)",
    author: "WINTR / Wiki Education Foundation",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Sage_working_with_WINTR_developers,_2014-09-18.jpg",
  },
  {
    subject: "Code am Bildschirm",
    author: "Markus Spiske",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg",
  },
  {
    subject: "Besprechung",
    author: "Kalsau",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:DesignEthnographyStudioLifeAnalysis5.jpg",
  },
  {
    subject: "Netzwerk-Switch",
    author: "Helpameout",
    license: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Wikimedia_Servers-0001_42.jpg",
  },
  {
    subject: "Arbeitsplatz im Büro (Referenz KrabX)",
    author: "Bookmark Content",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Bookmark-inside-office.jpg",
  },
];
