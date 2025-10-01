import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "London Airport Transfers - Professional Airport Transfer Service",
  description: "Professional airport transfer service to and from all London airports. Available 24/7 with meet & greet service. Book your transfer now!",
  keywords: "airport transfers, London airports, Heathrow, Gatwick, Stansted, Luton, London City, meet and greet, chauffeur service",
  authors: [{ name: "London Airport Transfers" }],
  viewport: "width=device-width, initial-scale=1",
  icons: {
    icon: [
      { url: "/images/header.png", sizes: "16x16", type: "image/png" },
      { url: "/images/header.png", sizes: "32x32", type: "image/png" }
    ],
    shortcut: "/images/header.png",
    apple: [{ url: "/images/header.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
