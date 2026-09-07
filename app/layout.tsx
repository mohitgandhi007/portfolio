import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import { SITE_CONFIG } from "@/constants/site";
import { AmbientBackground } from "@/components/common";
import { CustomCursor } from "@/components/cursor";
import { Navbar } from "@/components/navigation";
import { AppProviders } from "@/components/providers/app-providers";
import { cn } from "@/lib/utils";
import "@/styles/globals.css";

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

// Streamlined font weights: Only load used weights to cut network requests and font footprint
const fontHeading = Syne({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["600", "700", "800"],
  preload: true,
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [...SITE_CONFIG.keywords],
  authors: [
    {
      name: SITE_CONFIG.author.name,
      url: SITE_CONFIG.author.url,
    },
  ],
  creator: SITE_CONFIG.author.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`,
    description: SITE_CONFIG.description,
    creator: SITE_CONFIG.author.twitter,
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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_CONFIG.url}#person`,
      name: "Mohit Gandhi",
      jobTitle: "Computer Science Undergraduate & Aspiring Quantum Researcher",
      affiliation: {
        "@type": "EducationalOrganization",
        name: "VIT Vellore",
      },
      url: SITE_CONFIG.url,
      sameAs: [
        SITE_CONFIG.links.github,
        SITE_CONFIG.links.linkedin,
      ],
      description: SITE_CONFIG.description,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.url}#website`,
      url: SITE_CONFIG.url,
      name: `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`,
      description: SITE_CONFIG.description,
      publisher: {
        "@id": `${SITE_CONFIG.url}#person`,
      },
    },
  ],
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "min-h-screen bg-background font-sans antialiased",
        fontSans.variable,
        fontMono.variable,
        fontHeading.variable
      )}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#050505] text-foreground">
        <AppProviders>
          <AmbientBackground />
          <CustomCursor />
          <Navbar />
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
