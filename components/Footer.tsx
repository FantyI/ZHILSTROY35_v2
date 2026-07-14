import Image from "next/image";
import { company, navLinks, complexes } from "@/lib/site";
import { Vk } from "@/components/Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__logo">
            <Image src="/images/logo-full.png" alt="ЖИЛСТРОЙ35" width={640} height={280} />
            <p className="footer__about">
              Один из крупнейших застройщиков Череповца с {company.since} года. Кирпичные дома
              комфорт-класса, продуманные планировки, ипотека от 4%.
            </p>
            <div className="footer__soc">
              <a href={company.vk} target="_blank" rel="noreferrer" aria-label="ВКонтакте">
                <Vk />
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h4>Комплексы</h4>
            {complexes.map((c) => (
              <a key={c.slug} href="#complexes">
                ЖК «{c.name}»
              </a>
            ))}
          </div>

          <div className="footer__col">
            <h4>Компания</h4>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </div>

          <div className="footer__col">
            <h4>Контакты</h4>
            <a className="footer__phone" href={`tel:${company.phones[0].tel}`}>
              {company.phones[0].display}
            </a>
            <p className="footer__hours">{company.hours}</p>
            <p style={{ marginTop: 10 }}>{company.address}</p>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} ЖИЛСТРОЙ35. {company.site}
          </span>
          <a href="#">Политика конфиденциальности</a>
        </div>
      </div>
    </footer>
  );
}
