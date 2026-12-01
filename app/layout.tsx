import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { getSite } from "@/lib/content";
import "./globals.css";

// Main typeface (DESIGN.md §1.1). Variable weight 400–700, roman + italic.
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-sans",
});

// Accent face — the single italic phrase in headlines only (DESIGN.md §1.1, changelog 2026-11-26).
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
  variable: "--font-instrument-serif",
});

const site = getSite();
const positioning = site.roles.join(" · ");

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${positioning}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  // metadataBase, Open Graph images and canonical URLs are added in Phase 8 once the domain is confirmed.
};

export const viewport: Viewport = {
  themeColor: "#fafafa",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${instrumentSans.variable} ${instrumentSerif.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <SkipLink />
        {/* Reading progress hairline (DESIGN.md §14.2 #13) — decorative, CSS scroll timeline. */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-100 h-0.5 scroll-progress bg-accent"
        />
        <Header />
        <main id="content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
