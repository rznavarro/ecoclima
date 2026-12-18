import VaporType from "@/components/effects/VaporType";
import { PlusIcon } from "@/components/ui/Icons";
import { faq } from "@/lib/content";

export default function Faq() {
  return (
    <section id="preguntas" className="bg-surface px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <VaporType text={faq.title} className="text-3xl font-bold leading-tight sm:text-5xl" />
        <div className="mt-10 space-y-3">
          {faq.items.map((f) => (
            <details key={f.q} className="glass group rounded-2xl px-6 py-1 open:bg-glass/20">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <PlusIcon className="shrink-0 transition group-open:rotate-45" width={22} height={22} />
              </summary>
              <p className="pb-5 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
