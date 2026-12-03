import SectionHeading from "@/components/ui/SectionHeading";
import { corporateProfile, machineryList } from "@/lib/data/about";

export default function CompanyProfile() {
  return (
    <section className="bg-white py-12">
      <div className="section-container space-y-12">
        {/* Statutory & Corporate Profile */}
        <div>
          <SectionHeading
            title="Corporate Profile & Registrations"
            subtitle="Statutory compliance and registered office details"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {corporateProfile.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-neutral-200 bg-[#fdf7f3] p-4 shadow-sm"
              >
                <p className="text-[11px] font-bold uppercase tracking-wide text-brand">
                  {item.label}
                </p>
                <p className="mt-1 break-words text-xs font-semibold text-neutral-800 sm:text-sm">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Shop Infrastructure & Machinery */}
        <div>
          <SectionHeading
            title="Shop Infrastructure & Facilities"
            subtitle="In-house cranes, welding, cutting, drilling and safety equipment"
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {machineryList.map((group) => (
              <div
                key={group.category}
                className="rounded-lg bg-[#fdf7f3] p-5 shadow-sm ring-1 ring-black/5"
              >
                <h3 className="text-sm font-bold uppercase text-maroon">{group.category}</h3>
                <ul className="mt-3 space-y-2 text-xs text-neutral-700">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
