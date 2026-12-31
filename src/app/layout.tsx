import type { Metadata } from "next";
import { Caveat, Quicksand } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Our Little Universe — 2027 ✨",
  description:
    "A tiny scrapbook for Pujan × Sushil. Happy New Year 2027.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Our Little Universe — 2027 ✨",
    description: "A tiny corner of the internet that belongs to us.",
    type: "website",
  },
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${caveat.variable} ${quicksand.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
