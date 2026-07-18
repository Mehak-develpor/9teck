import React from 'react';
import { techStack } from '@/data/content';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const TechStack: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.1);

  return (
    <section className="section-padding bg-brand-bg border-t border-brand-border">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-accent mb-4">Technology</p>
            <h2 className="editorial-heading text-3xl md:text-4xl mb-6">
              Modern, proven, interoperable.
            </h2>
            <p className="text-brand-secondary leading-relaxed">
              We do not chase trends. We select technology based on reliability, ecosystem maturity, and your team's future maintenance capacity.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div
              ref={ref}
              className={`flex flex-wrap gap-3 transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-5 py-3 rounded-full border border-brand-border bg-brand-card text-sm font-medium text-brand-primary hover:border-brand-accent hover:text-brand-accent hover:-translate-y-0.5 transition-all duration-300 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
