import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: { default: "Avishkar Kale — Founder & Builder", template: "%s | Avishkar Kale" },
  description: "Avishkar Narendra Kale — Founder at EatEpic, MSSU Innovation Fellow, AgriTech entrepreneur building scalable solutions from Nagpur, India.",
  keywords: ["Avishkar Kale", "EatEpic", "AgriTech", "Founder", "MSSU Fellow", "Nagpur"],
  authors: [{ name: "Avishkar Narendra Kale" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
