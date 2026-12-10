import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { SamePageHashLinks } from "@/components/SamePageHashLinks";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

/*
 * Eine einzige Schrift für Titel und Text: Inter (selbst gehostet über next/font,
 * der Browser lädt nichts von Google).
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "PolySol GmbH – Software, Prozesse und IT-Betreuung aus Alpnachstad",
    template: "%s – PolySol GmbH",
  },
  description:
    "PolySol ist ein kleines IT-Team aus Alpnachstad: individuelle Software, Microsoft Dynamics AX, Prozessoptimierung und langfristige IT-Betreuung – persönlich und direkt.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de-CH" data-scroll-behavior="smooth" className={`${inter.variable} antialiased`}>
      <body className="font-sans">
        <Header />
        {children}
        <SiteFooter />
        <SamePageHashLinks />
      </body>
    </html>
  );
}
