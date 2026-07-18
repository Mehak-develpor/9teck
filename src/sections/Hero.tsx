import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-12 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="editorial-heading text-5xl md:text-6xl lg:text-7xl mb-8">
                Software crafted for global enterprise.
              </h1>
              <p className="text-lg md:text-xl text-brand-secondary leading-relaxed mb-10 max-w-md">
                We engineer bespoke digital systems for startups, SMEs, and industry leaders across six continents. No templates. No shortcuts. Only exceptional software.
              </p>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <a
                  href="#consultation"
                  className="group inline-flex items-center gap-3 rounded-full bg-brand-primary px-8 py-4 text-white font-semibold hover:bg-brand-accent transition-all duration-300"
                >
                  Start Your Project
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#work"
                  className="text-sm font-semibold text-brand-primary underline underline-offset-4 decoration-brand-border hover:decoration-brand-accent transition-all"
                >
                  View Our Work
                </a>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
 >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-brand-primary/5">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2000&q=80"
                  alt="Enterprise analytics dashboard interface"
                  className="w-full h-auto object-cover aspect-[4/3]"
 loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/10 to-transparent pointer-events-none" />
              </div>
              
              <div className="absolute -bottom-6 -left-6 hidden md:block">
                <div className="bg-brand-card border border-brand-border rounded-xl p-5 shadow-lg max-w-xs">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-2.5 w-2.5 rounded-full bg-brand-green animate-pulse" />
 <span className="text-xs font-semibold text-brand-secondary uppercase tracking-wider">Live Deployment</span>
                  </div>
                  <p className="text-sm font-medium text-brand-primary">
847 enterprise systems deployed across North America, Europe, and the Middle East.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
