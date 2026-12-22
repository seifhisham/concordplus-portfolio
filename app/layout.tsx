import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const switzer = localFont({
  src: [
    { path: "./fonts/Switzer-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Switzer-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Switzer-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-switzer",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-mono",
});

const gelasio = localFont({
  src: "./fonts/gelasio-latin-400-italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-gelasio",
});

export const metadata: Metadata = {
  title: "Concord Plus | Architecture, Interior Design & Finishing",
  description:
    "Egyptian construction and design company specialised in interior & exterior design, high-end finishing, MEP works and infrastructure — from the first sketch to the final key.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${switzer.variable} ${plexMono.variable} ${gelasio.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
