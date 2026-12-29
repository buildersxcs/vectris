import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter_Tight, Newsreader } from "next/font/google";
import { Entrances } from "@/components/Entrances";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--sans" });
const serif = Newsreader({ subsets: ["latin"], variable: "--serif", axes: ["opsz"] });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--mono" });

export const metadata: Metadata = {
  title: { default: "Vectris | Power, from the ground up", template: "%s | Vectris" },
  description: "Vectris turns the earth’s materials into dependable power for people across Africa, and plans for how those materials go back.",
};
export const viewport: Viewport = { themeColor: "#F4F2F1" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <Entrances />
      </body>
    </html>
  );
}
