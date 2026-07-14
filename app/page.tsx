import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import PastProjects from "@/components/PastProjects";
import Promo from "@/components/Promo";
import Services from "@/components/Services";
import Company from "@/components/Company";
import News from "@/components/News";
import Contacts from "@/components/Contacts";
import Subscribe from "@/components/Subscribe";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <PastProjects />
        <Promo />
        <Services />
        <Company />
        <News />
        <Contacts />
        <Subscribe />
      </main>
      <Footer />
    </>
  );
}
