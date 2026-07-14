import Image from "next/image";
import Reveal from "./Reveal";
import Eyebrow from "./Eyebrow";
import { Arrow } from "@/components/Icons";

// Акцентная терракотовая полоса с крупной графикой — «якорь» страницы
// и приглашение в каталог. Отсылает к фирменному цвету кирпича.
export default function Promo() {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="promo">
          <div className="promo__text">
            <Eyebrow>Каталог квартир</Eyebrow>
            <h2>Полный каталог квартир от надёжного застройщика</h2>
            <p>
              Планировки от студий до просторных двухуровневых квартир — с ценами, площадями и статусом
              бронирования. Подберите вариант, который подходит именно вам.
            </p>
            <div className="promo__actions">
              <a className="btn btn--primary" href="#complexes">
                Выбрать квартиру <Arrow width={18} height={18} />
              </a>
              <a className="btn btn--ondark" href="#subscribe">
                Получить подборку
              </a>
            </div>
          </div>
          <div className="promo__media">
            <Image src="/images/hero.jpg" alt="Новостройка ЖИЛСТРОЙ35" fill sizes="(max-width:1080px) 100vw, 45vw" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
