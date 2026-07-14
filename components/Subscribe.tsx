"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import { Phone, Check } from "@/components/Icons";

export default function Subscribe() {
  const [sent, setSent] = useState(false);
  const [phone, setPhone] = useState("");

  // Мягкое форматирование телефона по мере ввода: +7 (900) 000-00-00
  const onPhone = (raw: string) => {
    const d = raw.replace(/\D/g, "").replace(/^8/, "7").replace(/^([^7])/, "7$1").slice(0, 11);
    let out = "+7";
    if (d.length > 1) out += " (" + d.slice(1, 4);
    if (d.length >= 4) out += ") " + d.slice(4, 7);
    if (d.length >= 7) out += "-" + d.slice(7, 9);
    if (d.length >= 9) out += "-" + d.slice(9, 11);
    setPhone(d.length <= 1 ? "" : out);
  };

  return (
    <section className="section section--tight" id="subscribe">
      <div className="container">
        <Reveal className="subscribe">
          <div>
            <span className="subscribe__badge">
              <span>
                <Phone width={16} height={16} />
              </span>
              Обратный звонок
            </span>
            <h2>Узнавайте о старте продаж первыми</h2>
            <p>
              Оставьте номер — менеджер перезвонит, расскажет о новых очередях, скидках и специальных
              условиях по ипотеке. Без спама, только по делу.
            </p>
            {sent ? (
              <div className="subscribe__ok" style={{ marginTop: 24 }}>
                <span className="subscribe__ok-icon">
                  <Check width={22} height={22} />
                </span>
                <span>
                  Спасибо! Мы на связи — перезвоним вам в ближайшее рабочее время.
                </span>
              </div>
            ) : (
              <>
                <form
                  className="subform"
                  style={{ marginTop: 24 }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <input type="text" name="name" required placeholder="Ваше имя" aria-label="Имя" />
                  <input
                    type="tel"
                    name="phone"
                    required
                    inputMode="tel"
                    placeholder="+7 (___) ___-__-__"
                    aria-label="Телефон"
                    value={phone}
                    onChange={(e) => onPhone(e.target.value)}
                  />
                  <button type="submit" className="btn btn--primary btn--lg">
                    Жду звонка
                  </button>
                </form>
                <p className="subnote">
                  Нажимая кнопку, вы соглашаетесь с <a href="#">политикой конфиденциальности</a>.
                </p>
              </>
            )}
          </div>
          <div className="subscribe__art">
            <Image src="/card/1.jpg" alt="Новостройка ЖИЛСТРОЙ35" fill sizes="(max-width:1080px) 100vw, 40vw" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
