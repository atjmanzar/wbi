import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { bookingHref, whatsappHref } from "@/lib/site-data";

export function PageHero({
  eyebrow,
  title,
  body,
  image
}: {
  eyebrow: string;
  title: string;
  body: string;
  image: string;
}) {
  return (
    <section className="relative min-h-[68svh] overflow-hidden bg-[#181512] pt-24 text-white">
      <Image src={image} alt={title} fill priority sizes="100vw" className="object-cover opacity-62" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,21,18,0.9),rgba(24,21,18,0.48))]" />
      <div className="section-shell relative flex min-h-[62svh] items-center py-16">
        <div className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#d9bd8a]">{eyebrow}</p>
          <h1 className="mt-5 font-display text-6xl font-semibold leading-[0.9] text-balance md:text-8xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/76 md:text-xl">{body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={bookingHref} variant="gold">Check Availability</ButtonLink>
            <ButtonLink href={whatsappHref} variant="ghost">WhatsApp Booking</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
