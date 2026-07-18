import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks } from '@/data/content';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-brand-bg/95 shadow-sm' : 'bg-transparent'
      }`}
 >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex h-20 items-center justify-between">
 <a href="/" className="flex items-center gap-2 group" aria-label="9 Tech Solutions Home">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary text-white font-heading font-bold text-lg group-hover:bg-brand-accent transition-colors duration-300">
              9
            </span>
            <span className="font-heading font-bold text-xl tracking-tight hidden sm:block">
              Tech Solutions
            </span>
          </a>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-brand-secondary hover:text-brand-primary transition-colors duration-300 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-brand-accent after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href="#consultation"
              className="inline-flex items-center justify-center rounded-full bg-brand-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-accent transition-colors duration-300"
            >
              Book a Consultation
            </a>
          </div>

          <button
            className="md:hidden p-2 text-brand-primary"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-brand-bg border-t border-brand-border px-6 py-8 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-lg font-medium text-brand-primary"
            >
              {link.label}
            </a>
          ))}
          <a href="#consultation"
            onClick={() => setMobileOpen(false)}
            className="inline-block mt-4 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white"
          >
            Book a Consultation
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
