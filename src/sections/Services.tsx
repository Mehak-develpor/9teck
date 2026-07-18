import React from 'react';
import { services } from '@/data/content';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ArrowUpRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="section-padding bg-brand-bg">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-20">
          <p className="text-sm font-semibold tracking-widest uppercase text-brand-accent mb-4">Selected Services</p>
          <h2 className="editorial-heading text-4xl md:text-5xl max-w-xl">
            End-to-end digital capability.
          </h2>
        </div>

        <div className="space-y-24 md:space-y-32">
          {services.map((service, index) => {
            const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.1);
            const isReversed = index % 2 !== 0;

            return (
              <div
                key={service.title}
                ref={ref}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center transition-all duration-1000 ${
 isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
              >
 <div className={`${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="rounded-2xl overflow-hidden bg-brand-beige aspect-[4/3] relative group">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
 loading="lazy"
                    />
                  </div>
                </div>

                <div className={`${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-full border border-brand-border text-xs font-medium text-brand-secondary">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="editorial-heading text-2xl md:text-3xl lg:text-4xl mb-6">
                    {service.title}
                  </h3>
                  <p className="text-lg text-brand-secondary leading-relaxed mb-8">
                    {service.description}
                  </p>
                  <a
                    href="#consultation"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-accent transition-colors group/link"
                  >
                    Explore this service
                    <ArrowUpRight size={16} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
 </div>
      </div>
    </section>
  );
};

export default Services;
