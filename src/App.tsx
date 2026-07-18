import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/sections/Hero';
import WhoWeAre from '@/sections/WhoWeAre';
import Services from '@/sections/Services';
import Products from '@/sections/Products';
import Industries from '@/sections/Industries';
import FeaturedWork from '@/sections/FeaturedWork';
import Process from '@/sections/Process';
import TechStack from '@/sections/TechStack';
import Insights from '@/sections/Insights';
import Testimonials from '@/sections/Testimonials';
import Consultation from '@/sections/Consultation';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-brand-bg selection:bg-brand-accent selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <WhoWeAre />
          <Services />
          <Products />
          <Industries />
          <FeaturedWork />
          <Process />
          <TechStack />
          <Insights />
          <Testimonials />
          <Consultation />
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
