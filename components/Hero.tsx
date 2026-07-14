"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { company, complexes } from "@/lib/site";
import { Arrow, Refresh } from "@/components/Icons";
import RangeSlider from "@/components/RangeSlider";

const rooms = ["Студия", "1", "2", "3", "4+"];
const pad = (n: number) => String(n).padStart(2, "0");

const PRICE_MIN = 2;
const PRICE_MAX = 12;
const AREA_MIN = 20;
const AREA_MAX = 120;

// Русское склонение: plural(5, "квартира","квартиры","квартир") → "квартир".
function plural(n: number, one: string, few: string, many: string) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
  return many;
}

// Демо-счётчик доступных квартир — реагирует на фильтры, чтобы подбор
// ощущался «живым». Реальные данные придут из каталога.
function estimateCount(room: string, complex: string, price: [number, number], area: [number, number]) {
  let n = 128;
  if (room === "Студия") n = 22;
  else if (room === "1") n = 41;
  else if (room === "2") n = 47;
  else if (room === "3") n = 26;
  else if (room === "4+") n = 9;
  if (complex) n = Math.max(3, Math.round(n * 0.4));
  const priceSpan = (price[1] - price[0]) / (PRICE_MAX - PRICE_MIN);
  const areaSpan = (area[1] - area[0]) / (AREA_MAX - AREA_MIN);
  n = Math.max(2, Math.round(n * (0.35 + 0.65 * priceSpan) * (0.4 + 0.6 * areaSpan)));
  return n;
}

export default function Hero() {
  const slides = complexes;
  const [i, setI] = useState(0);
  const [room, setRoom] = useState("2");
  const [complex, setComplex] = useState("");
  const [price, setPrice] = useState<[number, number]>([3, 8]);
  const [area, setArea] = useState<[number, number]>([25, 90]);
  const mediaRef = useRef<HTMLDivElement>(null);

  const count = estimateCount(room, complex, price, area);

  const go = useCallback(
    (dir: number) => setI((v) => (v + dir + slides.length) % slides.length),
    [slides.length],
  );

  const reset = () => {
    setRoom("2");
    setComplex("");
    setPrice([3, 8]);
    setArea([25, 90]);
  };

  // Параллакс фона: при скролле изображение смещается медленнее контента
  // (≈30%), создавая ощущение глубины. rAF-троттлинг, уважает reduce-motion.
  useEffect(() => {
    const el = mediaRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        if (y < window.innerHeight * 1.2) {
          el.style.transform = `translate3d(0, ${y * 0.3}px, 0)`;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const active = slides[i];

  return (
    <section className="hero" id="top">
      <div className="hero__stage">
        <div className="hero__media" ref={mediaRef}>
          {slides.map((s, idx) => (
            <div key={s.slug} className={`hero__slide${idx === i ? " is-active" : ""}`} aria-hidden={idx !== i}>
              <Image src={s.image} alt={`ЖК «${s.name}»`} fill priority={idx === 0} sizes="100vw" />
            </div>
          ))}
          <div className="hero__scrim" />
        </div>

        <div className="container hero__inner">
          {/* key меняется со слайдом — интро-анимация проигрывается заново */}
          <div className="hero__content" key={active.slug}>
            <span className="hero__eyebrow">
              <i />
              {company.city} · застройщик с {company.since}
            </span>
            <h1 className="hero__title">
              ЖК <em>«{active.name}»</em>
            </h1>
            <p className="hero__sub">{active.desc}</p>
            <div className="hero__cta">
              <a className="btn btn--primary" href="#complexes">
                Выбрать квартиру
              </a>
              <a className="btn btn--ondark" href="#complexes">
                О проекте <Arrow width={18} height={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="hero__controls">
          <div className="hero__count">
            <b>{pad(i + 1)}</b> <span>/ {pad(slides.length)}</span>
          </div>
          <div className="hero__arrows">
            <button className="nav-btn nav-btn--dark" aria-label="Предыдущий проект" onClick={() => go(-1)}>
              <Arrow width={20} height={20} style={{ transform: "rotate(180deg)" }} />
            </button>
            <button className="nav-btn nav-btn--dark" aria-label="Следующий проект" onClick={() => go(1)}>
              <Arrow width={20} height={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Панель подбора квартиры */}
      <div className="container finder-wrap">
        <form className="finder" onSubmit={(e) => e.preventDefault()}>
          <div className="finder__head">
            <h2>Подберите квартиру</h2>
            <p>
              Сейчас в продаже <b>{count}</b> {plural(count, "квартира", "квартиры", "квартир")}{" "}
              {complex ? "в выбранном ЖК" : "в 4 жилых комплексах"}
            </p>
          </div>

          <div className="finder__grid">
            <div className="field field--rooms">
              <span className="field__label">Комнатность</span>
              <div className="chips">
                {rooms.map((r) => (
                  <button type="button" key={r} className={room === r ? "is-active" : ""} onClick={() => setRoom(r)}>
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <label className="field">
              <span className="field__label">Жилой комплекс</span>
              <select className="select" value={complex} onChange={(e) => setComplex(e.target.value)}>
                <option value="">Любой</option>
                {complexes.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>

            <div className="field">
              <span className="field__label">
                Цена, млн ₽
                <span className="field__val">
                  {price[0]}–{price[1]}
                </span>
              </span>
              <RangeSlider min={PRICE_MIN} max={PRICE_MAX} step={0.5} value={price} onChange={setPrice} />
            </div>

            <div className="field">
              <span className="field__label">
                Площадь, м²
                <span className="field__val">
                  {area[0]}–{area[1]}
                </span>
              </span>
              <RangeSlider min={AREA_MIN} max={AREA_MAX} step={5} value={area} onChange={setArea} />
            </div>
          </div>

          <div className="finder__foot">
            <button type="button" className="finder__reset" onClick={reset}>
              <Refresh width={16} height={16} /> Сбросить фильтры
            </button>
            <a className="btn btn--primary btn--lg" href="#complexes">
              Показать {count} {plural(count, "квартиру", "квартиры", "квартир")} <Arrow width={18} height={18} />
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
