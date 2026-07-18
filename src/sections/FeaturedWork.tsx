import React from 'react';
import { portfolio } from '@/data/content';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ArrowUpRight } from 'lucide-react';

const FeaturedWork: React.FC = () => {
  return (
    <section id="work" className="section-padding bg-brand-bg border-t border-brand-border">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-accent mb-4">Featured Work</p>
            <h2 className="editorial-heading text-4xl md:text-5xl max-w-xl">
              Case studies in transformation.
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-6 md:gap-8">
          {portfolio.map((item, i) => {
            const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.05);
            
            const spans = 
              item.size === 'large' ? 'md:col-span-12 lg:col-span-8 md:row-span-2' :
              item.size === 'medium' ? 'md:col-span-6 lg:col-span-4' :
              'md:col-span-6 lg:col-span-4';

            return (
              <div
                key={item.client}
                ref={ref}
                className={`group relative rounded-2xl overflow-hidden bg-brand-beige ${spans} transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className={`relative ${item.size === 'large' ? 'aspect-[16/9] md:aspect-auto h-full' : 'aspect-[4/3]'}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/60 transition-all duration-500" />
                  
 <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      {item.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-brand-primary">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-heading font-bold text-xl md:text-2xl text-white mb-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75">
                      {item.title}
                    </h3>
 <p className="text-sm text-white/90 max-w-md opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100 hidden md:block">
                      {item.description}
                    </p>
                    <div className="mt-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-150">
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-white underline underline-offset-4">
                        View Case Study <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="md:hidden p-6 bg-brand-card border-t border-brand-border">
                  <p className="text-xs font-semibold text-brand-accent uppercase mb-2">{item.client}</p>
                  <h3 className="font-heading font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-brand-secondary">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
