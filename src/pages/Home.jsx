
import Hero from "../components/home_components/hero";
import Features from "../components/home_components/feature";
import Product from "../components/home_components/products";
import HowItWorks from "../components/home_components/howItWorks";
import TrustMarquee from "../components/home_components/TrustMarquee";
import FAQ from "../components/home_components/faq";
import Pricing from "../components/home_components/pricing";
import CTASection from "../components/home_components/cta";

//navbar
import Navbar from "../components/Navbar";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Features />
      <Product/>
      <HowItWorks />
      <TrustMarquee />
      <Pricing />
      <FAQ />
      <CTASection />
    </div>
  );
};

export default App;
