import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { address, bookingHref, email, navItems, phoneNumber, whatsappHref } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="bg-[#181512] pb-24 pt-16 text-white md:pb-10">
      <div className="section-shell">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
          <div>
            <p className="font-display text-4xl font-semibold">White Bricks Inn</p>
            <p className="mt-4 max-w-md leading-8 text-white/68">
              Premium rooms, service apartments, and intimate event space in Bengaluru for business, leisure, and family occasions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={bookingHref} variant="light">Check Availability</ButtonLink>
              <ButtonLink href={whatsappHref} variant="ghost">WhatsApp Booking</ButtonLink>
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#d9bd8a]">
              Explore
            </p>
            <div className="grid gap-3 text-sm text-white/72">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#d9bd8a]">
              Stays
            </p>
            <div className="grid gap-3 text-sm text-white/72">
              <Link href="/rooms" className="hover:text-white">Deluxe Room</Link>
              <Link href="/rooms" className="hover:text-white">Executive Room</Link>
              <Link href="/rooms" className="hover:text-white">Family Suite</Link>
              <Link href="/service-apartments" className="hover:text-white">Long Stays</Link>
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#d9bd8a]">
              Contact
            </p>
            <div className="grid gap-4 text-sm text-white/72">
              <p className="flex gap-3"><MapPin size={18} className="mt-1 shrink-0 text-[#d9bd8a]" /> {address}</p>
              <a className="flex gap-3 hover:text-white" href={`tel:${phoneNumber.replace(/\s/g, "")}`}>
                <Phone size={18} className="text-[#d9bd8a]" /> {phoneNumber}
              </a>
              <a className="flex gap-3 hover:text-white" href={`mailto:${email}`}>
                <Mail size={18} className="text-[#d9bd8a]" /> {email}
              </a>
              <div className="flex gap-3 pt-2">
                <a aria-label="Instagram" className="grid size-10 place-items-center rounded-full border border-white/15 hover:bg-white/10" href="#"><Instagram size={18} /></a>
                <a aria-label="Facebook" className="grid size-10 place-items-center rounded-full border border-white/15 hover:bg-white/10" href="#"><Facebook size={18} /></a>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© 2026 White Bricks Inn. All rights reserved.</p>
          <p>Hotel rooms • Service apartments • Mini party hall • Bengaluru</p>
        </div>
      </div>
    </footer>
  );
}
