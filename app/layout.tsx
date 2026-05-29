import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

// Display — optical soft serif for the wordmark, titles, section headers.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

// Body — UI text, paragraphs, buttons, inputs.
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

// Mono — source labels, tags, timestamps, counts.
const spline = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-spline",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Curio — a cabinet of curiosities for the internet",
  description:
    "Paste any link or thought and it files itself into clean collections and captures the key bits.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${hanken.variable} ${spline.variable}`}
    >
      <body>
        <div id="app-root">
          <AppShell>{children}</AppShell>
        </div>
      </body>
    </html>
  );
}
