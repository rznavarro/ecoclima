import ParallaxCarousel from "@/components/effects/ParallaxCarousel";
import VaporType from "@/components/effects/VaporType";
import { works } from "@/lib/content";

export default function Trabajos() {
  return (
    <section id="trabajos" className="overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-frio">Trabajos realizados</p>
        <VaporType text={works.title} className="text-3xl font-bold leading-tight sm:text-5xl" />
        <p className="mt-5 max-w-xl text-lg text-muted">{works.text}</p>
        <div className="mt-12 -mx-5 sm:-mx-8">
          <ParallaxCarousel slides={works.slides} />
        </div>
      </div>
    </section>
  );
}
