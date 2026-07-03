import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { EVENT } from "@/lib/constants";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bytebraniacs.dev"),
  title: {
    default: `${EVENT.name} — The National Hackathon for Bold Builders`,
    template: `%s · ${EVENT.name}`,
  },
  description:
    "ByteBraniacs is a national 36-hour hackathon. Six tracks, real prizes, and a ByteCoins reward system. Register your team or join solo.",
  keywords: ["ByteBraniacs", "hackathon", "national hackathon", "ByteCoins", "2026", "AI", "blockchain"],
  openGraph: {
    title: "ByteBraniacs — Build bold. Ship fast. Win big.",
    description: "A national 36-hour hackathon. 6 tracks. Real prizes. ByteCoins. Nov 7–8, 2026.",
    type: "website",
    siteName: "ByteBraniacs",
  },
  twitter: { card: "summary_large_image", title: "ByteBraniacs", description: "National 36-hour hackathon · Nov 7–8, 2026" },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-paper-50 font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
