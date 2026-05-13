import type { Metadata } from "next";
import { Amenities } from "@/components/amenities";
import { BookingBar } from "@/components/booking-bar";
import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";
import { RoomCard } from "@/components/room-card";
import { SectionHeading } from "@/components/section-heading";
import { rooms } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Rooms from ₹1,499",
  description:
    "Book Deluxe Rooms, Executive Rooms, and Family Suites at White Bricks Inn Bengaluru near Manyata Tech Park and Bangalore Palace."
};

export default function RoomsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Rooms"
        title="Hotel rooms made for clean, calm Bangalore stays."
        body="Choose from Deluxe Rooms, Executive Rooms, and Family Suites with visible pricing, free WiFi, parking, and direct booking support."
        image="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1800&q=85"
      />
      <BookingBar />
      <section className="bg-[#fbf8f1] py-24">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Stay options"
            title="Premium comfort from ₹1,499/night."
            body="Transparent rates help guests decide faster. Ask for direct booking rates, corporate plans, and family stay support."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {rooms.map((room) => (
              <RoomCard key={room.name} room={room} />
            ))}
          </div>
        </div>
      </section>
      <Amenities />
      <FinalCta />
    </main>
  );
}
