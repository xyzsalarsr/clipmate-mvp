import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { CONTACT_EMAIL, HEADLINE, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL, YOUTUBE_URL } from "@/lib/config";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const ORG_ID = `${SITE_URL}/#organization`;

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      alternateName: "Clipmate",
      url: `${SITE_URL}/`,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.svg` },
      description:
        "Clipmate Studio turns podcast episodes into short vertical clips for YouTube, TikTok and Instagram, edited by a real editor.",
      contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: CONTACT_EMAIL },
      sameAs: [YOUTUBE_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: "Clipmate",
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
  ],
};

// adjustFontFallback: false drops the empty <meta name="next-size-adjust"> tag.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", adjustFontFallback: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  keywords: [
    "podcast clips", "podcast to YouTube Shorts", "podcast to TikTok", "podcast to Instagram Reels",
    "9:16 vertical video editing", "short-form video editing", "B2B podcast clips", "human video editor",
  ],
  authors: [{ name: SITE_NAME }],
  alternates: { canonical: "/" },
  icons: { icon: "/logo.svg", apple: "/logo.svg" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: HEADLINE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: HEADLINE,
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport: Viewport = { themeColor: "#2e7cf6" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body>
        <JsonLd data={siteSchema} />
        {children}
      </body>
    </html>
  );
}
