"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect } from "react";
import { heroLineDrawn, heroTravel } from "./HeroLine";

/** Verlauf wie in den Buchstaben des Logos: oben Goldgelb, unten tiefes Orange. */
const logoText = "linear-gradient(180deg, #FBAD01 0%, #F19002 50%, #E05701 100%)";
/** Heller Glanz, der einmal über das Wort zieht: weicher Rand, warmer, heller Kern. */
const sheenLayer =
  "linear-gradient(105deg, transparent 30%, rgba(255,246,225,0.35) 42%, rgba(255,255,255,0.95) 50%, rgba(255,246,225,0.35) 58%, transparent 70%)";

/** Zeiten in Sekunden. */
const timing = {
  /** Start der Füllung ab Laden der Seite: wenn der Titel einblendet (fade-up, 0.5 s in Hero.tsx). */
  fillStart: 0.5,
  /** So lange läuft die Füllung von links nach rechts. */
  fillDuration: 1.3,
  /** So lange zieht der Glanz übers Wort (startet, wenn die Linie fertig gezeichnet ist). */
  sheenDuration: 1.6,
};
/** Breite der weichen Kante der Füllung, in Prozent der Wortbreite. */
const softEdge = 35;

/*
 * Ein Wort im Hero-Titel, das orange wird:
 * - Sobald der Titel einblendet, fliesst der Logo-Verlauf mit weicher Kante von links nach rechts
 *   ins Wort (zieht an, wird schnell, läuft weich aus).
 * - Wenn die Hero-Linie fertig gezeichnet ist, zieht einmal ein heller Glanz darüber
 *   (heroTravel aus HeroLine.tsx). Auf dem Handy ist die Linie ausgeblendet, läuft aber
 *   unsichtbar mit, darum kommt der Glanz dort zur gleichen Zeit.
 * Für Screenreader ist es ein ganz normales Wort; die Farbschicht ist aria-hidden.
 */
export function HeroAccent({ children }: { children: string }) {
  // Lage der Füllkante: 0 = noch weiss, 100 + softEdge = ganz orange.
  const fill = useMotionValue(0);
  const mask = useTransform(
    fill,
    (f) => `linear-gradient(90deg, #000 ${f - softEdge}%, transparent ${f}%)`,
  );
  // Das weisse Wort darunter verschwindet am Schluss, sonst bliebe an den Kanten ein heller Saum.
  const whiteOpacity = useTransform(fill, [100, 100 + softEdge], [1, 0]);

  // Glanz: Position der hellen Schicht (200 % breit). Bei 140 % liegt sie ganz links vor dem Wort,
  // bei -40 % ganz rechts dahinter – so ist sie während fast der ganzen Bewegung sichtbar.
  const sheen = useMotionValue(140);
  const background = useTransform(sheen, (x) => `${x}% 0, 0 0`);

  useEffect(() => {
    fill.jump(0);
    sheen.jump(140);
    const fillAnimation = animate(fill, 100 + softEdge, {
      delay: timing.fillStart,
      duration: timing.fillDuration,
      ease: [0.65, 0, 0.25, 1],
    });

    let sheenAnimation: ReturnType<typeof animate> | undefined;
    const unsubscribe = heroTravel.on("change", (value) => {
      if (sheenAnimation || value < heroLineDrawn) return;
      sheenAnimation = animate(sheen, -40, { duration: timing.sheenDuration, ease: [0.3, 0.1, 0.3, 1] });
    });

    return () => {
      unsubscribe();
      fillAnimation.stop();
      sheenAnimation?.stop();
    };
  }, [fill, sheen]);

  return (
    <span className="relative inline-block">
      <motion.span className="inline-block" style={{ opacity: whiteOpacity }}>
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
