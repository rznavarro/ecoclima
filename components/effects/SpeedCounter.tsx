"use client";

import CountUp from "@/components/ui/CountUp";

type Props = {
  to: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  delay?: number;
};

/**
 * Speeding Text: números que ruedan con desenfoque de velocidad.
 * Usa el modo "roll" de CountUp (React Bits, gratis), que desenfoca cada
 * dígito según la velocidad a la que gira y frena al llegar.
 */
export default function SpeedCounter({ to, prefix = "", suffix = "", className = "", delay = 0 }: Props) {
  return (
    <CountUp
      to={to}
      from={0}
      mode="roll"
      easing="expo"
      duration={1.8}
      delay={delay}
      separator="."
      prefix={prefix}
      suffix={suffix}
      className={className}
    />
  );
}
