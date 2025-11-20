import React from 'react';
import { Reveal } from '../ui/Reveal';
import { ViewState } from '../../App';

interface RestaurantViewProps {
  onNavigate: (view: ViewState) => void;
}

export const RestaurantView: React.FC<RestaurantViewProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-[#1F1F1F] text-[#E6E4DE]">
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
           <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1500&q=80" 
            alt="Dark Moody Food" 
            className="w-full h-full object-cover opacity-40"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-[#1F1F1F] via-transparent to-[#1F1F1F]/80"></div>
        </div>
        
        <div className="relative z-10 text-center px-6">
           <Reveal>
             <h1 className="font-serif text-6xl md:text-8xl text-gold mb-4">Wilczy Głód</h1>
             <p className="text-xl uppercase tracking-[0.3em] font-light mb-8">Pierwszy Social Dining w Ciechanowie</p>
             <p className="max-w-xl mx-auto text-gray-400 font-light leading-relaxed">
                Tu nie chodzi o "najedzenie się pod korek". Chodzi o czas spędzony razem. Odkryj smaki, którymi chcesz się dzielić.
             </p>
           </Reveal>
        </div>
      </section>

      {/* Two Faces Section */}
      <section className="py-24 container mx-auto px-6">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Card 1 */}
            <Reveal direction="right">
               <div className="bg-[#2A2A2A] p-12 h-full border border-white/5 hover:border-gold/30 transition-colors group">
                  <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Poniedziałek – Piątek</div>
                  <h3 className="font-serif text-4xl text-white mb-6 italic">Biznes & A la Carte</h3>
                  <p className="text-gray-400 font-light leading-relaxed mb-8">
                     Szybki Lunch Biznesowy (serwis w 15 min) dla zapracowanych. 
                     Wieczorem elegancka kolacja: Sandacz, Kaczka, Schabowy z kością na porcelanie.
                     Klasa, styl i szacunek do produktu.
                  </p>
                  <ul className="text-gold text-sm space-y-2 mb-8">
                     <li>✓ Lunch serwowany 12:00 - 16:00</li>
                     <li>✓ Idealne na spotkania biznesowe</li>
                  </ul>
               </div>
            </Reveal>

            {/* Card 2 */}
            <Reveal direction="left">
               <div className="bg-white text-[#1F1F1F] p-12 h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-gold text-white text-xs font-bold px-4 py-2 uppercase">Sobota</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Wilcza Uczta</div>
                  <h3 className="font-serif text-4xl mb-6 italic">Autorska Deska Wilka</h3>
                  <p className="text-textMuted font-light leading-relaxed mb-8">
                     Żebra wołowe, policzki, rzemieślnicze dodatki. Jedna deska na środek stołu dla całej ekipy. 
                     Zabierz znajomych tam, gdzie jest klasa, ale nie ma "kija w tyłku".
                  </p>
                  <button onClick={() => onNavigate('contact')} className="bg-[#1F1F1F] text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors">
                     Rezerwuj Stolik
                  </button>
               </div>
            </Reveal>
         </div>
      </section>

      {/* FAQ / Social Proof */}
      <section className="py-20 bg-[#1A1A1A] border-t border-white/5">
         <div className="container mx-auto px-6 max-w-4xl text-center">
            <Reveal>
               <h2 className="font-serif text-3xl text-gold mb-12">Częste pytania</h2>
            </Reveal>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
               <Reveal delay={100}>
                  <div>
                     <h4 className="font-bold text-white mb-2">Dlaczego warto zapłacić więcej?</h4>
                     <p className="text-gray-400 text-sm font-light">
                        Bo płacisz za jakość produktu (nie mrozimy mięsa, sprowadzamy je od lokalnych rzeźników) i autorskie receptury naszego Szefa Kuchni.
                     </p>
                  </div>
               </Reveal>
               <Reveal delay={200}>
                  <div>
                     <h4 className="font-bold text-white mb-2">Czy się najem?</h4>
                     <p className="text-gray-400 text-sm font-light">
                        Gwarantujemy sytość bez uczucia ciężkości. Nasze porcje są zbalansowane, a Deska Wilka to wyzwanie nawet dla największych głodomórów.
                     </p>
                  </div>
               </Reveal>
            </div>
         </div>
      </section>

      {/* Footer CTA */}
      <div className="bg-gold py-4 text-center">
         <p className="text-[#1F1F1F] font-bold text-sm uppercase tracking-widest">
            Ilość Desek Wilka w soboty jest limitowana. <button onClick={() => onNavigate('contact')} className="underline ml-2 hover:text-white">Zarezerwuj stolik teraz.</button>
         </p>
      </div>

    </div>
  );
};