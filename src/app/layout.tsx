import type { Metadata } from "next";
import { Anton, DM_Sans, JetBrains_Mono, Permanent_Marker } from "next/font/google";
import localFont from "next/font/local";
import { BootScreen } from "@/components/layout/BootScreen";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { GoogleAnalytics } from "@/components/seo/GoogleAnalytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { createSiteMetadata } from "@/lib/seo";
import { stickerAssetSrc } from "@/lib/sticker-asset";
import "./globals.css";

const anandaBlack = localFont({
  src: "../fonts/AnandaBlackPersonalUseRegular-rg9Rx.ttf",
  variable: "--font-ananda",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const marker = Permanent_Marker({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marker",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = createSiteMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anandaBlack.variable} ${anton.variable} ${marker.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <JsonLd />
        {/* LCP candidate — static WebP, not /_next/image (avoids optimizer round-trip). */}
        <link
          rel="preload"
          as="image"
          type="image/webp"
          href="/mountain-peak-mobile.webp"
          imageSrcSet="/mountain-peak-mobile.webp 900w, /mountain-peak.webp 1600w"
          imageSizes="100vw"
        />
      </head>
      {/* Extensions such as Grammarly inject attributes on body before hydration. */}
      <body suppressHydrationWarning>
        <GoogleAnalytics />
        <BootScreen>
          <PageWrapper>{children}</PageWrapper>
        </BootScreen>
        <div className="grain-overlay" aria-hidden />
      </body>
    </html>
  );
}
