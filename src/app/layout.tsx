import type { Metadata } from "next";

import { NextIntlClientProvider } from "next-intl";
import { Crimson_Pro, Inter, Noto_Sans_JP, Noto_Serif_JP, Unbounded } from "next/font/google";

import JotaiProvider from "@/components/jotai-provider";
import { Toaster } from "@/components/ui/sonner";
import { MotionWrapper } from "@/components/motion-wrapper";

import "@/app/globals.css";

const siteUrl = "https://portfolio-manekicat29.vercel.app";
const siteName = "ManekiCat_29 | Portfolio";
const siteDescription =
  "Webエンジニアとして8年間、ECサイトの制作から業務システム・SaaS・AI業務自動化まで幅広く開発。ManekiCat_29 のポートフォリオサイト。";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteName,
  description: siteDescription,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: siteName,
    description: siteDescription,
    siteName,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: siteName,
      },
    ],
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    images: ["/og.png"],
  },
};

const crimson = Crimson_Pro({
  preload: true,
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-crimson",
  display: "swap",
});

const jp = Noto_Sans_JP({
  preload: true,
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-jp",
  display: "swap",
});

const serifJp = Noto_Serif_JP({
  preload: true,
  weight: ["200", "300", "400", "500", "600", "700", "900"],
  subsets: ["latin"],
  variable: "--font-serif-jp",
  display: "swap",
});

const inter = Inter({
  preload: true,
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const unbounded = Unbounded({
  preload: true,
  variable: "--font-unbounded",
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${jp.variable} ${unbounded.variable} ${inter.variable} ${crimson.variable} ${serifJp.variable} font-serif-jp bg-darkest antialiased`}
      >
        <JotaiProvider>
          <MotionWrapper>
            <NextIntlClientProvider locale="en">{children}</NextIntlClientProvider>
          </MotionWrapper>
        </JotaiProvider>
        <Toaster richColors />
      </body>
    </html>
  );
}
