import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery-grid";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View rooms, interiors, service apartments, and event spaces at White Bricks Inn Bengaluru."
};

export default function GalleryPage() {
  return (
    <main>
      <PageHero
        eyebrow="Gallery"
        title="A visual preview of your stay."
        body="Explore room comfort, apartment-style spaces, warm hospitality interiors, and event-ready environments."
        image="https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1800&q=85"
      />
      <GalleryGrid />
    </main>
  );
}
