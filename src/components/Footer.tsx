import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-card border-t border-brand-border pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-4">
            <a href="/" className="flex items-center gap-2 mb-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary text-white font-heading font-bold text-lg">
                9
              </span>
              <span className="font-heading font-bold text-xl tracking-tight">
                Tech Solutions </span>
            </a>
            <p className="text-brand-secondary leading-relaxed max-w-xs">
              Global enterprise software for ambitious organizations. Built with precision. Delivered with care.
            </p>
          </div>

          <div className="md:col-span-2 md:col-start-6">
            <p className="text-xs font-bold text-brand-primary uppercase tracking-widest mb-6">Company</p>
            <ul className="space-y-4">
              {['About', 'Careers', 'Press', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-brand-secondary hover:text-brand-primary transition-colors text-sm">
                    {item}
 </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-bold text-brand-primary uppercase tracking-widest mb-6">Solutions</p>
            <ul className="space-y-4">
              {['Software', 'ERP', 'POS', 'AI', 'Cloud'].map((item) => (
                <li key={item}>
 <a href="#" className="text-brand-secondary hover:text-brand-primary transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-bold text-brand-primary uppercase tracking-widest mb-6">Offices</p>
 <div className="grid grid-cols-2 gap-4 text-sm text-brand-secondary">
              <div>
                <p className="font-semibold text-brand-primary mb-1">USA</p>
                <p>New York, NY</p>
              </div>
              <div>
                <p className="font-semibold text-brand-primary mb-1">UK</p>
                <p>London, England</p>
              </div>
              <div>
                <p className="font-semibold text-brand-primary mb-1">UAE</p>
                <p>Dubai</p>
              </div>
              <div>
                <p className="font-semibold text-brand-primary mb-1">Pakistan</p>
                <p>Lahore, Punjab</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-brand-border">
          <p className="text-xs text-brand-secondary">
            &copy; {currentYear} 9 Tech Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            {['Privacy Policy', 'Terms of Service'].map((link) => (
              <a key={link} href="#" className="text-xs text-brand-secondary hover:text-brand-primary transition-colors">
                {link}
              </a>
            ))}
            <a 
              href="#"
              className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary hover:text-brand-accent transition-colors"
            >
              Back to top <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
