import { PartyPopper } from "lucide-react";
import Image from "next/image";
import { AnimatedSection } from "@/components/animated-section";
import { ButtonLink } from "@/components/button-link";
import { partyFeatures, whatsappHref } from "@/lib/site-data";

export function PartyHallPromo() {
  return (
    <AnimatedSection className="bg-[#fffdf8] py-24">
      <div className="section-shell overflow-hidden rounded-[2.2rem] bg-[#181512] text-white shadow-[0_24px_80px_rgba(24,21,18,0.18)]">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[420px]">
            <Image
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80"
              alt="Mini party hall for family and corporate events"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="p-8 md:p-12">
            <div className="flex size-14 items-center justify-center rounded-full bg-[#d9bd8a] text-[#181512]">
              <PartyPopper size={24} />
            </div>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.28em] text-[#d9bd8a]">
              Party hall and events
            </p>
            <h2 className="mt-4 font-display text-5xl font-semibold leading-none md:text-6xl">
              Host intimate celebrations with less stress.
            </h2>
            <p className="mt-6 leading-8 text-white/70">
              A refined mini party hall for birthdays, family gatherings, corporate sessions, and private occasions with space for intimate 60-80 guest gatherings, catering support, decoration support, and flexible packages.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {partyFeatures.map((feature) => (
                <div key={feature} className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-semibold text-white/82">
                  {feature}
                </div>
              ))}
            </div>
            <ButtonLink href={whatsappHref} variant="gold" className="mt-8">
              Enquire on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
