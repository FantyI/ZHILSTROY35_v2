import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";
import { company } from "@/lib/site";
import { Phone, Pin, Clock, Vk, Arrow } from "@/components/Icons";

// Блок контактов — только информация (телефоны, адрес, часы, соцсети).
// Форма заявки вынесена в секцию «Обратный звонок» ниже, чтобы не дублировать
// одно и то же поле дважды на странице.
export default function Contacts() {
  return (
    <section className="section" id="contacts">
      <div className="container">
        <div className="head">
          <Reveal className="head__text">
            <Eyebrow>Контакты</Eyebrow>
            <h2 className="h2">Приезжайте в офис продаж</h2>
            <p className="lead">
              Ответим на вопросы, покажем планировки и поможем подобрать квартиру. Ждём вас в будни и
              в субботу.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <a className="btn btn--primary" href={`tel:${company.phones[0].tel}`}>
              Позвонить <Arrow width={18} height={18} />
            </a>
          </Reveal>
        </div>

        <div className="contacts-grid">
          <Reveal className="contact-card">
            <span className="contact-card__icon">
              <Phone width={24} height={24} />
            </span>
            <span className="contact-card__label">Телефоны</span>
            <div>
              {company.phones.map((p) => (
                <span className="contact-card__value" key={p.tel}>
                  <a href={`tel:${p.tel}`}>{p.display}</a>
                  <small>{p.label}</small>
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="contact-card" delay={80}>
            <span className="contact-card__icon">
              <Pin width={24} height={24} />
            </span>
            <span className="contact-card__label">Отдел продаж</span>
            <span className="contact-card__value">{company.address}</span>
          </Reveal>

          <Reveal className="contact-card" delay={160}>
            <span className="contact-card__icon">
              <Clock width={24} height={24} />
            </span>
            <span className="contact-card__label">Часы работы</span>
            <span className="contact-card__value">{company.hours}</span>
          </Reveal>

          <Reveal className="contact-card" delay={240}>
            <span className="contact-card__icon">
              <Vk width={24} height={24} />
            </span>
            <span className="contact-card__label">Мы в соцсетях</span>
            <span className="contact-card__value">
              <a href={company.vk} target="_blank" rel="noreferrer">
                ВКонтакте
              </a>
              <small>Новости и ход строительства</small>
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
