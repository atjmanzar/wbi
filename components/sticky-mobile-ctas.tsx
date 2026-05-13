import { CalendarCheck, MessageCircle } from "lucide-react";
import { bookingHref, whatsappHref } from "@/lib/site-data";

export function StickyMobileCtas() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-2 gap-2 md:hidden">
      <a
        href={bookingHref}
        className="flex min-h-13 items-center justify-center gap-2 rounded-full bg-[#181512] px-4 text-sm font-semibold text-white shadow-2xl"
      >
        <CalendarCheck size={17} /> Book Now
      </a>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        className="flex min-h-13 items-center justify-center gap-2 rounded-full gold-gradient px-4 text-sm font-semibold text-white shadow-2xl"
      >
        <MessageCircle size={17} /> WhatsApp
      </a>
    </div>
  );
}
