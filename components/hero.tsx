import { CalendarCheck, MessageCircle } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { bookingHref, heroBadges, heroImage, whatsappHref } from "@/lib/site-data";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#181512] text-white">
      <Image
        src={heroImage}
        alt="White Bricks Inn premium hospitality in Bengaluru"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-75"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,21,18,0.88),rgba(24,21,18,0.42),rgba(24,21,18,0.62))]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#181512] to-transparent" />

      <div className="section-shell relative flex min-h-[100svh] items-center pb-16 pt-32">
        <div className="max-w-4xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.34em] text-[#e4c68e]">
            Boutique hospitality in Bengaluru
          </p>
          <h1 className="font-display text-6xl font-semibold leading-[0.88] text-balance sm:text-7xl lg:text-8xl">
            White Bricks Inn
          </h1>
          <p className="mt-6 max-w-2xl text-2xl font-medium text-white md:text-4xl">
            Premium Stay in Bangalore
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/76 md:text-xl">
            Near Manyata Tech Park • Bangalore Palace • Airport Connectivity
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {heroBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <span
                  key={badge.label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-4 py-2 text-sm font-medium text-white/88 backdrop-blur"
                >
                  <Icon size={16} className="text-[#e4c68e]" /> {badge.label}
                </span>
              );
            })}
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={bookingHref} variant="gold" className="sm:min-w-48">
              <CalendarCheck size={18} /> Check Availability
            </ButtonLink>
            <ButtonLink href={whatsappHref} variant="ghost" className="sm:min-w-48">
              <MessageCircle size={18} /> WhatsApp Booking
            </ButtonLink>
          </div>

          <div className="mt-9 inline-flex flex-col rounded-3xl border border-white/18 bg-white/10 p-5 backdrop-blur-md sm:flex-row sm:items-end sm:gap-7">
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#e4c68e]">
              Direct booking rate
            </span>
            <span className="mt-2 font-display text-4xl font-semibold sm:mt-0">
              Starting from ₹1,499/night
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
