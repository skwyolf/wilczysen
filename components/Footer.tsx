import React from 'react';
import { Logo } from './Logo';
import { ViewState } from '../App';

interface FooterProps {
  onNavigate: (view: ViewState) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-white py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-2">
             <div className="mb-8">
               <button onClick={() => onNavigate('home')} className="w-max text-left">
                <Logo mode="light" className="!items-start" />
               </button>
             </div>
             <p className="text-gray-400 font-light text-sm max-w-xs leading-relaxed">
               Ucieczka od codzienności. Miejsce stworzone z miłości do natury, ciszy i prostego, pięknego życia.
             </p>
          </div>
          
          <div className="flex flex-col gap-4">
             <span className="font-serif text-lg italic text-white mb-2">Kontakt</span>
             <p className="text-gray-400 text-sm font-light leading-relaxed">
               Ul. Leśna Polana 7<br/>
               34-500 Ciechanów<br/>
               Polska
             </p>
             <a href="mailto:rezerwacje@wilczysen.pl" className="text-white hover:text-gold transition-colors text-sm mt-2 inline-block border-b border-white/20 pb-1 w-max">
               rezerwacje@wilczysen.pl
             </a>
          </div>
          
          <div className="flex flex-col gap-4">
             <span className="font-serif text-lg italic text-white mb-2">Menu</span>
             <button onClick={() => onNavigate('hotel')} className="text-gray-400 hover:text-white text-sm transition-colors text-left">Pokoje</button>
             <button onClick={() => onNavigate('restaurant')} className="text-gray-400 hover:text-white text-sm transition-colors text-left">Kuchnia</button>
             <button onClick={() => onNavigate('business')} className="text-gray-400 hover:text-white text-sm transition-colors text-left">Dla Biznesu</button>
             <button onClick={() => onNavigate('contact')} className="text-gray-400 hover:text-white text-sm transition-colors text-left">Kontakt</button>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
           <p className="font-sans tracking-wide">&copy; {currentYear} Wilczy Sen. Designed with nature.</p>
           <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Instagram</a>
              <a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Facebook</a>
           </div>
        </div>
      </div>
    </footer>
  );
};