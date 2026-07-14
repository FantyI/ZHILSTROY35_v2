"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import CountUp from "@/components/CountUp";
import { company } from "@/lib/site";

// Кратность увеличения «лупы».
const ZOOM = 2.4;

// Фото компании с увеличительным стеклом, следующим за курсором.
// Вместо статичного блока с кирпичами — интерактивная лупа: наводясь на любую
// часть фото, видим её увеличенный фрагмент в кружке рядом с курсором.
export default function CompanyMedia() {
  const years = new Date().getFullYear() - company.since;
  const photoRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLImageElement>(null);
  const raf = useRef(0);
  const [on, setOn] = useState(false);

  const move = (e: React.MouseEvent) => {
    const wrap = photoRef.current;
    const lens = lensRef.current;
    const img = zoomRef.current;
    if (!wrap || !lens || !img) return;
    const rect = wrap.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      const L = lens.offsetWidth;
      // Лупа центрируется на курсоре (её центрирование задаёт CSS-transform).
      lens.style.left = `${x}px`;
      lens.style.top = `${y}px`;
      // Увеличенная копия фото повторяет object-fit:cover основного снимка,
      // т.к. её бокс — тот же кадр, масштабированный в ZOOM раз.
      img.style.width = `${rect.width * ZOOM}px`;
      img.style.height = `${rect.height * ZOOM}px`;
      // Сдвигаем копию так, чтобы точка под курсором оказалась в центре кружка.
      img.style.left = `${L / 2 - x * ZOOM}px`;
      img.style.top = `${L / 2 - y * ZOOM}px`;
    });
  };

  useEffect(() => () => {
    if (raf.current) cancelAnimationFrame(raf.current);
  }, []);

  return (
    <div className="company__media">
      <div
        className="company__photo"
        ref={photoRef}
        onMouseEnter={() => setOn(true)}
        onMouseLeave={() => setOn(false)}
        onMouseMove={move}
      >
        <Image src="/images/about.jpg" alt="Строительство домов ЖИЛСТРОЙ35" width={1000} height={1250} />

        <div ref={lensRef} className={`company__loupe${on ? " is-on" : ""}`} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={zoomRef} src="/images/about.jpg" alt="" draggable={false} />
        </div>
      </div>

      <div className="company__badge">
        <b>
          <CountUp to={years} suffix="+" />
        </b>
        <span>лет в Череповце</span>
      </div>
    </div>
  );
}
