import Contacto from "@/components/sections/Contacto";
import Faq from "@/components/sections/Faq";
import Footer from "@/components/sections/Footer";
import Garantias from "@/components/sections/Garantias";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Numeros from "@/components/sections/Numeros";
import Proceso from "@/components/sections/Proceso";
import Servicios from "@/components/sections/Servicios";
import Tecnologia from "@/components/sections/Tecnologia";
import Trabajos from "@/components/sections/Trabajos";
import WhatsAppFloat from "@/components/sections/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Servicios />
        <Tecnologia />
        <Numeros />
        <Trabajos />
        <Garantias />
        <Proceso />
        <Faq />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
