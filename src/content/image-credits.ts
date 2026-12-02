/**
 * Bildnachweis.
 *
 * Fotos von Wikimedia Commons stehen unter freien Lizenzen. Bei CC BY und CC BY-SA ist die
 * Namensnennung Pflicht – sie erscheint in der Fusszeile der Website.
 *
 * TODO(Asset): Die von PolySol gelieferten Fotos (hero-berg*.jpg, photos/netzwerk-kabel.jpg,
 * photos/code-editor.jpg, photos/besprechung-laptops.jpg, photos/serverschrank.jpg, photos/laptop-tippen.jpg,
 * projects/kassalink/, projects/rigbook/) brauchen keinen Eintrag, solange sie eigene oder
 * frei nutzbare Bilder ohne Namensnennungspflicht sind – sonst hier ergänzen.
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
    subject: "Team am Tisch (Über uns)",
    author: "WINTR / Wiki Education Foundation",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Sage_working_with_WINTR_developers,_2014-09-18.jpg",
  },
  {
    subject: "Arbeitsplatz im Büro (Referenz Krabbix)",
    author: "Bookmark Content",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Bookmark-inside-office.jpg",
  },
];
