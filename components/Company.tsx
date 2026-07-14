import Reveal from "./Reveal";
import CountUp from "@/components/CountUp";
import Eyebrow from "./Eyebrow";
import { company } from "@/lib/site";
import { Arrow } from "@/components/Icons";
import CompanyMedia from "@/components/CompanyMedia";

export default function Company() {
  return (
    <section className="section" id="about">
      <div className="container company">
        <Reveal>
          <CompanyMedia />
        </Reveal>

        <Reveal className="company__text" delay={120}>
          <Eyebrow>О компании</Eyebrow>
          <h2 className="h2">Один из крупнейших застройщиков города</h2>
          <p>
            <strong>ЖИЛСТРОЙ35</strong> работает в Череповце с {company.since} года. Мы строим дома,
            опираясь на современные архитектурно-строительные решения и единые внутренние стандарты,
            соблюдаем заявленные качество и сроки строительства.
          </p>
          <p>
            Наши проекты отличаются проработанной инфраструктурой, лаконичной архитектурой и
            насыщенными дворами с ландшафтным дизайном.
          </p>

          <div className="stats">
            <div className="stat">
              <b>
                <CountUp to={4} />
              </b>
              <span>жилых комплекса в работе</span>
            </div>
            <div className="stat">
              <b>
                <CountUp to={1500} suffix="+" />
              </b>
              <span>семей в нашем сообществе</span>
            </div>
            <div className="stat">
              <b>
                <CountUp to={100} suffix="%" />
              </b>
              <span>кирпичные дома комфорт-класса</span>
            </div>
            <div className="stat">
              <b>214-ФЗ</b>
              <span>работаем по эскроу-счетам</span>
            </div>
          </div>

          <div className="company__actions">
            <a className="btn btn--primary" href="#subscribe">
              Связаться с нами <Arrow width={18} height={18} />
            </a>
            <a className="btn btn--ghost" href="#contacts">
              Документы
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
