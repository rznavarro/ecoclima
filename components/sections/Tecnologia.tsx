import Image from "next/image";
import VaporType from "@/components/effects/VaporType";
import { CheckIcon } from "@/components/ui/Icons";
import { tech } from "@/lib/content";

export default function Tecnologia() {
  return (
    <section className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-frio">Tecnología R32</p>
          <VaporType text={tech.title} className="text-3xl font-bold leading-tight sm:text-5xl" />
          <p className="mt-6 text-lg text-muted">{tech.text}</p>
          <ul className="mt-8 space-y-3">
            {tech.bullets.map((b) => (
              <li key={b} className="flex items-center gap-3 text-lg">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/20 text-primary-hover">
                  <CheckIcon width={18} height={18} />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="glass relative aspect-[4/3] overflow-hidden rounded-3xl p-2">
          <div className="relative h-full w-full overflow-hidden rounded-[1.25rem]">
            <Image
              src="/trabajos/trabajo-3.jpg"
              alt="Unidad exterior de climatización instalada en el techo de una casa en Chiloé"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
