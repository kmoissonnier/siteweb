import React from "react";
import Header from "../components/layout/Header";
import PromoBanner from "../components/sections/PromoBanner";
import HeroSection from "../components/sections/HeroSection";
import TrainingDomains from "../components/sections/TrainingDomains";
import FeaturedTrainings from "../components/sections/FeaturedTrainings";
import WhyUs from "../components/sections/WhyUs";
import Events from "../components/sections/Events";
import Catalogs from "../components/sections/Catalogs";
import News from "../components/sections/News";
import Statistics from "../components/sections/Statistics";
import Testimonials from "../components/sections/Testimonials";
import Footer from "../components/layout/Footer";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <PromoBanner />
      <Header />
      <main>
        <HeroSection />
        <div className="py-16">
          <TrainingDomains />
        </div>
        <div className="py-16 bg-gray-50">
          <FeaturedTrainings />
        </div>
        <div className="py-16">
          <WhyUs />
        </div>
        <div className="py-16 bg-gray-50">
          <Events />
        </div>
        <div className="py-16">
          <Catalogs />
        </div>
        <div className="py-16 bg-gray-50">
          <News />
        </div>
        <div className="py-16">
          <Statistics />
        </div>
        <div className="py-16 bg-gray-50">
          <Testimonials />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;