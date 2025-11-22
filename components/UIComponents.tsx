import React from 'react';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' }> = ({ 
  children, 
  className = '', 
  variant = 'primary', 
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-lg font-serif transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-cinnabar text-paper hover:bg-red-900 shadow-lg hover:shadow-red-900/20",
    secondary: "bg-ink text-paper hover:bg-ink-light shadow-lg",
    outline: "border border-ink/20 text-ink hover:border-cinnabar hover:text-cinnabar bg-transparent"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Spinner: React.FC = () => (
  <div className="relative w-16 h-16 flex items-center justify-center">
    <div className="absolute w-full h-full border-4 border-tea/20 border-t-cinnabar rounded-full animate-spin"></div>
    <div className="absolute w-2/3 h-2/3 border-4 border-ink/10 border-b-ink rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
  </div>
);

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-white/80 backdrop-blur-sm border border-stone-200 shadow-xl rounded-xl overflow-hidden ${className}`}>
    {children}
  </div>
);

export const Divider: React.FC<{ label?: string }> = ({ label }) => (
  <div className="relative flex py-5 items-center w-full">
    <div className="flex-grow border-t border-stone-300"></div>
    {label && <span className="flex-shrink mx-4 text-stone-400 font-serif text-sm italic">{label}</span>}
    <div className="flex-grow border-t border-stone-300"></div>
  </div>
);