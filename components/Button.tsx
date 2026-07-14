import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  as?: any;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  as: Component = 'button',
  ...props 
}) => {
  const baseStyles = "relative overflow-hidden inline-flex items-center justify-center rounded-full font-bold transition-all duration-500 ease-out transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 group";
  
  const variants = {
    primary: "bg-gradient-to-r from-teal-400 to-purple-600 hover:from-teal-300 hover:to-purple-500 text-white shadow-lg shadow-purple-500/30",
    secondary: "bg-medaan-accent hover:bg-red-500 text-white shadow-lg shadow-red-500/30",
    outline: "bg-transparent border-2 border-white/20 text-white hover:border-medaan-secondary hover:text-medaan-secondary hover:bg-white/5"
  };

  const sizes = {
    sm: "px-4 py-1.5 text-sm",
    md: "px-6 py-2.5 text-base",
    lg: "px-8 py-3.5 text-lg"
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <Component 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`}
      {...props}
    >
      {/* Shimmer Effect Layer */}
      <div className="absolute inset-0 -translate-x-[100%] group-hover:animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent z-10"></div>
      
      {/* Content */}
      <span className="relative z-20 flex items-center gap-2">
        {children}
      </span>
    </Component>
  );
};

export default Button;