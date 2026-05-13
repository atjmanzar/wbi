import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { galleryImages } from "@/lib/site-data";

export function GalleryGrid() {
  return (
    <AnimatedSection className="bg-[#fbf8f1] py-24">
      <div className="section-shell">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Gallery"
            title="A polished stay with warm, modern spaces."
            body="Explore a visual preview of rooms, lounges, apartment comfort, and event-ready interiors."
          />
          <Link href="/gallery" className="text-sm font-bold text-[#8a632f] underline underline-offset-8">
            View full gallery
          </Link>
        </div>
        <div className="grid auto-rows-[220px] gap-4 md:grid-cols-4">
          {galleryImages.map((image, index) => (
            <div
              key={image}
              className={`image-lift relative overflow-hidden rounded-[1.5rem] ${index === 0 || index === 3 ? "md:col-span-2 md:row-span-2" : ""}`}
            >
              <Image
                src={image}
                alt={`White Bricks Inn gallery ${index + 1}`}
                fill
                sizes="(min-width: 768px) 25vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
