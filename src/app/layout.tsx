import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { wedding } from "@/lib/wedding";
import { INTRO_SEEN_KEY } from "@/lib/constants";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const title = `${wedding.brand} — ${wedding.coupleNames}`;
const description = `${wedding.coupleNames} are getting married on ${wedding.dateShort}. ${wedding.tagline}.`;

export const metadata: Metadata = {
  ...(wedding.siteUrl ? { metadataBase: new URL(wedding.siteUrl) } : {}),
  title,
  description,
  applicationName: wedding.brand,
  openGraph: {
    type: "website",
    title,
    description,
    siteName: wedding.brand,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#100D10",
  colorScheme: "dark",
};

// Runs before first paint: marks JS as available (so reveal styles never hide content without JS)
// and skips the opening title card for visitors who already dismissed it this session.
const jsFlag = `(function(d){d.classList.add('js');try{if(sessionStorage.getItem('${INTRO_SEEN_KEY}'))d.classList.add('intro-seen')}catch(e){}})(document.documentElement)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
