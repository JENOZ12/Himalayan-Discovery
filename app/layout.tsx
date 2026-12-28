import type { Metadata } from "next";
import { Roboto, Playfair_Display } from "next/font/google"; // Import both
import "./globals.css";
import LoadingScreen from "@/components/LoadingScreen";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

import Navbar from "@/components/Navbar";
import { SITE_URL, BUSINESS } from "@/lib/site";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Himalayan Discovery Kalpa | Hotels, Homestays & Tours in Kinnaur and Spiti",
    template: "%s | Himalayan Discovery"
  },
  description: "Kalpa-based travel company for Kinnaur and Spiti: hand-picked hotels and homestays in Kalpa, Sangla, Rakchham, Sarahan and Kaza, plus road trips and 4x4 tours. Call +91 97362 85518.",
  keywords: ["Spiti Valley Tour", "Kinnaur Road Trip", "Himalayan 4x4 Expedition", "Luxury Travel Himalayas", "Kaza Tours", "Chandratal Lake Camping", "Sangla Valley Guide"],
  authors: [{ name: "Himalayan Discovery Team" }],
  creator: "Himalayan Discovery",
  publisher: "Himalayan Discovery",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Himalayan Discovery | Premium Himalayan Expeditions",
    description: "Join the most immersive 4x4 road trips and trekking adventures in Spiti and Kinnaur. Experience luxury in the wilderness.",
    url: SITE_URL,
    siteName: 'Himalayan Discovery',
    images: [
      {
        url: '/hero/spiti.webp',
        width: 1024,
        height: 1024,
        alt: 'Spiti Valley road trip with Himalayan Discovery',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Himalayan Discovery',
    description: 'Uncharted Adventures in the Himalayas. Premium Tours & Stays.',
    images: ['/hero/spiti.webp'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/logo.jpg',
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} ${playfair.variable}`}>
      <body className="antialiased bg-[var(--background)] text-[var(--foreground)]">
        <LoadingScreen />
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              "@id": `${SITE_URL}/#organization`,
              "name": BUSINESS.name,
              "alternateName": BUSINESS.alternateName,
              "url": `${SITE_URL}/`,
              "logo": `${SITE_URL}/logo.jpg`,
              "image": `${SITE_URL}/hero/spiti.webp`,
              "telephone": BUSINESS.telephone,
              "email": BUSINESS.email,
              "address": { "@type": "PostalAddress", ...BUSINESS.address },
              "areaServed": ["Kinnaur", "Spiti Valley", "Kalpa", "Sangla", "Chitkul", "Kaza", "Himachal Pradesh"],
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": BUSINESS.telephone,
                "contactType": "reservations",
                "availableLanguage": ["English", "Hindi"]
              }
            })
          }}
        />
      </body>
    </html>
  );
}
