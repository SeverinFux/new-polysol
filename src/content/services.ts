/**
 * Dienstleistungen – eine Quelle für Startseite, Navigation (Dropdown) und Unterseiten.
 * Fachliche Aussagen stützen sich auf polysol.ch.
 */
import type { ImageAsset } from "./landing";

export type ServiceTone = "light" | "dark";

export type ServiceOffering = {
  title: string;
  text: string;
};

export type ServiceDetail = {
  slug: "softwareentwicklung" | "systemoptimierung" | "it-infrastruktur";
  /** Voller Name, z. B. Überschrift der Unterseite. */
  title: string;
  /** Kurzer Name für Hero-Schaltflächen. */
  shortTitle: string;
  /** Eine Zeile für das Dropdown in der Navigation. */
  navDescription: string;
  tone: ServiceTone;
  image: ImageAsset;
  /** Kurztext unter der Kachel auf der Startseite. */
  teaser: string;
  /** Einleitung auf der Unterseite. */
  lead: string;
  intro: string;
  offerings: ServiceOffering[];
};

export const services: ServiceDetail[] = [
  {
    slug: "softwareentwicklung",
    title: "Softwareentwicklung & Integration",
    shortTitle: "Softwareentwicklung",
    navDescription: "Individuelle Software, Web-Applikationen, Schnittstellen",
    tone: "light",
    image: {
      src: "/images/photos/code-editor.jpg",
      alt: "Programmcode in einem Editor auf einem Bildschirm",
      position: "60% 45%",
    },
    teaser:
      "Individuelle Software und Web-Applikationen, über Schnittstellen mit Ihren bestehenden Systemen verbunden.",
    lead: "Software, die zu Ihren Abläufen passt – und sich mit dem verbindet, was Sie schon haben.",
    intro:
      "Standardsoftware deckt vieles ab, aber selten alles. Wir entwickeln Lösungen, die genau zu Ihren Abläufen passen, und verbinden sie mit den Systemen, die bei Ihnen bereits laufen – vom einfachen Web-Service bis zur kompletten Web-Applikation mit Anbindung an Microsoft Dynamics AX.",
    offerings: [
      {
        title: "Individuelle Softwarelösungen",
        text: "Wenn keine Standardlösung passt, entwickeln wir Software, die auf Ihre Abläufe zugeschnitten ist – nicht umgekehrt.",
      },
      {
        title: "Web-Applikationen",
        text: "Komplette Web-Applikationen, auf Wunsch mit Anbindung an Dynamics AX – vom Webshop bis zur mobilen Datenerfassung.",
      },
      {
        title: "Schnittstellen",
        text: "Wir verbinden Ihre Systeme, damit Daten zuverlässig fliessen. Sicherheit ist dabei inbegriffen, auf Wunsch zweistufig.",
      },
      {
        title: "Anpassung bestehender Anwendungen",
        text: "Wir erweitern und modernisieren Software, die Sie bereits einsetzen, statt alles neu zu bauen.",
      },
      {
        title: "Projektplanung und -begleitung",
        text: "Wir planen Ihr IT-Projekt gemeinsam mit Ihnen und begleiten es von der ersten Analyse bis zur Übergabe.",
      },
    ],
  },
  {
    slug: "systemoptimierung",
    title: "Systemoptimierung & Prozessmanagement",
    shortTitle: "Systemoptimierung",
    navDescription: "Dynamics AX, Prozessanalyse, Dokumentation",
    tone: "dark",
    image: {
      src: "/images/photos/besprechung-laptops.jpg",
      alt: "Besprechung an einem Tisch mit mehreren Laptops",
      position: "50% 40%",
    },
    teaser:
      "Dynamics AX von Axapta 3.0 bis 2012: Betreuung, Migration, Prozessanalyse und Dokumentation.",
    lead: "Mehr aus Ihrem ERP und Ihren Abläufen herausholen.",
    intro:
      "Ein ERP-System ist nur so gut wie die Prozesse dahinter. Wir kennen Microsoft Dynamics AX von Axapta 3.0 bis AX 2012, schauen uns Ihre Abläufe genau an und machen Ihr System schneller, verständlicher und besser dokumentiert.",
    offerings: [
      {
        title: "Microsoft Dynamics AX und Axapta",
        text: "Betreuung und Weiterentwicklung Ihres ERP – von der firmenübergreifenden Lösung bis zur einzelnen Anpassung.",
      },
      {
        title: "Migrationen und Datenübernahmen",
        text: "Wir haben viel Erfahrung mit Migrationen und Datenübernahmen und kennen die typischen Stolpersteine.",
      },
      {
        title: "Grosse Datenmengen",
        text: "Know-how im Umgang mit Datenbeständen ab 3 TB und in der Optimierung zeitkritischer Abläufe.",
      },
      {
        title: "Prozessanalyse und -design",
        text: "Wir durchleuchten bestehende Abläufe, aktualisieren Prozessbeschreibungen und zeigen, wie neue Prozesse umgesetzt werden können.",
      },
      {
        title: "Prozess- und Code-Dokumentation",
        text: "Projekt-, Prozess- und technische Dokumentationen sowie Benutzerhandbücher – für weniger Risiko und mehr Unabhängigkeit.",
      },
    ],
  },
  {
    slug: "it-infrastruktur",
    title: "IT-Infrastruktur & Betreuung",
    shortTitle: "IT-Infrastruktur",
    navDescription: "Hardware, Hosting, Wartung, Support",
    tone: "light",
    image: {
      src: "/images/photos/netzwerk-kabel.jpg",
      alt: "Blaue Netzwerkkabel an Switches in einem Serverschrank",
      position: "50% 35%",
    },
    teaser:
      "Hardware, Hosting und Telefonie aus einer Hand, dazu Wartung und Support – auch per Fernwartung.",
    lead: "Eine IT, die einfach läuft – und feste Ansprechpartner für alles.",
    intro:
      "Als IT-Generalunternehmer kümmern wir uns um alles, was Ihre IT am Laufen hält: von Hardware, Hosting und Telefonie bis zu Wartung und Support. Und wir koordinieren Ihre Lieferanten, damit Sie sich auf Ihr Kerngeschäft konzentrieren können.",
    offerings: [
      {
        title: "Hardware, Hosting und Telefonie",
        text: "Wir planen und liefern die passende Infrastruktur – abgestimmt auf die Grösse und die Abläufe Ihres Unternehmens.",
      },
      {
        title: "Wartung und Support",
        text: "Wir halten Ihre Systeme am Laufen und helfen schnell, wenn etwas klemmt – auf Wunsch per Fernwartung.",
      },
      {
        title: "Koordination Ihrer IT-Lieferanten",
        text: "Wir sprechen mit Softwarehäusern, Hardwarelieferanten, Netzwerkspezialisten und Providern – damit Sie es nicht müssen.",
      },
      {
        title: "Projektleitung",
        text: "Fehlt Ihnen intern die Zeit für ein IT-Projekt, übernehmen wir die Leitung – von der Analyse bis zum Supportvertrag.",
      },
      {
        title: "Langfristige Betreuung",
        text: "Wir betreuen bestehende IT-Systeme über Jahre und kennen sie entsprechend gut.",
      },
    ],
  },
];

export const serviceHref = (slug: ServiceDetail["slug"]) => `/dienstleistungen/${slug}` as const;

export function getService(slug: ServiceDetail["slug"]): ServiceDetail {
  const service = services.find((entry) => entry.slug === slug);
  if (!service) throw new Error(`Unbekannte Dienstleistung: ${slug}`);
  return service;
}

/** Vierte Kachel auf der Startseite – ohne eigene Unterseite. */
export const moreServicesTile = {
  id: "weitere-leistungen",
  title: "Und vieles Weiteres!",
  tone: "dark" as ServiceTone,
  /** Beim Hover wird die Fläche orange (Farbe «sun» wie der Kontakt-Button). */
  orangeHover: true,
  note: "Etwas anderes im Sinn? Fragen Sie uns einfach.",
  teaser: "Projektleitung, Beratung und die Koordination Ihrer IT-Lieferanten.",
  href: "/#kontakt",
  linkLabel: "Projekt besprechen",
};

export const servicesSection = {
  title: "Was wir für Sie tun",
  intro:
    "Als IT-Generalunternehmer behalten wir das Ganze im Blick und koordinieren auf Wunsch auch Ihre anderen Lieferanten.",
};

/** Vorgehen – auf allen Dienstleistungsseiten gleich. */
export const processSteps: ServiceOffering[] = [
  {
    title: "Zuhören",
    text: "Wir lernen Ihr Unternehmen, Ihre Abläufe und Ihre bestehenden Systeme kennen.",
  },
  {
    title: "Planen",
    text: "Gemeinsam legen wir fest, was wirklich gebraucht wird – mit klarem Umfang und ehrlicher Einschätzung.",
  },
  {
    title: "Umsetzen",
    text: "Wir setzen um, testen mit unserem eigenen Testteam und führen die Lösung zusammen mit Ihrem Team ein.",
  },
  {
    title: "Begleiten",
    text: "Nach dem Projekt bleiben wir da – für Support, Wartung und die Weiterentwicklung.",
  },
];
