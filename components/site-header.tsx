"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ButtonLink } from "@/components/button-link";
import { bookingHref, navItems, whatsappHref } from "@/lib/site-data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#181512]/72 text-white backdrop-blur-xl">
      <div className="section-shell flex h-[72px] items-center justify-between">
        <Link href="/" className="flex flex-col leading-none" aria-label="White Bricks Inn home">
          <span className="font-display text-2xl font-semibold">White Bricks Inn</span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#d9bd8a]">
            Bengaluru
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-white/85 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-[#e4c68e]">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href={whatsappHref} variant="ghost" className="min-h-10 px-4 py-2">
            <Phone size={16} /> WhatsApp
          </ButtonLink>
          <ButtonLink href={bookingHref} variant="light" className="min-h-10 px-5 py-2">
            Book Direct
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          className="grid size-11 place-items-center rounded-full border border-white/20 lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-[#181512] px-4 py-5 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-white/85 hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <ButtonLink href={bookingHref} variant="light" className="px-3">
              Book
            </ButtonLink>
            <ButtonLink href={whatsappHref} variant="gold" className="px-3">
              WhatsApp
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
