import React from 'react';
import { industries } from '@/data/content';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const Industries: React.FC = () => {
  return (
    <section className="section-padding bg-brand-bg">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-16 md:mb-24 text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold tracking-widest uppercase text-brand-accent mb-4">Industries</p>
          <h2 className="editorial-heading text-4xl md:text-5xl mb-6">
            Trusted across sectors.
          </h2>
          <p className="text-lg text-brand-secondary">
            From the kitchen to the factory floor, we speak the language of your operations.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[240px]">
          {industries.map((industry, i) => {
 const spanClass = 
              i === 0 ? 'col-span-2 row-span-2 md:col-span-2 md:row-span-2 lg:col-span-6' :
              i === 1 ? 'col-span-2 md:col-span-2 lg:col-span-3' :
              i === 2 ? 'col-span-2 md:col-span-2 lg:col-span-3' :
              i === 3 ? 'col-span-2 md:col-span-2 lg:col-span-4 lg:row-span-2' :
              i === 4 ? 'col-span-2 md:col-span-2 lg:col-span-4' :
              'col-span-2 md:col-span-2 lg:col-span-4';
            const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.05);

            return (
              <div
                key={industry.name}
                ref={ref}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer ${spanClass} transition-all duration-1000 ${
 isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <img
                  src={industry.image}
                  alt={industry.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 md:p-8">
                  <p className="text-xs font-semibold text-white/70 uppercase tracking-widest mb-2">
                    {industry.count}
                  </p>
                  <h3 className="font-heading font-bold text-xl md:text-2xl text-white">
                    {industry.name}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Industries;
