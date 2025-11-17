import type { Metadata } from "next";
import { Nunito, Nunito_Sans } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "London Airport Transfers - Professional Airport Transfer Service",
  description: "Professional airport transfer service to and from all London airports. Available 24/7 with meet & greet service. Book your transfer now!",
  keywords: "airport transfers, London airports, Heathrow, Gatwick, Stansted, Luton, London City, meet and greet, chauffeur service",
  authors: [{ name: "London Airport Transfers" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/images/header.png", sizes: "32x32", type: "image/png" },
      { url: "/images/header.png", sizes: "16x16", type: "image/png" }
    ],
    shortcut: "/favicon.ico",
    apple: "/images/header.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport = "width=device-width, initial-scale=1";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} ${nunitoSans.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/images/header.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/images/header.png" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/images/header.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
      </head>
      <body className="antialiased font-sans" suppressHydrationWarning>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}