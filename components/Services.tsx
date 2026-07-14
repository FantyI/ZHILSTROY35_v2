"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";
import { services } from "@/lib/site";
import { Mortgage, Swap, Calendar, Bookmark, Arrow } from "@/components/Icons";

const iconMap: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  mortgage: Mortgage,
  swap: Swap,
  calendar: Calendar,
  bookmark: Bookmark,
};

// Тематическая картинка, всплывающая у курсора при наведении на карточку
// сервиса. Фото подобраны под смысл каждой услуги (лежат в /public/services).
const peekImages: Record<string, string> = {
  mortgage: "/services/mortgage.jpg", // ключи от квартиры — ипотека
  swap: "/services/tradein.jpg", // обмен ключами — trade-in
  calendar: "/services/installment.jpg", // монеты/расчёт — рассрочка
  bookmark: "/services/booking.jpg", // бронирование онлайн
};

export default function Services() {
  const peekRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 }); // куда стремимся (позиция курсора)
  const pos = useRef({ x: 0, y: 0 }); // где «шторка» сейчас
  const raf = useRef(0);
  const seen = useRef(false); // курсор уже входил в блок в этой сессии наведения
  const [src, setSrc] = useState("");
  const [on, setOn] = useState(false);

  // Каждый кадр смещаем картинку на долю пути к курсору (lerp) — получается
  // мягкое «догоняющее» движение, а не жёсткая привязка к координатам мыши.
  const loop = () => {
    pos.current.x += (target.current.x - pos.current.x) * 0.16;
    pos.current.y += (target.current.y - pos.current.y) * 0.16;
    const el = peekRef.current;
    if (el) {
      el.style.left = `${pos.current.x}px`;
      el.style.top = `${pos.current.y}px`;
    }
    raf.current = requestAnimationFrame(loop);
  };

  const start = () => {
    if (!raf.current) raf.current = requestAnimationFrame(loop);
  };

  const move = (e: React.MouseEvent) => {
    target.current.x = e.clientX;
    target.current.y = e.clientY;
    if (!seen.current) {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      seen.current = true;
    }
    start();
  };

  // Наведение на конкретную карточку — только меняем картинку и показываем.
  const pick = (icon: string, e: React.MouseEvent) => {
    if (!seen.current) {
      target.current = { x: e.clientX, y: e.clientY };
      pos.current = { x: e.clientX, y: e.clientY };
      seen.current = true;
    }
    setSrc(peekImages[icon] ?? "");
    setOn(true);
    start();
  };

  // Уход курсора со всего блока сервисов — прячем и гасим цикл.
  const leaveArea = () => {
    setOn(false);
    if (raf.current) {
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    }
    seen.current = false;
  };

  useEffect(() => () => {
    if (raf.current) cancelAnimationFrame(raf.current);
  }, []);

  return (
    <section className="section section--panel" id="mortgage">
      <div className="container">
        <Reveal className="head">
          <div className="head__text">
            <Eyebrow>Сервисы</Eyebrow>
            <h2 className="h2">Поможем с покупкой на каждом шаге</h2>
            <p className="lead">
              Ипотека, обмен старой квартиры, рассрочка и бронирование — всё, чтобы купить жильё было
              просто и выгодно.
            </p>
          </div>
        </Reveal>

        <div className="services" onMouseMove={move} onMouseLeave={leaveArea}>
          {services.map((s, idx) => {
            const Icon = iconMap[s.icon] ?? Mortgage;
            return (
              <Reveal
                className="service"
                key={s.title}
                delay={idx * 80}
                onMouseEnter={(e) => pick(s.icon, e)}
              >
                <span className="service__num">{String(idx + 1).padStart(2, "0")}</span>
                <span className="service__icon">
                  <Icon width={30} height={30} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a className="btn btn--ghost btn--sm" href="#subscribe">
                  Подробнее <Arrow width={16} height={16} />
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Плавающая картинка-«подсказка», плавно следующая за курсором */}
      <div ref={peekRef} className={`service-peek${on && src ? " is-on" : ""}`} aria-hidden="true">
        {src && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="" draggable={false} />
        )}
      </div>
    </section>
  );
}
