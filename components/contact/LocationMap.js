import { mapsUrl } from "@/lib/site";

export default function LocationMap() {
  return (
    <div className="relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-lg bg-white shadow-xl">
      <iframe
        title="Neyveli Engineering Company Location Map"
        src="https://maps.google.com/maps?q=Seerangkuppam,+Mettukuppam,+Neyveli,+Cuddalore,+Tamil+Nadu+607802&t=&z=13&ie=UTF8&iwloc=&output=embed"
        className="h-full min-h-[280px] w-full border-0 flex-1"
        loading="lazy"
        allowFullScreen
      />
      <div className="border-t border-neutral-100 bg-white p-3 text-center">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="text-xs font-semibold text-brand hover:underline"
        >
          View on Google Maps &rarr;
        </a>
      </div>
    </div>
  );
}
