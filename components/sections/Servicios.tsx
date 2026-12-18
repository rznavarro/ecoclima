import SpectralTiles from "@/components/effects/SpectralTiles";
import VaporType from "@/components/effects/VaporType";
import { ArrowIcon } from "@/components/ui/Icons";
import { services } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

export default function Servicios() {
  return (
    <section id="servicios" className="relative isolate overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <SpectralTiles className="-z-10" />
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-frio">Servicios</p>
        <VaporType text={services.title} className="max-w-3xl text-3xl font-bold leading-tight sm:text-5xl" />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2">
          {services.items.map((s) => (
            <li key={s.title} className="glass group relative flex flex-col rounded-3xl p-7 transition hover:-translate-y-1 hover:bg-glass/20">
              <span
                className={`mb-5 inline-flex w-fit rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                  s.tone === "calido"
                    ? "border-calido/40 bg-calido/10 text-calido"
                    : "border-frio/40 bg-frio/10 text-frio"
                }`}
              >
                {s.tag}
              </span>
              <h3 className="text-2xl font-semibold">{s.title}</h3>
              <p className="mt-3 flex-1 text-muted">{s.text}</p>
              <a
                href={whatsappLink(s.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-primary-hover transition group-hover:gap-3"
              >
                {services.cardCta} <ArrowIcon width={18} height={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
