import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Brands from "@/components/Brands";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>ProCamburi Telecom e Serviços | Soluções em Conectividade e Segurança</title>
        <meta
          name="description"
          content="Instalação e manutenção de redes de computadores, CFTV, controle de acesso e conectividade Starlink no Vale do Paraíba. Técnicos certificados Ubiquiti, Intelbras e Hikvision."
        />
        <meta
          name="keywords"
          content="redes de computadores, CFTV, câmeras de segurança, Starlink, Ubiquiti, Intelbras, controle de acesso, Vale do Paraíba, instalação de rede"
        />
        <link rel="canonical" href="https://procamburitelecom.com.br" />
      </Helmet>

      <Header />
      <main>
        <Hero />
        <Services />
        <Brands />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Index;
