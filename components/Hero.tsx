import React from 'react';
import { Reveal } from './ui/Reveal';
import { Logo } from './Logo';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-32 pb-20 overflow-visible">
      {/* Badge Logo - Absolute Positioned in Center (Desktop) or Top (Mobile) */}
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 hidden lg:block">
        <div className="bg-white rounded-full p-8 w-64 h-64 flex items-center justify-center shadow-2xl border border-gray-100">
           <Logo />
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-stretch min-h-[600px]">
          
          {/* Left Content */}
          <div className="w-full lg:w-1/2 lg:pr-24 flex flex-col justify-center items-start text-left order-2 lg:order-1 pt-12 lg:pt-0">
            <Reveal>
              <div className="inline-block mb-6">
                 <span className="font-sans text-xs font-bold uppercase tracking-[0.3em] text-accent border-b border-accent/30 pb-1">
                   Zapraszamy do natury
                 </span>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <h1 className="font-serif font-medium text-5xl md:text-7xl xl:text-8xl text-[#1F1F1F] mb-8 leading-[1.1]">
                Odpocznij <br/>
                <span className="italic text-accent">w rytmie</span> lasu.
              </h1>
            </Reveal>

            <Reveal delay={400}>
              <p className="font-sans text-lg text-textMuted max-w-md mb-12 leading-relaxed font-light">
                Wilczy Sen to miejsce, gdzie czas zwalnia. Odkryj luksus ukryty w sercu dzikiej przyrody. Cisza, komfort i niezapomniane widoki.
              </p>
            </Reveal>

            <Reveal delay={600}>
              <div className="flex flex-col sm:flex-row gap-6 w-full">
                <a 
                  href="#book" 
                  className="px-10 py-4 bg-[#1F1F1F] text-white font-sans text-xs font-bold uppercase tracking-widest hover:bg-accent transition-all duration-500 shadow-lg shadow-gray-200 hover:shadow-xl"
                >
                  Sprawdź dostępność
                </a>
                <div className="flex flex-col justify-center">
                    <span className="font-serif italic text-xl text-[#1F1F1F]">Śniadania</span>
                    <span className="text-xs text-textMuted uppercase tracking-wider">Pn - Pt: 7:00 - 10:00</span>
                    <span className="text-xs text-textMuted uppercase tracking-wider">Sob - Nd: 8:00 - 10:00</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Image/Visual */}
          <div className="w-full lg:w-1/2 relative order-1 lg:order-2 min-h-[400px] lg:min-h-auto">
             {/* Mobile Badge */}
             <div className="absolute -bottom-12 right-4 z-20 lg:hidden">
               <div className="bg-white rounded-full p-4 w-40 h-40 flex items-center justify-center shadow-xl border border-gray-100">
                 <Logo className="transform scale-75" />
               </div>
             </div>

            <Reveal delay={300} direction="left" width="100%">
               <div className="relative w-full h-full min-h-[400px] lg:h-[700px]">
                  {/* Main Image Shape */}
                  <div className="absolute inset-0 bg-[#6E8B74] lg:rounded-tl-[100px] lg:rounded-bl-[100px] overflow-hidden shadow-2xl">
                     <div className="absolute inset-0 opacity-80 mix-blend-overlay bg-[url('https://images.unsplash.com/photo-1615108395338-93d9636d0958?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center"></div>
                     <div className="absolute inset-0 bg-gradient-to-t from-[#1F1F1F]/40 to-transparent"></div>
                  </div>
               </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};
