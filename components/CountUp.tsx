"use client";

import { useRef } from "react";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";

type Props = { to: number; prefix?: string; suffix?: string; duration?: number };

// Счётчик, «докручивающийся» при попадании в область видимости.
// Без GSAP/rAF — на таймере: всегда доходит до финального значения.
export default function CountUp({ to, prefix = "", suffix = "", duration = 1.6 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const setText = (v: number) => (el.textContent = `${prefix}${v}${suffix}`);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(to);
      return;
    }

    setText(0);
    let timer: ReturnType<typeof setInterval> | null = null;

    const run = () => {
      const steps = 40;
      const stepMs = Math.max(16, (duration * 1000) / steps);
      let i = 0;
      timer = setInterval(() => {
        i += 1;
        // ease-out
        const p = 1 - Math.pow(1 - i / steps, 3);
        setText(Math.round(to * p));
        if (i >= steps) {
          setText(to);
          if (timer) clearInterval(timer);
          timer = null;
        }
      }, stepMs);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);

  return (
    <span ref={ref}>
      {prefix}
      {to}
      {suffix}
    </span>
  );
}
