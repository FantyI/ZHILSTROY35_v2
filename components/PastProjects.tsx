"use client";

import { useRef } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";
import { pastProjects } from "@/lib/site";
import { Arrow } from "@/components/Icons";

export default function PastProjects() {
  const stripRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.7), behavior: "smooth" });
  };

  return (
    <section className="section">
      <div className="container">
        <div className="head">
          <Reveal className="head__text">
            <Eyebrow>История компании</Eyebrow>
            <h2 className="h2">Проекты прошлых лет</h2>
            <p className="lead">
              Дома, которые мы построили и сдали за годы работы в Череповце. Тысячи семей уже живут в
              наших квартирах.
            </p>
          </Reveal>
          <Reveal className="hero__arrows" delay={120}>
            <button className="nav-btn" aria-label="Прокрутить влево" onClick={() => scroll(-1)}>
              <Arrow width={20} height={20} style={{ transform: "rotate(180deg)" }} />
            </button>
            <button className="nav-btn" aria-label="Прокрутить вправо" onClick={() => scroll(1)}>
              <Arrow width={20} height={20} />
            </button>
          </Reveal>
        </div>

        <div className="past__strip" ref={stripRef}>
          {pastProjects.map((p) => (
            <div className="past__item" key={p.src}>
              <div className="past__ph">
                <span className="past__year">Сдан в {p.year}</span>
                <Image src={p.src} alt={p.name} width={480} height={360} sizes="320px" />
              </div>
              <div className="past__cap">
                <b>{p.name}</b>
                <span>Череповец · жилой дом</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
