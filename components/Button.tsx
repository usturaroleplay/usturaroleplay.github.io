import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  onClick?: () => void;
  className?: string;
  icon?: boolean;
  href?: string;
  target?: string;
  rel?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '',
  icon = true,
  href,
  target,
  rel
}) => {
  const baseStyles = "relative group flex items-center justify-center gap-3 px-8 py-4 rounded-none font-display font-bold uppercase tracking-widest text-sm transition-all duration-300 overflow-hidden cursor-pointer";
  
  const variants = {
    primary: "bg-white text-black hover:bg-anver-accent hover:text-black",
    outline: "bg-transparent border border-white/20 text-white hover:border-white hover:bg-white/5",
    ghost: "bg-transparent text-anver-dim hover:text-white"
  };

  const Content = () => (
    <span className="relative z-10 flex items-center gap-2">
      {children}
      {icon && variant !== 'ghost' && (
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      )}
    </span>
  );

  const Glow = () => (
    variant === 'primary' && (
      <div className="absolute inset-0 bg-anver-accent/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    )
  );

  if (href) {
    return (
      <a 
        href={href}
        target={target}
        rel={rel}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        onClick={onClick}
      >
        <Content />
        {Glow()}
      </a>
    );
  }

  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      type="button"
    >
      <Content />
      {Glow()}
    </button>
  );
};

export default Button;