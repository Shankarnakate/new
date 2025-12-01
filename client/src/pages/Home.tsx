import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import OffersBar from "@/components/OffersBar";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation onNavigate={scrollToSection} />
      <main>
        <Hero onContactClick={() => scrollToSection("contact")} />
        <OffersBar />
        <Services />
        <WhyChooseUs />
        <About />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
