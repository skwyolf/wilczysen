import React from 'react';

interface LogoProps {
  className?: string;
  color?: string;
  mode?: 'dark' | 'light';
}

export const Logo: React.FC<LogoProps> = ({ className = "", color = "currentColor", mode = 'dark' }) => {
  const textColor = mode === 'dark' ? '#1F1F1F' : '#FFFFFF';
  
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* Wolf Icon */}
      <div className="relative w-24 h-24 mb-2">
         <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            {/* Abstract Wolf Silhouette */}
            <path 
              d="M110 40 C 115 30, 130 20, 135 25 C 140 30, 135 45, 130 55 L 132 70 C 140 80, 145 90, 135 110 L 130 130 L 135 145 L 125 148 L 120 135 L 110 135 L 105 148 L 95 145 L 100 125 C 90 125, 70 130, 60 120 C 50 110, 60 100, 80 90 C 90 85, 100 80, 110 85 L 115 60 C 110 55, 105 50, 110 40 Z" 
              fill={textColor}
            />
            {/* Swoosh Base */}
            <path 
              d="M 60 150 Q 100 120 160 140 L 155 155 Q 100 135 55 160 Z" 
              fill={textColor}
            />
         </svg>
      </div>
      
      {/* Typography */}
      <div className="text-center">
        <h1 
          className="font-serif text-2xl md:text-3xl tracking-widest leading-none mb-2"
          style={{ color: textColor }}
        >
          WILCZY SEN
        </h1>
        <span 
          className="font-sans text-[0.6rem] md:text-xs font-bold uppercase tracking-[0.6em] block ml-1"
          style={{ color: textColor }}
        >
          Hotel
        </span>
      </div>
    </div>
  );
};
