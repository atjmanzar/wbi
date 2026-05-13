import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StickyMobileCtas } from "@/components/sticky-mobile-ctas";
import { hotelSchema, localBusinessSchema } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL("https://whitebricksinn.com"),
  title: {
    default: "White Bricks Inn | Premium Stay in Bangalore",
    template: "%s | White Bricks Inn"
  },
  description:
    "Premium hotel rooms, service apartments, and intimate event space in Bengaluru near Manyata Tech Park, Bangalore Palace, Fun World, JC Nagar, and RT Nagar.",
  keywords: [
    "White Bricks Inn",
    "hotel near Manyata Tech Park",
    "service apartments Bangalore",
    "hotel near Bangalore Palace",
    "party hall Bangalore",
    "hotel in JC Nagar",
    "hotel in RT Nagar"
  ],
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "White Bricks Inn | Premium Stay in Bangalore",
    description:
      "Boutique hospitality in Bengaluru with hotel rooms, service apartments, event space, free WiFi, free parking, and direct WhatsApp booking.",
    url: "https://whitebricksinn.com",
    siteName: "White Bricks Inn",
    images: [
      {
        url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 1067,
        alt: "Luxury hotel lobby and lounge"
      }
    ],
    locale: "en_IN",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([hotelSchema, localBusinessSchema])
          }}
        />
        <SiteHeader />
        {children}
        <SiteFooter />
        <StickyMobileCtas />
      </body>
    </html>
  );
}
