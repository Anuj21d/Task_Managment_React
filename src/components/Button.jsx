import React from 'react';

export function Button({ children, variant = 'primary', className = '', ...props }) {
  const baseClasses = 'inline-flex items-center justify-center rounded-[8px] px-4 py-2 font-medium transition-all duration-200';
  
  const variants = {
    primary: 'bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:scale-[1.02] hover:shadow-level-2',
    secondary: 'bg-[var(--color-surface)] text-[var(--color-on-surface)] border border-[var(--color-outline-variant)] hover:scale-[1.02] hover:shadow-level-2'
  };

  return (
    <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
