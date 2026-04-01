import React from "react";
import Hero from "../components/hero";
import Features from "../components/feature";
import Product from "../components/products";
import HowItWorks from "../components/howItWorks";
import TrustMarquee from "../components/TrustMarquee";
import FAQ from "../components/faq";
import Pricing from "../components/pricing";
import CTASection from "../components/cta";

const App = () => {
  return (
    <div>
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