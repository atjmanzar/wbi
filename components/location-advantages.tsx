import { MapPinned } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { locationGroups } from "@/lib/site-data";

export function LocationAdvantages() {
  return (
    <AnimatedSection className="dark-panel py-24 text-white">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Location advantage"
          title="North Bengaluru access without the city-stay friction."
          body="Position your trip around what matters: business proximity, fast movement, and nearby leisure for family time."
          align="center"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {locationGroups.map((group) => (
            <article key={group.title} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7">
              <div className="flex size-12 items-center justify-center rounded-full bg-[#d9bd8a] text-[#181512]">
                <MapPinned size={22} />
              </div>
              <h3 className="mt-6 font-display text-4xl font-semibold">{group.title}</h3>
              <p className="mt-4 leading-8 text-white/70">{group.body}</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {group.points.map((point) => (
                  <div key={point} className="rounded-2xl bg-white/[0.06] px-4 py-3 text-sm font-semibold text-white/82">
                    {point}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
