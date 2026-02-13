import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Double Trouble – A Riftbound Custom Format",
    template: "%s | Double Trouble – Riftbound",
  },
  description:
    "Double Trouble is a custom Riftbound format featuring 60-card decks, two champions on board, two legends, three battlefields, and 12 points to win. Discover the format that makes every legend shine.",
  keywords: [
    "Riftbound",
    "Double Trouble",
    "custom format",
    "card game",
    "TCG",
    "deckbuilding",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <div className="relative min-h-screen bg-background">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
