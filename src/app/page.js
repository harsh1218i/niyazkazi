import About from "@/components/About";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import RevealObserver from "@/components/RevealObserver";
import ServiceSection from "@/components/ServiceSection";
import { content } from "@/library/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "KMR Associates",
  url: "https://niyazkazi.vercel.app",
  description:
    "Arbitration, valuation, cost accounting and compliance, and financial consulting services.",
  knowsAbout: content.map((area) => area.label),
};

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <div id="top" />
        <Hero />
        <section id="services" className="services" aria-labelledby="services-heading">
          <div className="container">
            <div className="services__intro reveal">
              <p className="section-eyebrow">Services</p>
              <h2 id="services-heading">What we do</h2>
              <p>
                Four practice areas, each covering the specialist services below. Select
                &ldquo;Enquire&rdquo; on any area to get in touch.
              </p>
            </div>
            {content.map((area, i) => (
              <ServiceSection key={area.id} area={area} index={i} />
            ))}
          </div>
        </section>
        <About />
        <Enquiry />
      </main>
      <Footer />
      <RevealObserver />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
