import Link from "next/link";
import { Check } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { strengths, stats } from "@/lib/data/about";

export default function AboutPreview() {
  return (
    <section className="bg-white">
      <div className="section-container grid items-center gap-10 py-14 lg:grid-cols-2">
        <div className="relative">
          <Photo
            src="/img/about.jpg"
            alt="Crane lifting steel on a construction site"
            className="h-72 w-full rounded-lg shadow-lg sm:h-96"
          />
          <div className="bg-brand-gradient absolute -bottom-4 right-3 rounded-lg px-5 py-3 text-center text-white shadow-xl sm:-bottom-5 sm:right-4 sm:px-6 sm:py-4">
            <div className="text-2xl font-extrabold sm:text-3xl">{stats[0].value}</div>
            <div className="text-[11px]">Years of Experience</div>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase text-brand">Who We Are</p>
          <h2 className="mt-2 text-2xl font-extrabold uppercase leading-tight text-maroon">
            Obsessed by Quality. Driven by Commitment.
          </h2>
          <p className="mt-4 text-xs leading-relaxed text-neutral-700 sm:text-sm">
            Established in October 2010, Neyveli Engineering Company is a trusted contractor for
            structural fabrication, heavy equipment erection, conveyor gantries, ash handling
            systems and annual plant maintenance across Tamil Nadu and India.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {strengths.map((s) => (
              <li key={s} className="flex items-center gap-3 text-xs font-medium">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Check size={12} strokeWidth={3} />
                </span>
                {s}
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="mt-7 inline-block rounded bg-brand px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-dark"
          >
            Learn More About Us
          </Link>
        </div>
      </div>
    </section>
  );
}
