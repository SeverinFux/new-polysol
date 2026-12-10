import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Arrow } from "./Arrow";

/*
 * Einheitliche Aktionen
 * ---------------------
 * - ButtonLink:  gefüllte, eckige Fläche in PolySol-Blau – die eine Hauptaktion pro Bereich.
 *                tone="accent": volles Logo-Orange (wie der Text-Hover), beim Hover PolySol-Blau.
 * - TextLink:    sekundäre Aktion als unterstrichener Text (auch auf dunklem Grund).
 * Alle tragen denselben Pfeil (ui/Arrow.tsx), der sich beim Hover ein Stück nach rechts schiebt.
 * Links laufen über next/link, damit sie auch von Unterseiten aus funktionieren.
 */

type Size = "md" | "sm";
type Tone = "primary" | "accent";
type LinkProps = Omit<ComponentProps<typeof Link>, "children"> & { children: ReactNode };

const base =
  "inline-flex items-center justify-center gap-12 font-medium whitespace-nowrap text-white disabled:cursor-not-allowed disabled:opacity-60 motion-safe:transition-colors motion-safe:duration-300";

const tones: Record<Tone, string> = {
  primary: "bg-hero hover:bg-hero-deep",
  accent: "bg-sun hover:bg-hero",
};

const sizes: Record<Size, string> = {
  md: "type-link h-48 px-24 lg:h-[max(46px,calc(var(--spacing)*52))] lg:px-28",
  sm: "type-nav h-40 px-18 lg:h-[max(38px,calc(var(--spacing)*42))] lg:px-22",
};

const arrowMotion =
  "shrink-0 motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-4";

export function buttonClasses(size: Size = "md", tone: Tone = "primary") {
  return `${base} ${tones[tone]} ${sizes[size]}`;
}

export function ButtonLink({
  size = "md",
  tone = "primary",
  arrow = true,
  className = "",
  children,
  ...props
}: LinkProps & { size?: Size; tone?: Tone; arrow?: boolean }) {
  return (
    <Link className={`group ${buttonClasses(size, tone)} ${className}`} {...props}>
      {children}
      {arrow && <Arrow className={`w-30 ${arrowMotion}`} />}
    </Link>
  );
}

export function TextLink({
  className = "",
  onDark = false,
  children,
  ...props
}: LinkProps & { onDark?: boolean }) {
  return (
    <Link
      className={`type-link group inline-flex items-center gap-12 underline decoration-1 underline-offset-6 hover:decoration-2 ${
        onDark ? "text-white" : "text-ink"
      } ${className}`}
      {...props}
    >
      {children}
      <Arrow className={`w-30 ${arrowMotion} ${onDark ? "" : "text-hero"}`} />
    </Link>
  );
}
