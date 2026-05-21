import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  leftIcon,
  className = '',
  disabled,
  ...props
}) => {
  // 0.99 Scale Rule implemented
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-2xl transition-transform duration-[80ms] ease-out disabled:opacity-50 disabled:active:scale-100 disabled:cursor-not-allowed active:scale-[0.99]";
  
  // Specific variant styles
  const variants = {
    // Primary: Clean shadow
    primary: "bg-gradient-to-b from-primary-main to-primary-dark text-white shadow-md shadow-primary-main/20 hover:shadow-lg active:shadow-sm",
    
    // Secondary: Soft background
    secondary: "bg-secondary-soft text-primary-dark hover:bg-secondary-blush",
    
    // Outline: Border
    outline: "border border-primary-main text-primary-main bg-white hover:bg-primary-main/5",
    
    // Ghost: Subtle
    ghost: "text-text-secondary hover:bg-black/5",
    
    // Danger: Red
    danger: "bg-red-500 text-white shadow-md shadow-red-500/20 hover:bg-red-600",
    
    // Glass
    glass: "bg-white/60 backdrop-blur-md border border-white/60 text-primary-dark shadow-sm hover:bg-white/80"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-3 text-base",
    lg: "px-6 py-4 text-lg"
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : leftIcon ? (
        <span className="mr-2">{leftIcon}</span>
      ) : null}
      {children}
    </button>
  );
};