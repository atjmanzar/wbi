import type { Metadata } from "next";
import { PartyPopper } from "lucide-react";
import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { partyFeatures, whatsappHref } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Mini Party Hall",
  description:
    "Book a mini party hall in Bengaluru for birthdays, family gatherings, and corporate events with catering and decoration support."
};

export default function PartyHallPage() {
  return (
    <main>
      <PageHero
        eyebrow="Party hall"
        title="A polished venue for intimate events."
        body="Host birthdays, family gatherings, corporate events, and private celebrations with flexible packages, catering support, decoration support, and intimate capacity for 60-80 guests."
        image="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1800&q=85"
      />
      <section className="bg-[#fbf8f1] py-24">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Events"
            title="Celebrate beautifully without overcomplicating the planning."
            body="Our mini party hall works well for guests who want a refined, manageable space backed by hospitality support."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {partyFeatures.map((feature) => (
              <div key={feature} className="rounded-[1.75rem] border border-[#e5ddcf] bg-[#fffdf8] p-6">
                <PartyPopper className="text-[#b88a44]" />
                <p className="mt-5 font-semibold leading-7 text-[#181512]">{feature}</p>
              </div>
            ))}
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex min-h-12 items-center justify-center rounded-full gold-gradient px-7 text-sm font-semibold text-white"
          >
            Get Event Package on WhatsApp
          </a>
        </div>
      </section>
      <FinalCta />
    </main>
  );
}
