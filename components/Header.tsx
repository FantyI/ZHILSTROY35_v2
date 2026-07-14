"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { company, navLinks } from "@/lib/site";
import { Close } from "@/components/Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  // Свайп-закрытие меню (шторка выезжает справа → закрываем движением вправо).
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const axisRef = useRef<null | "h" | "v">(null);
  // Актуальное смещение держим в ref: onTouchEnd не должен зависеть от того,
  // успел ли примениться setDrag (иначе решение читается из устаревшего замыкания).
  const dragRef = useRef(0);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    startRef.current = { x: t.clientX, y: t.clientY };
    axisRef.current = null;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (!startRef.current) return;
    const t = e.touches[0];
    const dx = t.clientX - startRef.current.x;
    const dy = t.clientY - startRef.current.y;
    if (!axisRef.current && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      axisRef.current = Math.abs(dx) > Math.abs(dy) ? "h" : "v";
    }
    if (axisRef.current === "h") {
      const d = Math.max(0, dx); // тянем только вправо (в сторону закрытия)
      dragRef.current = d;
      setDragging(true);
      setDrag(d);
    }
  };
  const onTouchEnd = () => {
    if (axisRef.current === "h" && dragRef.current > 80) setOpen(false);
    dragRef.current = 0;
    setDragging(false);
    setDrag(0);
    startRef.current = null;
    axisRef.current = null;
  };

  useEffect(() => {
    // Фон шапки завязан на позицию скролла НЕПРЕРЫВНО, а не на порог: подложка
    // проявляется монотонно с первого же пикселя прокрутки и успевает стать
    // непрозрачной раньше, чем под шапку уезжает тёмный герой. Порог + fade по
    // времени давал провал, где фон уже пропал, а «стекло» ещё не проявилось.
    const RAMP = 44; // px прокрутки до полной непрозрачности подложки
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const op = Math.min(1, Math.max(0, window.scrollY / RAMP));
        headerRef.current?.style.setProperty("--hbg", op.toFixed(3));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="header" ref={headerRef}>
        <div className="container header__inner">
          <a href="#top" className="logo" aria-label="ЖИЛСТРОЙ35 — на главную">
            <Image src="/images/logo-full.png" alt="ЖИЛСТРОЙ35" width={640} height={280} priority />
          </a>

          <nav className="nav" aria-label="Основная навигация">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <a className="header__phone" href={`tel:${company.phones[0].tel}`}>
              <b>{company.phones[0].display}</b>
              <span>{company.phones[0].label}</span>
            </a>
            <a className="btn btn--primary btn--sm" href="#subscribe">
              Оставить заявку
            </a>
            <button
              className={`burger${open ? " is-open" : ""}`}
              aria-label="Меню"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`scrim${open ? " is-open" : ""}`} onClick={() => setOpen(false)} />
      <aside
        className={`mobile${open ? " is-open" : ""}`}
        style={{
          transform: drag ? `translateX(${drag}px)` : undefined,
          transition: dragging ? "none" : undefined,
        }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <button className="mobile__close" aria-label="Закрыть меню" onClick={() => setOpen(false)}>
          <Close width={22} height={22} />
        </button>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a className="btn btn--primary" href="#subscribe" onClick={() => setOpen(false)}>
          Оставить заявку
        </a>
        <a className="btn btn--ghost" href={`tel:${company.phones[0].tel}`}>
          {company.phones[0].display}
        </a>
      </aside>
    </>
  );
}
