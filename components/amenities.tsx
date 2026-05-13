import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { amenities } from "@/lib/site-data";

export function Amenities() {
  return (
    <AnimatedSection className="bg-[#fbf8f1] py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Amenities"
          title="Everything essential, made quietly premium."
          body="The most important hospitality details are visible before guests decide: connectivity, cleanliness, parking, support, safety, and event flexibility."
        />
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {amenities.map((amenity) => {
            const Icon = amenity.icon;
            return (
              <div key={amenity.label} className="rounded-[1.35rem] border border-[#e5ddcf] bg-[#fffdf8] p-5 shadow-[0_12px_40px_rgba(24,21,18,0.04)]">
                <Icon size={24} className="text-[#b88a44]" />
                <p className="mt-4 text-sm font-bold text-[#181512]">{amenity.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
