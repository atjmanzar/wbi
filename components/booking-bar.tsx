import { CalendarDays, Search, Users } from "lucide-react";
import { bookingHref, checkInDefaults } from "@/lib/site-data";

export function BookingBar() {
  const fields = [
    { label: "Check-in", value: checkInDefaults.checkIn, type: "date", icon: CalendarDays },
    { label: "Check-out", value: checkInDefaults.checkOut, type: "date", icon: CalendarDays },
    { label: "Guests", value: "2 Guests", type: "select", options: ["1 Guest", "2 Guests", "3 Guests", "4 Guests"], icon: Users },
    { label: "Room Type", value: "Deluxe Room", type: "select", options: ["Deluxe Room", "Executive Room", "Family Suite", "Service Apartment"], icon: Search }
  ];

  return (
    <section id="booking" className="sticky top-[72px] z-40 -mt-10 px-3 md:px-0">
      <form className="section-shell glass-panel rounded-[2rem] p-3">
        <div className="grid gap-2 lg:grid-cols-[repeat(4,1fr)_auto]">
          {fields.map((field) => {
            const Icon = field.icon;
            return (
              <label key={field.label} className="rounded-3xl bg-white/70 px-4 py-3">
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9a7136]">
                  <Icon size={15} /> {field.label}
                </span>
                {field.type === "date" ? (
                  <input
                    className="mt-2 w-full bg-transparent text-base font-semibold text-[#181512] outline-none"
                    type="date"
                    defaultValue={field.value}
                    aria-label={field.label}
                  />
                ) : (
                  <select
                    className="mt-2 w-full appearance-none bg-transparent text-base font-semibold text-[#181512] outline-none"
                    defaultValue={field.value}
                    aria-label={field.label}
                  >
                    {field.options?.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                )}
              </label>
            );
          })}
          <a
            href={bookingHref}
            className="flex min-h-16 items-center justify-center gap-2 rounded-3xl bg-[#181512] px-6 text-sm font-semibold text-white transition hover:bg-[#2b251f]"
          >
            <Search size={18} /> Check Availability
          </a>
        </div>
      </form>
    </section>
  );
}
