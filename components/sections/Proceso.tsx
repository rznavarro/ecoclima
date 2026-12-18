import VaporType from "@/components/effects/VaporType";
import { process } from "@/lib/content";

export default function Proceso() {
  return (
    <section className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-frio">Cómo trabajamos</p>
        <VaporType text={process.title} className="max-w-3xl text-3xl font-bold leading-tight sm:text-5xl" />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <span aria-hidden="true" className="absolute left-[22px] top-6 hidden h-px w-[calc(100%-44px)] bg-gradient-to-r from-primary/60 via-frio/40 to-primary/60 md:block" />
          {process.steps.map((s, i) => (
            <li key={s.title} className="relative md:pt-0">
              <span className="relative z-10 mb-5 grid h-11 w-11 place-items-center rounded-full border border-primary bg-bg font-display text-lg font-bold text-primary-hover">
                {i + 1}
              </span>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
