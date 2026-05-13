import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { quickStats } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about White Bricks Inn, a premium hospitality property in Bengaluru offering rooms, service apartments, and event space."
};

const values = [
  "Clean, quiet rooms that feel reliable from the first minute",
  "Direct human booking support before and during the stay",
  "Practical location for Manyata Tech Park, JC Nagar, RT Nagar, Bangalore Palace, and Fun World",
  "Hospitality that serves business trips, families, couples, and long-stay guests"
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About White Bricks Inn"
        title="Boutique hospitality for modern Bangalore travel."
        body="White Bricks Inn brings together hotel rooms, service apartments, and a mini event space for guests who value cleanliness, convenience, and personal support."
        image="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1800&q=85"
      />
      <section className="bg-[#fbf8f1] py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Our promise"
              title="Premium comfort, clear value, and a stay that feels cared for."
              body="The property is positioned for travellers who want the ease of a hotel, the flexibility of apartment living, and the reassurance of attentive local hospitality."
            />
          </div>
          <div className="grid gap-4">
            {values.map((value) => (
              <div key={value} className="flex gap-3 rounded-2xl bg-[#fffdf8] p-5 shadow-[0_16px_40px_rgba(24,21,18,0.05)]">
                <CheckCircle2 className="mt-1 shrink-0 text-[#b88a44]" />
                <p className="leading-8 text-[#4d463e]">{value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="section-shell mt-14 grid gap-4 md:grid-cols-4">
          {quickStats.map((stat) => (
            <div key={stat.label} className="rounded-[1.5rem] bg-[#181512] p-6 text-white">
              <p className="font-display text-5xl font-semibold">{stat.value}</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#d9bd8a]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
      <FinalCta />
    </main>
  );
}
