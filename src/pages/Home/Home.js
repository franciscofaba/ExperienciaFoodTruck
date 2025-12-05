import FoodTruckHero from "./components/FoodTruckHero";
import ComparisonSection from "./components/ComparisonSection";
import MenuShowcase from "./components/MenuShowcase";
import ProcessSection from "./components/ProcessSection";
import TargetAudience from "./components/TargetAudience";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import AboutSection from "./components/AboutSection.js";
import ServicesSection from "./components/ServicesSection.js";
import Navbar from "./components/Navbar.js";
function Home() {
  return (
    <div className="">
       <Navbar /> 

      <section id="inicio">
        <FoodTruckHero />
      </section>

   <section >
        <ProcessSection />
      </section>

      <section>
        <ComparisonSection />
      </section>

   
      <section id="flota">
        <MenuShowcase />
      </section>

      <section id="servicios">
        <ServicesSection />
      </section>

      <section>
        <TargetAudience />
      </section>

      <section id="nosotros">
        <AboutSection />
      </section>

      <section id="contacto">
        <ContactSection />
      </section>

      <Footer />

    </div>
  );
}

export default Home;
