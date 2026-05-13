import { MessageCircle, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { bookingHref, whatsappHref } from "@/lib/site-data";

export function RoomCard({
  room
}: {
  room: {
    name: string;
    price: string;
    occupancy: string;
    image: string;
    description: string;
    amenities: string[];
  };
}) {
  return (
    <article className="overflow-hidden rounded-[1.75rem] border border-[#e5ddcf] bg-[#fffdf8] shadow-[0_24px_70px_rgba(24,21,18,0.08)]">
      <div className="image-lift relative h-72 overflow-hidden">
        <Image src={room.image} alt={room.name} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-sm font-bold text-[#181512]">
          From {room.price}/night
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-3xl font-semibold text-[#181512]">{room.name}</h3>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#f4eadb] px-3 py-1 text-sm font-semibold text-[#8a632f]">
            <Users size={15} /> {room.occupancy}
          </span>
        </div>
        <p className="mt-4 min-h-24 leading-7 text-[#6f675d]">{room.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {room.amenities.map((amenity) => (
            <span key={amenity} className="rounded-full border border-[#e5ddcf] px-3 py-1 text-xs font-semibold text-[#6f675d]">
              {amenity}
            </span>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <ButtonLink href={bookingHref} variant="primary" className="px-3">Book Now</ButtonLink>
          <Link
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#d5c4aa] px-3 text-sm font-semibold text-[#181512] transition hover:border-[#181512]"
          >
            <MessageCircle size={17} /> WhatsApp
          </Link>
        </div>
      </div>
    </article>
  );
}
