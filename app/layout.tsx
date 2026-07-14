import type { Metadata } from "next";
import { Manrope, Unbounded } from "next/font/google";
import "./globals.css";

// Текст и интерфейс — Manrope: современный, воздушный гротеск с отличной
// кириллицей и мягкими формами. Читается легко, выглядит дорого.
const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

// Заголовки и крупные цифры — Unbounded: геометрический дисплейный шрифт
// с характером, перекликается с плотным блочным логотипом ЖИЛСТРОЙ35.
const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-unbounded",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://жилстрой35.рф"),
  title: {
    default: "ЖИЛСТРОЙ35 — новостройки Череповца | Квартиры в ЖК комфорт-класса",
    template: "%s | ЖИЛСТРОЙ35",
  },
  description:
    "ЖИЛСТРОЙ35 — один из крупнейших застройщиков Череповца с 2013 года. Кирпичные дома комфорт-класса, продуманные планировки, ипотека от 4%. Выбирайте квартиру онлайн в ЖК «Рыбинский парк», «Октябрьские Высоты», «Устюженский» и «Муза».",
  keywords: [
    "новостройки Череповец",
    "купить квартиру Череповец",
    "ЖИЛСТРОЙ35",
    "ЖК Октябрьские высоты",
    "квартиры от застройщика",
    "ипотека Череповец",
  ],
  openGraph: {
    title: "ЖИЛСТРОЙ35 — новостройки Череповца",
    description:
      "Кирпичные дома комфорт-класса от одного из крупнейших застройщиков Череповца. Выбор квартиры и бронирование онлайн.",
    type: "website",
    locale: "ru_RU",
    siteName: "ЖИЛСТРОЙ35",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${manrope.variable} ${unbounded.variable}`}>
      <body>{children}</body>
    </html>
  );
}
