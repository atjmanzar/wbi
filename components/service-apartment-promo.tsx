import { Building2 } from "lucide-react";
import Image from "next/image";
import { AnimatedSection } from "@/components/animated-section";
import { ButtonLink } from "@/components/button-link";
import { apartments, bookingHref } from "@/lib/site-data";

export function ServiceApartmentPromo() {
  return (
    <AnimatedSection className="bg-[#fbf8f1] py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <div className="flex size-14 items-center justify-center rounded-full bg-[#181512] text-[#d9bd8a]">
            <Building2 size={24} />
          </div>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.28em] text-[#9a7136]">
            Service apartments
          </p>
          <h2 className="mt-4 font-display text-5xl font-semibold leading-none text-[#181512] md:text-6xl">
            Long-stay comfort that feels calm and practical.
          </h2>
          <p className="mt-6 leading-8 text-[#6f675d]">
            For corporate assignments, family transitions, medical visits, and extended Bangalore stays, our apartment-style accommodation gives you privacy, housekeeping, and everyday convenience.
          </p>
          <ButtonLink href={bookingHref} variant="primary" className="mt-8">
            Check Long-Stay Rates
          </ButtonLink>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {apartments.map((apartment) => (
            <article key={apartment.name} className="overflow-hidden rounded-[1.75rem] bg-[#fffdf8] shadow-[0_24px_70px_rgba(24,21,18,0.08)]">
              <div className="relative h-64">
                <Image src={apartment.image} alt={apartment.name} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-3xl font-semibold">{apartment.name}</h3>
                <p className="mt-2 text-lg font-bold text-[#8a632f]">{apartment.price}</p>
                <p className="mt-2 text-sm text-[#6f675d]">{apartment.duration}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {apartment.features.map((feature) => (
                    <span key={feature} className="rounded-full bg-[#f4eadb] px-3 py-1 text-xs font-semibold text-[#6f675d]">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
