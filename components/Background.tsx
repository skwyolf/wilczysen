import React from 'react';

export const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#F0EFEA]">
      {/* Vertical Split Line (Dashed) - visible on desktop */}
      <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 w-px border-l border-dashed border-[#1F1F1F]/20 h-full transform -translate-x-1/2"></div>

      {/* Right side subtle marble texture imitation */}
      <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full opacity-30 mix-blend-multiply">
         <svg className="w-full h-full" preserveAspectRatio="none">
            <filter id="noise">
                <feTurbulence type="fractalNoise" baseFrequency="0.005" numOctaves="2" stitchTiles="stitch" />
                <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.3 0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noise)" opacity="0.5" />
         </svg>
      </div>

      {/* Gold/Green Marble Veins (Abstract SVG) */}
      <svg className="absolute top-[-10%] right-[-10%] w-[80%] h-[80%] opacity-20" viewBox="0 0 100 100" fill="none">
        <path d="M80 0 C 50 20, 90 50, 60 100" stroke="#6E8B74" strokeWidth="20" strokeLinecap="round" filter="blur(40px)" />
        <path d="M90 0 C 60 30, 95 60, 70 100" stroke="#C5A059" strokeWidth="2" fill="none" opacity="0.5" />
      </svg>

       {/* Grain Overlay */}
       <div 
         className="absolute inset-0 opacity-[0.3]" 
         style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.1'/%3E%3C/svg%3E")`,
         }} 
       />
    </div>
  );
};