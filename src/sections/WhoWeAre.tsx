import React from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const WhoWeAre: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.1);

  return (
    <section className="section-padding bg-brand-bg border-t border-brand-border">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div
          ref={ref}
          className={`grid lg:grid-cols-12 gap-16 items-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
 >
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-accent mb-4">Who We Are</p>
            <h2 className="editorial-heading text-3xl md:text-4xl lg:text-5xl">
              A studio temperament. An agency pedigree.
            </h2>
          </div>
          
          <div className="lg:col-span-4">
            <p className="text-lg text-brand-secondary leading-relaxed mb-6">
              9 Tech Solutions is a global software company with delivery hubs in the USA, UK, UAE, and Pakistan. We combine Swiss-quality engineering standards with the velocity of a creative studio.
            </p>
            <p className="text-lg text-brand-secondary leading-relaxed">
              Our clients do not just get developers; they get strategists, designers, and architects who treat every product as if it were their own.
            </p>
          </div>
          
          <div className="lg:col-span-4">
            <div className="rounded-2xl overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                alt="Diverse engineering team collaborating in a modern office"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
