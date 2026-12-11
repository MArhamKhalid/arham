import type { Metadata, Viewport } from "next";
import { getMaintenanceMode } from "@/lib/data";
import { Geist, Geist_Mono } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import LayoutWrapper from "./Components/LayoutWrapper";
import { SITE_URL, SITE_NAME } from "@/lib/seo";


export async function generateMetadata(): Promise<Metadata> {
  const maintenance = await getMaintenanceMode();
  return maintenance ? { ...baseMetadata, robots: { index: false, follow: false } } : baseMetadata;
}
export const revalidate = 300;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const DESCRIPTION =
  "Frontend Developer from Pakistan building fast, responsive, animated websites with Next.js, React, Tailwind CSS & GSAP. See projects, skills and services.";

const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Arham Khalid | Frontend Developer Portfolio",
    template: "%s | Arham Khalid",
  },
  description: DESCRIPTION,
  applicationName: "Arham Khalid Portfolio",
  keywords: [
    "Arham Khalid",
    "Frontend Developer",
    "Web Developer Pakistan",
    "Next.js Developer",
    "React Developer",
    "Tailwind CSS",
    "GSAP animations",
    "Portfolio",
    "UI/UX",
    "Responsive web design",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: "/",
    title: "Arham Khalid | Frontend Developer Portfolio",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Arham Khalid | Frontend Developer Portfolio",
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION, // Search Console ka token (Step 3.11)
  },
};


export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f5ee" },
    { media: "(prefers-color-scheme: dark)", color: "#2b2415" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Arham Khalid – Portfolio",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Arham Khalid",
      url: SITE_URL,
      image: `${SITE_URL}/assets/img/arham3-removebg-preview02.png`,
      jobTitle: "Frontend Developer",
      description: DESCRIPTION,
      address: { "@type": "PostalAddress", addressCountry: "PK" },
      sameAs: [
        "https://www.linkedin.com/in/arhamkhalid2003/",
        "https://github.com/arhamk12",
      ],
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "GSAP",
        "UI/UX design",
        "Responsive web design",
      ],
    },
  ],
};


export default async function RootLayout({ children }: LayoutProps<"/">) {
  const maintenance = await getMaintenanceMode();
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/boxicons/2.1.4/css/animations.min.css" integrity="sha512-GKHaATMc7acW6/GDGVyBhKV3rST+5rMjokVip0uTikmZHhdqFWC7fGBaq6+lf+DOS5BIO8eK6NcyBYUBCHUBXA==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
        <link rel="preload" href="/assets/fonts/NeveraRegular-2vlmv.otf" as="font" type="font/otf" crossOrigin="anonymous" />
        {/* <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme && theme !== 'main') {
                    document.documentElement.setAttribute('data-theme', theme);
                  }
                } catch (e) {}
              })();
            `,
          }}
        /> */}
      </head>
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <LayoutWrapper maintenance={maintenance}>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
