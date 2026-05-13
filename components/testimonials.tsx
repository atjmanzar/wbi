import { Star } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { testimonials } from "@/lib/site-data";

export function Testimonials() {
  return (
    <AnimatedSection className="bg-[#fffdf8] py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Guest stories"
          title="Trust is built in the details guests remember."
          body="Clean rooms, warm assistance, reliable basics, and a location that makes Bengaluru trips easier."
          align="center"
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="rounded-[1.75rem] border border-[#e5ddcf] bg-[#fbf8f1] p-7">
              <div className="flex gap-1 text-[#b88a44]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={17} fill="currentColor" />
                ))}
              </div>
              <p className="mt-6 min-h-32 text-lg leading-8 text-[#4d463e]">“{testimonial.quote}”</p>
              <div className="mt-7 border-t border-[#e5ddcf] pt-5">
                <p className="font-bold text-[#181512]">{testimonial.name}</p>
                <p className="mt-1 text-sm text-[#6f675d]">{testimonial.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
