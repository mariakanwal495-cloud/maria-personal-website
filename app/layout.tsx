import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { getSite } from "@/lib/content";
import "./globals.css";

// Only typeface on the site (DESIGN.md §1.1). Variable weight 400–700, roman + italic.
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-sans",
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
  themeColor: "#f6f3ee",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={instrumentSans.variable}>
      <body className="flex min-h-dvh flex-col">
        <SkipLink />
        <Header />
        <main id="content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
