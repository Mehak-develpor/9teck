import React, { useState } from 'react';
import { testimonials } from '@/data/content';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const Testimonials: React.FC = () => {
  const [active, setActive] = useState(0);
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.1);

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding bg-brand-primary text-white overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 md:px-12">
        <div ref={ref} className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-accent mb-4">Client Stories</p>
            <h2 className="editorial-heading text-4xl md:text-5xl text-white">
              Words from our partners.
            </h2>
          </div>

          <div className="relative min-h-[300px]">
            {testimonials.map((t, i) => (
              <div
                key={i}
 className={`transition-all duration-700 ease-in-out absolute inset-0 flex flex-col items-center text-center ${
                  i === active ? 'opacity-100 translate-x-0 z-10' : 'opacity-0 translate-x-8 z-0 pointer-events-none'
                }`}
              >
 <div className="text-brand-accent text-6xl md:text-8xl font-heading leading-none mb-6 select-none">"</div>
                <blockquote className="text-xl md:text-2xl lg:text-3xl font-heading font-medium leading-relaxed max-w-4xl mb-10">
                  {t.quote}
                </blockquote>
                <div>
                  <p className="font-bold text-white">{t.author}</p>
                  <p className="text-sm text-white/60">{t.role}</p>
                  <p className="text-xs text-brand-accent mt-1 uppercase tracking-widest">{t.location}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              onClick={prev}
              className="p-3 rounded-full border border-white/20 hover:bg-white hover:text-brand-primary transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === active ? 'bg-brand-accent w-6' : 'bg-white/30'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="p-3 rounded-full border border-white/20 hover:bg-white hover:text-brand-primary transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
