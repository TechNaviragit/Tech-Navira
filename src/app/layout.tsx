import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/site-config";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_DESCRIPTION =
  "TECH NAVIRA architects high-reliability GST billing software, Navira Ledger Pro ERP, custom web and mobile platforms, and intelligent workflow automation.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "TECH NAVIRA — Smart Technology & Digital Innovation",
    template: "%s | TECH NAVIRA",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "TECH NAVIRA",
    "TechNavira",
    "Tech Navira",
    "technavira.com",
    "Navira Ledger Pro",
    "GST Billing Software",
    "Custom Web Development",
    "Mobile App Development",
    "Workflow Automation",
    "ERP Software India",
  ],
  authors: [{ name: SITE_CONFIG.brandName, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.brandName,
  publisher: SITE_CONFIG.brandName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.brandName,
    title: "TECH NAVIRA — Smart Technology & Digital Innovation",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: SITE_CONFIG.logoSrc,
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TECH NAVIRA — Smart Technology & Digital Innovation",
    description: SITE_DESCRIPTION,
    images: [SITE_CONFIG.logoSrc],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.brandName,
      alternateName: ["TechNavira", "Tech Navira"],
      url: SITE_CONFIG.url,
      logo: `${SITE_CONFIG.url}${SITE_CONFIG.logoSrc}`,
      email: SITE_CONFIG.email,
      sameAs: [...SITE_CONFIG.socialLinks],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE_CONFIG.email,
        availableLanguage: ["English", "Hindi"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.url}/#website`,
      url: SITE_CONFIG.url,
      name: SITE_CONFIG.brandName,
      alternateName: "TechNavira",
      publisher: { "@id": `${SITE_CONFIG.url}/#organization` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_CONFIG.url}/#service`,
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.url,
      image: `${SITE_CONFIG.url}${SITE_CONFIG.logoSrc}`,
      description: SITE_DESCRIPTION,
      email: SITE_CONFIG.email,
      areaServed: "IN",
      serviceType: [
        "Billing & ERP Software",
        "Custom Web Development",
        "Mobile App Development",
        "Workflow & AI Automation",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-deep-black text-on-deep-black font-body antialiased selection:bg-champagne-gold selection:text-on-champagne-gold">
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
