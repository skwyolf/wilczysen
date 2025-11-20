import React from 'react';
import { Reveal } from '../ui/Reveal';
import { Logo } from '../Logo';
import { ViewState } from '../../App';

interface HomeViewProps {
  onNavigate: (view: ViewState) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  return (
    <div className="relative w-full min-h-[calc(100vh-80px)] flex flex-col lg:flex-row">
      
      {/* Central Badge (Desktop only) */}
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 hidden lg:block">
        <div className="bg-white rounded-full p-8 w-48 h-48 flex items-center justify-center shadow-2xl border-4 border-[#F0EFEA]">
           <Logo className="transform scale-90" />
        </div>
      </div>

      {/* LEFT SIDE - HOTEL (WILCZY SEN) */}
      <div className="w-full lg:w-1/2 relative h-[50vh] lg:h-auto group overflow-hidden border-b lg:border-b-0 lg:border-r border-white/20">
        {/* Background Image */}
        <div className="absolute inset-0 bg-[#1F1F1F]">
          <div 
            className="absolute inset-0 opacity-60 transition-transform duration-[2s] ease-out group-hover:scale-105"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6 md:px-12">
           <Reveal direction="up">
              <span className="text-gold font-sans text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Wilczy Sen</span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-4 leading-tight">
                Baza Operacyjna <br/> w Ciechanowie
              </h2>
              <p className="font-sans text-gray-300 text-sm md:text-base max-w-md mx-auto mb-8 font-light leading-relaxed">
                Hotel zoptymalizowany dla biznesu. Cisza, światłowód, regeneracja.
              </p>
              <button 
                onClick={() => onNavigate('hotel')}
                className="px-8 py-3 border border-white text-white font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-[#1F1F1F] transition-all duration-300"
              >
                Sprawdź Pokoje
              </button>
           </Reveal>
        </div>
      </div>

      {/* RIGHT SIDE - RESTAURANT (WILCZY GŁÓD) */}
      <div className="w-full lg:w-1/2 relative h-[50vh] lg:h-auto group overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 bg-[#1F1F1F]">
          <div 
            className="absolute inset-0 opacity-60 transition-transform duration-[2s] ease-out group-hover:scale-105"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6 md:px-12">
           <Reveal direction="up" delay={100}>
              <span className="text-gold font-sans text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Wilczy Głód</span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-4 leading-tight">
                Premium Casual <br/> & Social Dining
              </h2>
              <p className="font-sans text-gray-300 text-sm md:text-base max-w-md mx-auto mb-8 font-light leading-relaxed">
                Więcej niż jedzenie. Pretekst do spotkania przy wspólnym stole.
              </p>
              <button 
                onClick={() => onNavigate('restaurant')}
                className="px-8 py-3 bg-gold text-white border border-gold font-bold text-xs uppercase tracking-widest hover:bg-transparent hover:text-gold transition-all duration-300"
              >
                Zobacz Menu
              </button>
           </Reveal>
        </div>
      </div>

    </div>
  );
};