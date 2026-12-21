import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import ProductionFacility from './components/ProductionFacility';
import Portfolio from './components/Portfolio';
import OurClients from './components/OurClients';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <ProductionFacility />
        <Portfolio />
        <OurClients />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
