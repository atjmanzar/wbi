import { Amenities } from "@/components/amenities";
import { BookingBar } from "@/components/booking-bar";
import { FinalCta } from "@/components/final-cta";
import { GalleryGrid } from "@/components/gallery-grid";
import { Hero } from "@/components/hero";
import { LocationAdvantages } from "@/components/location-advantages";
import { PartyHallPromo } from "@/components/party-hall-promo";
import { RoomsPreview } from "@/components/rooms-preview";
import { ServiceApartmentPromo } from "@/components/service-apartment-promo";
import { Testimonials } from "@/components/testimonials";
import { TrustBar } from "@/components/trust-bar";
import { WhyChooseUs } from "@/components/why-choose-us";

export default function Home() {
  return (
    <main>
      <Hero />
      <BookingBar />
      <TrustBar />
      <RoomsPreview />
      <WhyChooseUs />
      <LocationAdvantages />
      <GalleryGrid />
      <PartyHallPromo />
      <ServiceApartmentPromo />
      <Testimonials />
      <Amenities />
      <FinalCta />
    </main>
  );
}
