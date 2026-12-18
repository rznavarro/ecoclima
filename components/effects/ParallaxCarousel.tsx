"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export type Slide = { src: string; caption: string; position?: string };

/**
 * Parallax Carousel: carrusel arrastrable; la foto se desplaza dentro de su
 * marco según su posición, lo que da profundidad. Hecho con Embla (MIT).
 */
export default function ParallaxCarousel({ slides }: { slides: Slide[] }) {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "center", dragFree: false });
  const [offsets, setOffsets] = useState<number[]>(() => slides.map(() => 0));
  const [selected, setSelected] = useState(0);

  const onScroll = useCallback(() => {
    if (!embla) return;
    const progress = embla.scrollProgress();
    const snaps = embla.scrollSnapList();
    const next = snaps.map((snap) => {
      let diff = snap - progress;
      if (embla.internalEngine().options.loop) {
        // distancia más corta considerando el bucle
        if (diff > 0.5) diff -= 1;
        if (diff < -0.5) diff += 1;
      }
      return diff * snaps.length * -12; // ±12 % de desplazamiento
    });
    setOffsets(next);
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    const raf = requestAnimationFrame(() => {
      onScroll();
      onSelect();
    });
    embla.on("scroll", onScroll).on("reInit", onScroll).on("select", onSelect);
    return () => {
      cancelAnimationFrame(raf);
      embla.off("scroll", onScroll).off("reInit", onScroll).off("select", onSelect);
    };
  }, [embla, onScroll]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef} role="region" aria-roledescription="carrusel" aria-label="Trabajos realizados">
        <div className="flex touch-pan-y">
          {slides.map((s, i) => (
            <div
              key={s.src}
              className="min-w-0 flex-[0_0_88%] px-2 sm:flex-[0_0_80%] sm:px-3"
              role="group"
              aria-roledescription="diapositiva"
              aria-label={`${i + 1} de ${slides.length}`}
            >
              <figure className="glass relative aspect-[4/3] overflow-hidden rounded-3xl">
                <div
                  className="absolute -inset-[14%] will-change-transform"
                  style={{ transform: `translate3d(${offsets[i] ?? 0}%, 0, 0)` }}
                >
                  <Image
                    src={s.src}
                    alt={s.caption}
                    fill
                    sizes="(min-width: 640px) 80vw, 88vw"
                    className="select-none object-cover"
                    style={{ objectPosition: s.position ?? "50% 50%" }}
                    draggable={false}
                    priority={i === 0}
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-16">
                  <figcaption className="font-medium text-text">{s.caption}</figcaption>
                </div>
              </figure>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="font-display text-sm tabular-nums text-muted" aria-live="polite">
          <span className="text-text">{pad(selected + 1)}</span> / {pad(slides.length)}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => embla?.scrollPrev()}
            aria-label="Foto anterior"
            className="glass grid h-11 w-11 place-items-center rounded-full transition hover:bg-glass/30"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button
            type="button"
            onClick={() => embla?.scrollNext()}
            aria-label="Foto siguiente"
            className="glass grid h-11 w-11 place-items-center rounded-full transition hover:bg-glass/30"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
