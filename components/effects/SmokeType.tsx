"use client";

import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

type Props = {
  text: string;
  /** Fragmento del texto que se pinta con degradado verde → cian */
  highlight?: string;
  className?: string;
  as?: "h1" | "h2";
};

function mix(a: [number, number, number], b: [number, number, number], t: number) {
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * t));
  return `rgb(${c[0]} ${c[1]} ${c[2]})`;
}

const FROM: [number, number, number] = [134, 226, 177]; // menta clara, legible sobre el verde #43986e
const TO: [number, number, number] = [127, 211, 230]; // #7FD3E6

/**
 * Smoke Type: cada letra se condensa desde el humo (blur + turbulencia SVG).
 * Código propio, inspirado en el efecto "Smoke Type" de React Bits Pro.
 */
export default function SmokeType({ text, highlight, className = "", as = "h1" }: Props) {
  const Tag = as;
  const ref = useRef<HTMLElement>(null);
  const filterId = useId().replace(/:/g, "");
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [smoking, setSmoking] = useState(true);

  const start = highlight ? text.indexOf(highlight) : -1;
  const end = start >= 0 && highlight ? start + highlight.length : -1;

  useEffect(() => {
    if (reduce || !inView) return;
    const controls = animate(46, 0, {
      duration: 1.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => dispRef.current?.setAttribute("scale", String(v)),
      onComplete: () => setSmoking(false),
    });
    return () => controls.stop();
  }, [inView, reduce]);

  const words = text.split(" ");
  const starts = words.reduce<number[]>((acc, w, i) => {
    acc.push(i === 0 ? 0 : acc[i - 1] + words[i - 1].length + 1);
    return acc;
  }, []);

  return (
    <Tag
      ref={ref as React.RefObject<HTMLHeadingElement>}
      aria-label={text}
      className={className}
      style={smoking && !reduce ? { filter: `url(#${filterId})` } : undefined}
    >
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <filter id={filterId} x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap ref={dispRef} in="SourceGraphic" in2="noise" scale="46" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      {words.map((word, w) => {
        const wordStart = starts[w];
        return (
          <span key={w} aria-hidden="true" className="inline-block whitespace-nowrap">
            {word.split("").map((ch, i) => {
              const pos = wordStart + i;
              const inHighlight = pos >= start && pos < end;
              const color = inHighlight ? mix(FROM, TO, (pos - start) / Math.max(1, end - start - 1)) : undefined;
              const delay = pos * 0.035;
              return (
                <motion.span
                  key={i}
                  className="inline-block"
                  style={color ? { color } : undefined}
                  initial={reduce ? false : { opacity: 0, y: 12, scale: 1.08, filter: "blur(14px)" }}
                  animate={
                    inView || reduce
                      ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
                      : undefined
                  }
                  transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ch}
                </motion.span>
              );
            })}
            {w < words.length - 1 ? "\u00A0" : null}
          </span>
        );
      })}
    </Tag>
  );
}
