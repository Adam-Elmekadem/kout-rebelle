import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed, Geist_Mono } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/StoreProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BagDrawer } from "@/components/BagDrawer";
import { SmoothScroll } from "@/components/SmoothScroll";

const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-barlow", display: "swap" });
const barlowCondensed = Barlow_Condensed({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--font-barlow-condensed", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kout-rebelle.netlify.app"),
  title: { default: "Rebelle — Move beyond the weather", template: "%s · Rebelle" },
  description:
    "What if an icon of energy and speed made cold-weather streetwear? Rebelle is an independent fashion concept from Kout Project: Shift / 01 and Whiteout capsules, lookbook and campaign.",
  openGraph: {
    title: "Rebelle — Move beyond the weather",
    description: "Cold technical streetwear concept from Kout Project. Not affiliated with any beverage or energy brand.",
    images: ["/images/hero.webp"],
  },
};

export const viewport: Viewport = { themeColor: "#0e1e2c" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${barlow.variable} ${barlowCondensed.variable} ${mono.variable}`}>
      <body>
        <StoreProvider>
          <SmoothScroll />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <BagDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
