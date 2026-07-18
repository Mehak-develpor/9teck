import React from 'react';
import { processSteps } from '@/data/content';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const Process: React.FC = () => {
  return (
    <section id="process" className="section-padding bg-brand-beige">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-20">
          <p className="text-sm font-semibold tracking-widest uppercase text-brand-accent mb-4">How We Work</p>
          <h2 className="editorial-heading text-4xl md:text-5xl max-w-xl">
            A process built for results.
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-brand-border hidden sm:block" />

          <div className="space-y-12 md:space-y-0">
            {processSteps.map((step, index) => {
              const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.15);
              const isEven = index % 2 === 0;

              return (
                <div
                  key={step.number}
                  ref={ref}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-0 transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {/* Step number bubble — center on desktop */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10 w-14 h-14 rounded-full bg-brand-accent flex items-center justify-center shadow-lg hidden sm:flex">
                    <span className="text-white text-sm font-bold">{step.number}</span>
                  </div>

                  {/* Left column (even steps) */}
                  <div className={`w-full md:w-1/2 md:pr-20 ${isEven ? 'md:text-right' : 'md:opacity-0 pointer-events-none'}`}>
                    {isEven && (
                      <div className="bg-white rounded-2xl p-8 shadow-sm border border-brand-border inline-block md:max-w-sm w-full md:ml-auto">
                        <div className="flex items-center gap-3 mb-4 md:justify-end">
                          <span className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center text-white text-xs font-bold sm:hidden">
                            {step.number}
                          </span>
                          <h3 className="editorial-heading text-xl">{step.title}</h3>
                        </div>
                        <p className="text-brand-secondary leading-relaxed">{step.description}</p>
                      </div>
                    )}
                  </div>

                  {/* Right column (odd steps) */}
                  <div className={`w-full md:w-1/2 md:pl-20 ${!isEven ? '' : 'md:opacity-0 pointer-events-none'}`}>
                    {!isEven && (
                      <div className="bg-white rounded-2xl p-8 shadow-sm border border-brand-border inline-block md:max-w-sm w-full">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center text-white text-xs font-bold sm:hidden">
                            {step.number}
                          </span>
                          <h3 className="editorial-heading text-xl">{step.title}</h3>
                        </div>
                        <p className="text-brand-secondary leading-relaxed">{step.description}</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
