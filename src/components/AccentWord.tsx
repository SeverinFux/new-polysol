"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { onHeroImageReady } from "./heroReady";
import { heroLineDrawn, heroTravel } from "./HeroLine";

/** Verlauf wie in den Buchstaben des Logos: oben Goldgelb, unten tiefes Orange. */
const logoText = "linear-gradient(180deg, #FBAD01 0%, #F19002 50%, #E05701 100%)";
/** Heller Glanz, der einmal über das Wort zieht: weicher Rand, warmer, heller Kern. */
const sheenLayer =
  "linear-gradient(105deg, transparent 30%, rgba(255,246,225,0.35) 42%, rgba(255,255,255,0.95) 50%, rgba(255,246,225,0.35) 58%, transparent 70%)";

/** Zeiten in Sekunden. */
const timing = {
  /** Hero: Start der Füllung ab Laden der Seite, wenn der Titel einblendet (fade-up, 0.5 s in Hero.tsx). */
  heroFillStart: 0.5,
  /** Beim Scrollen: Start der Füllung, nachdem das Wort sichtbar geworden ist. */
  scrollFillStart: 0.3,
  /** So lange läuft die Füllung von links nach rechts. */
  fillDuration: 1.3,
  /** Beim Scrollen: Pause zwischen Ende der Füllung und Glanz. */
  scrollSheenPause: 0.2,
  /** So lange zieht der Glanz übers Wort. */
  sheenDuration: 1.6,
};
/** Breite der weichen Kante der Füllung, in Prozent der Wortbreite. */
const softEdge = 35;

/**
 * Wann der Effekt startet:
 * - "hero":   Füllung beim Laden; Glanz, sobald die Hero-Linie fertig gezeichnet ist (heroTravel).
 * - "scroll": Füllung, sobald das Wort beim Scrollen ins Bild kommt; Glanz direkt danach.
 */
type Trigger = "hero" | "scroll";

/*
 * Ein Wort, das orange wird:
 * - Der Logo-Verlauf fliesst mit weicher Kante von links nach rechts ins Wort.
 * - Danach zieht einmal ein heller Glanz darüber.
 * Mit «Bewegung reduzieren» ist das Wort sofort orange, ohne Glanz.
 * Für Screenreader ist es ein ganz normales Wort; die Farbschicht ist aria-hidden.
 */
export function AccentWord({ children, trigger = "scroll" }: { children: string; trigger?: Trigger }) {
  const ref = useRef<HTMLSpanElement>(null);
  // Lage der Füllkante: 0 = noch in der Textfarbe, 100 + softEdge = ganz orange.
  const fill = useMotionValue(0);
  const mask = useTransform(
    fill,
    (f) => `linear-gradient(90deg, #000 ${f - softEdge}%, transparent ${f}%)`,
  );
  // Das Wort darunter verschwindet am Schluss, sonst bliebe an den Kanten ein Saum in der Textfarbe.
  const baseOpacity = useTransform(fill, [100, 100 + softEdge], [1, 0]);

  // Glanz: Position der hellen Schicht (200 % breit). Bei 140 % liegt sie ganz links vor dem Wort,
  // bei -40 % ganz rechts dahinter – so ist sie während fast der ganzen Bewegung sichtbar.
  const sheen = useMotionValue(140);
  const background = useTransform(sheen, (x) => `${x}% 0, 0 0`);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fill.jump(100 + softEdge);
      return;
    }
    fill.jump(0);
    sheen.jump(140);

    const running: ReturnType<typeof animate>[] = [];
    const playFill = (delay: number) =>
      running.push(
        animate(fill, 100 + softEdge, { delay, duration: timing.fillDuration, ease: [0.65, 0, 0.25, 1] }),
      );
    const playSheen = (delay = 0) =>
      running.push(
        animate(sheen, -40, { delay, duration: timing.sheenDuration, ease: [0.3, 0.1, 0.3, 1] }),
      );

    let cleanup = () => {};
    if (trigger === "hero") {
      // Erst wenn das Hintergrundfoto geladen ist (gleichzeitig mit der Hero-Linie).
      let sheenStarted = false;
      const stopTravel = heroTravel.on("change", (value) => {
        if (sheenStarted || value < heroLineDrawn) return;
        sheenStarted = true;
        playSheen();
      });
      const unsubscribe = onHeroImageReady(() => playFill(timing.heroFillStart));
      cleanup = () => {
        stopTravel();
        unsubscribe();
      };
    } else if (ref.current) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          playFill(timing.scrollFillStart);
          playSheen(timing.scrollFillStart + timing.fillDuration + timing.scrollSheenPause);
        },
        { rootMargin: "0px 0px -15% 0px" },
      );
      observer.observe(ref.current);
      cleanup = () => observer.disconnect();
    }

    return () => {
      cleanup();
      running.forEach((animation) => animation.stop());
    };
  }, [fill, sheen, trigger]);

  return (
    <span ref={ref} className="relative inline-block">
      <motion.span className="inline-block" style={{ opacity: baseOpacity }}>
        {children}
      </motion.span>
      <motion.span
        aria-hidden
        // Oben und unten 0.25em Luft, damit Umlaute und Unterlängen nicht von der Maske abgeschnitten werden.
        className="absolute inset-x-0 -inset-y-[0.25em] py-[0.25em] bg-clip-text text-transparent"
        style={{
          maskImage: mask,
          WebkitMaskImage: mask,
          backgroundImage: `${sheenLayer}, ${logoText}`,
          backgroundSize: "200% 100%, 100% 100%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: background,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Text, in dem das Wort «accent» mit AccentWord orange wird. Kommt «accent» nicht vor, bleibt der Text normal. */
export function AccentedText({ text, accent, trigger }: { text: string; accent?: string; trigger?: Trigger }) {
  const [before, after] = accent ? text.split(accent) : [text];
  if (!accent || after === undefined) return text;
  return (
    <>
      {before}
      <AccentWord trigger={trigger}>{accent}</AccentWord>
      {after}
    </>
  );
}
