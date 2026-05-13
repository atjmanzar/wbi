import { trustItems } from "@/lib/site-data";

export function TrustBar() {
  return (
    <section className="bg-[#181512] py-8 text-white">
      <div className="section-shell grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {trustItems.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <Icon size={20} className="shrink-0 text-[#d9bd8a]" />
              <span className="text-sm font-semibold text-white/86">{item.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
