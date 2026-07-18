import React from 'react';
import { products } from '@/data/content';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ArrowRight } from 'lucide-react';

const Products: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.05);

  return (
    <section id="products" className="section-padding bg-brand-beige/50">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-accent mb-4">Featured Products</p>
            <h2 className="editorial-heading text-4xl md:text-5xl max-w-lg">
              Ready for business. Ready to scale.
            </h2>
          </div>
          <p className="text-brand-secondary max-w-sm">
            Vertical-specific platforms built on thousands of hours of real-world operational research.
          </p>
        </div>

        <div          ref={ref}
          className={`grid md:grid-cols-3 gap-8 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {products.map((product) => (
            <div 
              key={product.id}
              className="group bg-brand-card rounded-3xl overflow-hidden border border-brand-border hover:shadow-xl hover:shadow-brand-primary/5 hover:-translate-y-1 transition-all duration-500 flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <div className="mb-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${product.color}`}>
                    {product.category}
                  </span>
                </div>
                <h3 className="editorial-heading text-2xl mb-4">{product.name}</h3>
                <p className="text-brand-secondary leading-relaxed mb-8 flex-1">
                  {product.description}
                </p>
                <a 
                  href="#consultation" 
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-primary group-hover:text-brand-accent transition-colors"
                >
                  Request a demo <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
