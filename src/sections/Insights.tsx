import React from 'react';
import { insights } from '@/data/content';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ArrowRight } from 'lucide-react';

const Insights: React.FC = () => {
  return (
    <section id="insights" className="section-padding bg-brand-beige/30">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-accent mb-4">Insights</p>
            <h2 className="editorial-heading text-4xl md:text-5xl">Latest thinking.</h2>
          </div>
          <a href="#" className="hidden md:inline-flex items-center gap-2 text-sm font-bold text-brand-primary hover:text-brand-accent transition-colors">
            View all articles <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {insights.map((article, i) => {
            const { ref, isVisible } = useScrollReveal<HTMLAnchorElement>(0.1);
            return (
              <a
                key={article.title}
                href="#"
                ref={ref}
                className={`group block bg-brand-card rounded-2xl overflow-hidden border border-brand-border hover:shadow-lg hover:border-brand-border/50 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 text-xs font-semibold text-brand-secondary uppercase tracking-wider mb-4">
                    <span className="text-brand-accent">{article.category}</span>
                    <span className="w-1 h-1 rounded-full bg-brand-border" />
                    <span>{article.date}</span>
                  </div>
                  <h3 className="font-heading font-bold text-xl leading-snug mb-4 group-hover:text-brand-accent transition-colors">
                    {article.title}
                  </h3>
                  <div className="text-sm text-brand-secondary font-medium">
                    {article.readTime}
 </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Insights;
