import VaporType from "@/components/effects/VaporType";
import { iconMap } from "@/components/ui/Icons";
import { guarantees } from "@/lib/content";

export default function Garantias() {
  return (
    <section id="garantia" className="bg-surface px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-frio">Garantía</p>
        <VaporType text={guarantees.title} className="text-3xl font-bold leading-tight sm:text-5xl" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {guarantees.items.map((g) => {
            const Icon = iconMap[g.icon as keyof typeof iconMap];
            return (
              <li key={g.title} className="glass rounded-3xl p-6">
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-primary/20 text-primary-hover">
                  <Icon width={26} height={26} />
                </span>
                <h3 className="text-xl font-semibold">{g.title}</h3>
                <p className="mt-2 text-muted">{g.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
