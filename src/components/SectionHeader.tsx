import React from 'react';

interface SectionHeaderProps {
  overline?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  overline, 
  title, 
  description, 
  align = 'left' 
}) => {
  return (
    <div className={`mb-16 md:mb-24 ${align === 'center' ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'}`}>
      {overline && (
        <p className="text-sm font-semibold tracking-widest uppercase text-brand-accent mb-4">
          {overline}
        </p>
      )}
      <h2 className="editorial-heading text-4xl md:text-5xl lg:text-6xl mb-6">
        {title}
      </h2>
      {description && (
        <p className="text-lg md:text-xl text-brand-secondary leading-relaxed">
          {description}
 </p>
      )}
    </div>
  );
};

export default SectionHeader;
