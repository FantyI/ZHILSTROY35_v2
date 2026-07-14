"use client";

import { useRef, type ElementType, type MouseEventHandler, type ReactNode } from "react";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";

type Props = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  id?: string;
  onMouseEnter?: MouseEventHandler;
  onMouseLeave?: MouseEventHandler;
  onMouseMove?: MouseEventHandler;
};

// Появление при скролле — CSS + IntersectionObserver, без GSAP.
// ВАЖНО: содержимое обязано стать видимым при любых обстоятельствах
// (IO не сработал / не поддержан / отложен) — иначе блок «пропадает».
// Поэтому: мгновенная проверка вьюпорта при монтировании + страховочный таймер.
export default function Reveal({
  children,
  className = "",
  as,
  delay = 0,
  id,
  onMouseEnter,
  onMouseLeave,
  onMouseMove,
}: Props) {
  const Tag: ElementType = as ?? "div";
  const ref = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => el.classList.add("is-in");

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      show();
      return;
    }

    if (delay) el.style.transitionDelay = `${delay}ms`;

    // Уже в зоне видимости на момент загрузки — показываем сразу (с переходом).
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
      requestAnimationFrame(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          show();
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);

    // Страховка: если по какой-то причине IO не доставит колбэк — показать всё равно.
    const failsafe = window.setTimeout(show, 2500);

    return () => {
      io.disconnect();
      window.clearTimeout(failsafe);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      id={id}
      className={`reveal ${className}`.trim()}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseMove={onMouseMove}
    >
      {children}
    </Tag>
  );
}
