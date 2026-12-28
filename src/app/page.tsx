import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Work from "@/components/Work";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Why from "@/components/Why";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div id="top" />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <TrustStrip />
        <Work />
        <Services />
        <Process />
        <Why />
        <Faq />
      </main>
      <Contact />
      <ScrollReveal />
    </>
  );
}
