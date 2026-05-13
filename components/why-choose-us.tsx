import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { AnimatedSection } from "@/components/animated-section";
import { ButtonLink } from "@/components/button-link";
import { SectionHeading } from "@/components/section-heading";
import { bookingHref } from "@/lib/site-data";

const benefits = [
  "Premium rooms with a clean, calm, boutique feel",
  "Direct booking support through phone and WhatsApp",
  "Ideal for business travellers, couples, families, and long stays",
  "Easy access to Manyata Tech Park, Bangalore Palace, RT Nagar, and JC Nagar",
  "Free WiFi, free parking, 24/7 assistance, and sanitized rooms"
];

export function WhyChooseUs() {
  return (
    <AnimatedSection className="bg-[#fffdf8] py-24">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="relative min-h-[520px] overflow-hidden rounded-[2rem]">
          <Image
            src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80"
            alt="Elegant hotel lounge"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
          <div className="absolute bottom-5 left-5 right-5 rounded-[1.5rem] bg-[#181512]/82 p-5 text-white backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d9bd8a]">Stay with confidence</p>
            <p className="mt-2 font-display text-3xl font-semibold">Cleanliness, convenience, and calm hospitality.</p>
          </div>
        </div>
        <div>
          <SectionHeading
            eyebrow="Why choose us"
            title="A quieter, more personal way to stay in Bangalore."
            body="White Bricks Inn is built for guests who want the comfort of a hotel, the flexibility of service apartments, and the reassurance of responsive local hospitality."
          />
          <div className="mt-8 grid gap-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex gap-3 rounded-2xl border border-[#e5ddcf] bg-[#fbf8f1] p-4">
                <CheckCircle2 className="mt-1 shrink-0 text-[#b88a44]" size={20} />
                <p className="leading-7 text-[#4d463e]">{benefit}</p>
              </div>
            ))}
          </div>
          <ButtonLink href={bookingHref} variant="gold" className="mt-8">
            Reserve Your Stay
          </ButtonLink>
        </div>
      </div>
    </AnimatedSection>
  );
}
