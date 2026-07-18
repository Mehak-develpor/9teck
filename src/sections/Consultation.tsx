import React from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ArrowRight } from 'lucide-react';

const Consultation: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.1);

  return (
    <section id="consultation" className="section-padding bg-brand-bg">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div 
          ref={ref}
          className={`bg-brand-beige rounded-3xl p-10 md:p-20 lg:p-24 text-center transition-all duration-1000 ${
 isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="editorial-heading text-4xl md:text-5xl lg:text-6xl mb-6 max-w-3xl mx-auto">
            Let's architect your next chapter.
          </h2>
          <p className="text-lg md:text-xl text-brand-secondary max-w-2xl mx-auto mb-12 leading-relaxed">
            Whether you are refining an existing platform or building from zero, our discovery session will clarify scope, budget, and timeline in48 hours.
          </p>

          <form            onSubmit={(e) => e.preventDefault()}
            className="max-w-lg mx-auto flex flex-col sm:flex-row gap-4"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-full border border-brand-border bg-brand-card font-body text-brand-primary placeholder:text-brand-secondary/60 focus:outline-none focus:border-brand-accent transition-colors"
              aria-label="Email address"
 />
 <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-primary px-8 py-4 text-white font-semibold hover:bg-brand-accent transition-colors duration-300"
            >
              Book Now
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-brand-secondary">
            <span>Offices in5 countries</span>
            <span className="hidden sm:inline">•</span>
 <span>48-hour response guarantee</span>
            <span className="hidden sm:inline">•</span>
            <span>NDA-protected consultations</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Consultation;
