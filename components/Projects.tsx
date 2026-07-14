import Image from "next/image";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";
import { complexes } from "@/lib/site";
import { Arrow } from "@/components/Icons";

// Разнообразные статус-бейджи для наглядности каталога (демо-данные).
const badges = [
  { text: "Идёт продажа", cls: "" },
  { text: "Скоро сдача", cls: "" },
  { text: "Последние квартиры", cls: "" },
  { text: "Дом сдан", cls: "badge--sold" },
];

export default function Projects() {
  return (
    <section className="section section--panel" id="complexes">
      <div className="container">
        <div className="head">
          <Reveal className="head__text">
            <Eyebrow>Наши проекты</Eyebrow>
            <h2 className="h2">Жилые комплексы в Череповце</h2>
            <p className="lead">
              Комплексы комфорт-класса в разных районах города. Выберите свой — и переходите к каталогу
              квартир с планировками, ценами и онлайн-бронированием.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <a className="btn btn--ghost" href="#complexes">
              Все комплексы <Arrow width={18} height={18} />
            </a>
          </Reveal>
        </div>

        <div className="projects">
          {complexes.map((c, idx) => {
            const b = badges[idx % badges.length];
            return (
              <Reveal as="article" className="card" key={c.slug} delay={idx * 80}>
                <div className="card__media">
                  <span className={`badge ${b.cls}`.trim()}>
                    <i />
                    {b.text}
                  </span>
                  <Image src={c.image} alt={`ЖК «${c.name}»`} fill sizes="(max-width:620px) 100vw, 33vw" />
                </div>
                <div className="card__body">
                  <span className="card__place">{c.tags[c.tags.length - 1]}</span>
                  <h3 className="card__title">ЖК «{c.name}»</h3>
                  <p className="card__desc">{c.desc}</p>
                  <div className="card__foot">
                    <a className="arrowlink" href="#contacts">
                      {c.cta} <Arrow width={18} height={18} />
                    </a>
                    <div className="card__meta">
                      <b>{c.metaValue}</b>
                      <span>{c.metaLabel}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
