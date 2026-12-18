"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

type Props = {
  text: string;
  className?: string;
  as?: "h2" | "h3" | "p";
};

/**
 * Vapor Type: las palabras suben y se condensan desde el vapor (blur → nítido).
 * Código propio, más liviano que Smoke Type.
 */
export default function VaporType({ text, className = "", as = "h2" }: Props) {
  const Tag = as;
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();

  return (
    <Tag ref={ref as React.RefObject<HTMLHeadingElement>} aria-label={text} className={className}>
      {text.split(" ").map((word, i, arr) => (
        <span key={i} aria-hidden="true" className="inline-block">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={inView || reduce ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
            transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
          {i < arr.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </Tag>
  );
}
