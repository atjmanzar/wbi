import { CalendarCheck, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { bookingHref, whatsappHref } from "@/lib/site-data";

export function FinalCta() {
  return (
    <section className="bg-[#fbf8f1] pb-24">
      <div className="section-shell overflow-hidden rounded-[2.2rem] bg-[#181512] px-6 py-16 text-center text-white md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d9bd8a]">
          Book direct for best value
        </p>
        <h2 className="mx-auto mt-4 max-w-4xl font-display text-5xl font-semibold leading-none md:text-7xl">
          Your premium Bangalore stay starts from ₹1,499/night.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/70">
          Check availability for rooms, service apartments, and event space with direct WhatsApp support.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={bookingHref} variant="light">
            <CalendarCheck size={18} /> Check Availability
          </ButtonLink>
          <ButtonLink href={whatsappHref} variant="gold">
            <MessageCircle size={18} /> WhatsApp Booking
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
