/**
 * Signal «Hero-Bild geladen»: Die orangen Hero-Animationen (Linie, «persönlicher») starten erst, wenn
 * das grosse Hintergrundfoto da ist – sonst laufen sie über einer leeren blauen Fläche ab.
 * Gemeldet von HeroImage; bleibt für die Dauer des Seitenbesuchs gesetzt.
 */
let ready = false;
const listeners = new Set<() => void>();

export function markHeroImageReady() {
  if (ready) return;
  ready = true;
  for (const listener of listeners) listener();
  listeners.clear();
}

/** Ruft `callback` auf, sobald das Hero-Bild geladen ist (sofort, falls schon geschehen). Gibt eine Abmeldung zurück. */
export function onHeroImageReady(callback: () => void): () => void {
  if (ready) {
    callback();
    return () => {};
  }
  listeners.add(callback);
  return () => listeners.delete(callback);
}
