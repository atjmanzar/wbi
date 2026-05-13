import { AnimatedSection } from "@/components/animated-section";
import { RoomCard } from "@/components/room-card";
import { SectionHeading } from "@/components/section-heading";
import { rooms } from "@/lib/site-data";

export function RoomsPreview() {
  return (
    <AnimatedSection className="bg-[#fbf8f1] py-24">
      <div className="section-shell">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured rooms"
            title="Luxury comfort with direct booking value."
            body="Every room is designed around clean sleep, quiet work, and easy access to North Bengaluru’s business and leisure destinations."
          />
          <p className="rounded-2xl border border-[#e5ddcf] bg-white px-5 py-4 text-sm font-semibold text-[#181512]">
            Visible pricing from ₹1,499/night
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {rooms.map((room) => (
            <RoomCard key={room.name} room={room} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
