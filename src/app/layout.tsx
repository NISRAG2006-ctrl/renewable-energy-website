import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | VestaEnergy",
    default: "VestaEnergy | Utility-Scale Renewable Energy & Smart Grid Orchestration",
  },
  description:
    "VestaEnergy leads the global transition to clean, self-healing, and decentralized power grids through advanced aerodynamics, telemetry, solar arrays, and utility-scale energy storage.",
  keywords: [
    "renewable energy",
    "wind turbines",
    "solar panels",
    "battery energy storage system",
    "bess",
    "smart grid orchestration",
    "telemetry control software",
    "sustainability solutions",
  ],
  authors: [{ name: "VestaEnergy engineering team" }],
  creator: "VestaEnergy",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vestaenergy.com",
    title: "VestaEnergy | Renewable Power Infrastructure",
    description: "Grid-scale wind, solar, storage, and telemetry software to orchestrate net-zero energy networks.",
    siteName: "VestaEnergy",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-black text-white selection:bg-brand-green selection:text-black">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
