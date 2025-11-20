import React from 'react';
import { Reveal } from './ui/Reveal';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  delay?: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, icon, delay = 0 }) => (
  <Reveal delay={delay}>
    <div className="group h-full p-10 bg-white border border-[#EBEBEB] hover:border-gold/30 transition-all duration-700 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]">
      <div className="mb-8 text-[#1F1F1F] group-hover:text-accent transition-colors duration-500">
        {icon}
      </div>
      <h3 className="font-serif text-2xl text-[#1F1F1F] mb-4 italic group-hover:translate-x-2 transition-transform duration-500">{title}</h3>
      <div className="w-8 h-px bg-gold/50 mb-6 group-hover:w-16 transition-all duration-500"></div>
      <p className="font-sans text-textMuted leading-relaxed text-sm">
        {description}
      </p>
    </div>
  </Reveal>
);

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-32 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="mb-24 text-center max-w-3xl mx-auto">
          <Reveal>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1F1F1F] mb-6">
              Wyjątkowe doświadczenia
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="font-sans text-textMuted text-lg font-light">
              Dbamy o każdy detal, aby Twój pobyt był czymś więcej niż tylko noclegiem.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-8">
          <FeatureCard 
            delay={100}
            title="Lokalna Kuchnia" 
            description="Nasze śniadania to hołd dla lokalnych dostawców. Świeży chleb, domowe konfitury i sery z pobliskich gospodarstw serwowane codziennie."
            icon={
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 8C17 8 15 16 15 16C15 16 12.5 13 12.5 13C12.5 13 10 16 10 16C10 16 8 8 8 8"/>
                <path d="M12.5 3C17.1944 3 21 6.80558 21 11.5C21 16.1944 17.1944 20 12.5 20C7.80558 20 4 16.1944 4 11.5"/>
              </svg>
            }
          />
          <FeatureCard 
             delay={200}
            title="Strefa Ciszy" 
            description="Pokoje zaprojektowane tak, by zapewnić absolutny spokój. Naturalne materiały, widok na las i brak telewizorów dla pełnego relaksu."
            icon={
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3L12 21M8 8L16 8M8 16L16 16" />
              </svg>
            }
          />
          <FeatureCard 
             delay={300}
            title="Leśne SPA" 
            description="Sauna z panoramicznym oknem na las i balia z gorącą wodą pod gołym niebem. Regeneracja ciała i ducha w objęciach natury."
            icon={
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2.69l5.74 5.74-5.74 5.74-5.74-5.74L12 2.69zM12 10.43l5.74 5.74-5.74 5.74-5.74-5.74L12 10.43z"/>
              </svg>
            }
          />
        </div>

        {/* Full width image section */}
        <div className="mt-32" id="dining">
          <Reveal width="100%">
            <div className="relative w-full h-[500px] overflow-hidden group">
               <div className="absolute inset-0 bg-[#1F1F1F]"></div>
               <div 
                 className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-70 group-hover:scale-105 transition-transform duration-[3s]"
               ></div>
               <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6">
                  <h3 className="font-serif text-5xl italic mb-4">Śniadania Mistrzów</h3>
                  <p className="font-sans text-lg max-w-md font-light tracking-wide opacity-90 mb-8">
                     Rozpocznij dzień od aromatu świeżo mielonej kawy i widoku na budzący się las.
                  </p>
                  <div className="inline-block border border-white/30 px-8 py-3 uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-colors duration-300 cursor-pointer">
                     Zobacz Menu
                  </div>
               </div>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
};