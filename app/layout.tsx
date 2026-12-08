import type { Metadata } from "next";
import { DM_Sans, Inter, Source_Serif_4 } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "400"],
});

const bogueBlack = localFont({
  src: "./fonts/Bogue-Black.ttf",
  variable: "--font-bogue",
  weight: "900",
});

// Link previews need an absolute URL for the share image (app/opengraph-image.png).
// Vercel supplies one automatically; elsewhere set SITE_URL (Railway's own
// RAILWAY_PUBLIC_DOMAIN is used if present). Without either, Next falls back
// to localhost and the preview shows no image.
function siteUrl(): URL | undefined {
  const explicit = process.env.SITE_URL;
  if (explicit) return new URL(explicit);
  const railway = process.env.RAILWAY_PUBLIC_DOMAIN;
  if (railway) return new URL(`https://${railway}`);
  return undefined;
}

const title = "Study the moment";
const description = "Watch annotated capoeira jogos with expert insights";

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${dmSans.variable} ${sourceSerif.variable} ${bogueBlack.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
