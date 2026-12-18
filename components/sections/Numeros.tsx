import SpeedCounter from "@/components/effects/SpeedCounter";
import VaporType from "@/components/effects/VaporType";
import { numbers } from "@/lib/content";

export default function Numeros() {
  return (
    <section className="bg-surface px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <VaporType text={numbers.title} className="max-w-2xl text-3xl font-bold leading-tight sm:text-5xl" />
        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {numbers.items.map((n, i) => (
            <div key={n.label} className="border-l-2 border-glass/50 pl-5">
              <dd className="font-display text-5xl font-bold sm:text-6xl">
                <SpeedCounter to={n.to} prefix={n.prefix} delay={i * 0.12} />
              </dd>
              <dt className="mt-2 text-muted">{n.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
