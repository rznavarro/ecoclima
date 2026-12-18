"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// WebGL solo en el navegador, sin bloquear el primer pintado.
const Aurora = dynamic(() => import("@/components/ui/Aurora"), { ssr: false });

type Props = {
  /** Opacidad total del haz (0 a 1) */
  intensity?: number;
  className?: string;
};

/**
 * Aurora Beam: haz de aurora diagonal en verde #43986e y cian.
 * Basado en Aurora (React Bits, gratis) con una máscara angular.
 * Si el usuario prefiere menos movimiento, se muestra un degradado estático.
 */
export default function AuroraBeam({ intensity = 1, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const mask = "linear-gradient(115deg, transparent 0%, #000 28%, #000 62%, transparent 92%)";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ opacity: intensity, WebkitMaskImage: mask, maskImage: mask }}
    >
      {reduce ? (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 60% 8%, rgba(67,152,110,0.55), transparent 70%), radial-gradient(40% 40% at 30% 0%, rgba(127,211,230,0.3), transparent 70%)",
          }}
        />
      ) : (
        <Aurora
          colorStops={["#1E5A43", "#43986e", "#7FD3E6"]}
          amplitude={1}
          blend={0.5}
          speed={0.6}
          height={0.7}
          glow={0.7}
          mouseInteraction={false}
          paused={!visible}
          dpr={1.25}
        />
      )}
    </div>
  );
}
