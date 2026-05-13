import { email, phoneNumber } from "@/lib/site-data";

export const hotelSchema = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "White Bricks Inn",
  url: "https://whitebricksinn.com",
  image:
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80",
  description:
    "Premium hotel rooms, service apartments, and mini party hall in Bengaluru near Manyata Tech Park, Bangalore Palace, Fun World, JC Nagar, and RT Nagar.",
  telephone: phoneNumber,
  email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 03, Marappa Block, Nandi Durga Road, J.C. Nagar",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560006",
    addressCountry: "IN"
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Free WiFi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
    { "@type": "LocationFeatureSpecification", name: "Family Friendly", value: true },
    { "@type": "LocationFeatureSpecification", name: "24/7 Support", value: true }
  ],
  priceRange: "₹1,499+",
  starRating: {
    "@type": "Rating",
    ratingValue: "4.7"
  }
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "White Bricks Inn",
  url: "https://whitebricksinn.com",
  telephone: phoneNumber,
  email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 03, Marappa Block, Nandi Durga Road, J.C. Nagar",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560006",
    addressCountry: "IN"
  },
  areaServed: [
    "Manyata Tech Park",
    "Bangalore Palace",
    "Fun World",
    "JC Nagar",
    "RT Nagar",
    "Bengaluru"
  ],
  makesOffer: [
    { "@type": "Offer", name: "Hotel rooms from ₹1,499/night" },
    { "@type": "Offer", name: "Service apartments for long stays" },
    { "@type": "Offer", name: "Mini party hall and event space" }
  ]
};
