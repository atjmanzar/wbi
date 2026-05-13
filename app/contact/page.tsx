import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { BookingBar } from "@/components/booking-bar";
import { ButtonLink } from "@/components/button-link";
import { PageHero } from "@/components/page-hero";
import { address, bookingHref, email, phoneNumber, whatsappHref } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description:
    "Contact White Bricks Inn Bengaluru for direct room booking, service apartments, party hall enquiries, and WhatsApp availability."
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Check availability or speak with us directly."
        body="Book hotel rooms, service apartments, or the mini party hall with fast WhatsApp support and transparent direct rates."
        image="https://images.unsplash.com/photo-1601565415267-ccf041a9ac0f?auto=format&fit=crop&w=1800&q=85"
      />
      <BookingBar />
      <section id="booking" className="bg-[#fbf8f1] py-24">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] bg-[#181512] p-8 text-white">
            <h2 className="font-display text-5xl font-semibold">Direct booking desk</h2>
            <p className="mt-4 leading-8 text-white/70">
              Tell us your dates, room type, guest count, and stay purpose. We will help with availability, best direct rates, long-stay plans, and event packages.
            </p>
            <div className="mt-8 grid gap-4">
              <a className="flex gap-3 text-white/78 hover:text-white" href={`tel:${phoneNumber.replace(/\s/g, "")}`}>
                <Phone className="text-[#d9bd8a]" /> {phoneNumber}
              </a>
              <a className="flex gap-3 text-white/78 hover:text-white" href={`mailto:${email}`}>
                <Mail className="text-[#d9bd8a]" /> {email}
              </a>
              <p className="flex gap-3 text-white/78">
                <MapPin className="shrink-0 text-[#d9bd8a]" /> {address}
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappHref} variant="gold">WhatsApp Now</ButtonLink>
              <ButtonLink href={bookingHref} variant="ghost">Room Enquiry</ButtonLink>
            </div>
          </div>

          <form className="rounded-[2rem] border border-[#e5ddcf] bg-[#fffdf8] p-6 shadow-[0_24px_70px_rgba(24,21,18,0.08)]">
            <div className="grid gap-4 md:grid-cols-2">
              {["Name", "Phone", "Check-in", "Check-out", "Guests", "Stay Type"].map((label) => (
                <label key={label} className="grid gap-2 text-sm font-semibold text-[#6f675d]">
                  {label}
                  <input
                    type={label.includes("Check") ? "date" : "text"}
                    placeholder={label === "Stay Type" ? "Room / Apartment / Party Hall" : label}
                    className="min-h-13 rounded-2xl border border-[#e5ddcf] bg-[#fbf8f1] px-4 text-[#181512] outline-none focus:border-[#b88a44]"
                  />
                </label>
              ))}
            </div>
            <label className="mt-4 grid gap-2 text-sm font-semibold text-[#6f675d]">
              Message
              <textarea
                rows={5}
                placeholder="Tell us what you need and preferred budget."
                className="rounded-2xl border border-[#e5ddcf] bg-[#fbf8f1] px-4 py-3 text-[#181512] outline-none focus:border-[#b88a44]"
              />
            </label>
            <button type="button" className="mt-5 min-h-13 rounded-full bg-[#181512] px-8 text-sm font-semibold text-white">
              Send Booking Enquiry
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
