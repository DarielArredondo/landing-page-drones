import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Catalog from './components/Catalog';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import UseCases from './components/UseCases';
import Testimonials from './components/Testimonials';
import Coverage from './components/Coverage';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Services />
      <Catalog />
      <HowItWorks />
      <Benefits />
      <UseCases />
      <Testimonials />
      <Coverage />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
