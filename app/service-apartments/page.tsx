import type { Metadata } from "next";
import { Building2, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { BookingBar } from "@/components/booking-bar";
import { ButtonLink } from "@/components/button-link";
import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { apartments, bookingHref } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Service Apartments",
  description:
    "Long-stay service apartments in Bengaluru with housekeeping, WiFi, parking, kitchenette options, and corporate stay support."
};

export default function ServiceApartmentsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Service apartments"
        title="Long-stay living with hotel-level support."
        body="Private apartment-style accommodation for corporate assignments, families, relocation stays, and extended Bengaluru visits."
        image="https://images.unsplash.com/photo-1617103996702-96ff29b1c467?auto=format&fit=crop&w=1800&q=85"
      />
      <BookingBar />
      <section className="bg-[#fbf8f1] py-24">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Extended stays"
            title="A more flexible stay for weeks, months, or important transitions."
            body="Service apartments offer the privacy of home with housekeeping, parking, WiFi, and responsive local support."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {apartments.map((apartment) => (
              <article key={apartment.name} className="grid overflow-hidden rounded-[2rem] bg-[#fffdf8] shadow-[0_24px_70px_rgba(24,21,18,0.08)] md:grid-cols-2">
                <div className="relative min-h-80">
                  <Image src={apartment.image} alt={apartment.name} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
                </div>
                <div className="p-7">
                  <Building2 className="text-[#b88a44]" />
                  <h2 className="mt-5 font-display text-4xl font-semibold">{apartment.name}</h2>
                  <p className="mt-3 text-xl font-bold text-[#8a632f]">{apartment.price}</p>
                  <p className="mt-2 leading-7 text-[#6f675d]">{apartment.duration}</p>
                  <div className="mt-6 grid gap-3">
                    {apartment.features.map((feature) => (
                      <p key={feature} className="flex gap-3 text-sm font-semibold text-[#4d463e]">
                        <CheckCircle2 size={18} className="shrink-0 text-[#b88a44]" /> {feature}
                      </p>
                    ))}
                  </div>
                  <ButtonLink href={bookingHref} variant="primary" className="mt-7">Ask for Monthly Rate</ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </main>
  );
}
