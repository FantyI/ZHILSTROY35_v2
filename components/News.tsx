import Image from "next/image";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";
import { news } from "@/lib/site";
import { Arrow } from "@/components/Icons";

export default function News() {
  return (
    <section className="section section--panel" id="news">
      <div className="container">
        <div className="head">
          <Reveal className="head__text">
            <Eyebrow>Новости</Eyebrow>
            <h2 className="h2">Ход строительства и события</h2>
          </Reveal>
          <Reveal delay={120}>
            <a className="btn btn--ghost btn--sm" href="#news">
              Все новости <Arrow width={18} height={18} />
            </a>
          </Reveal>
        </div>

        <div className="news">
          {news.map((n, idx) => (
            <Reveal as="article" className="newscard" key={n.title} delay={idx * 80}>
              <a href="#news" className="newscard__media">
                <span className="newscard__tag">{n.tag}</span>
                <Image src={n.image} alt={n.title} fill sizes="(max-width:620px) 100vw, 33vw" />
              </a>
              <div className="newscard__body">
                <span className="newscard__date">{n.date}</span>
                <h3 className="newscard__title">{n.title}</h3>
                <a className="arrowlink" href="#news">
                  Читать <Arrow width={18} height={18} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
