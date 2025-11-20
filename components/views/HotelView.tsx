import React from 'react';
import { Reveal } from '../ui/Reveal';
import { ViewState } from '../../App';

interface HotelViewProps {
  onNavigate: (view: ViewState) => void;
}

export const HotelView: React.FC<HotelViewProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-[#F0EFEA]">
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6 lg:px-24">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-full lg:w-1/2">
              <Reveal>
                <span className="text-accent font-bold tracking-widest text-xs uppercase mb-2 block">Smart & Fast</span>
                <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#1F1F1F] mb-6 leading-[1.1]">
                  Wyśpij się. <br/> Popracuj. <br/> <span className="italic text-gold">Jedź dalej.</span>
                </h1>
                <p className="text-textMuted text-lg font-light leading-relaxed mb-8 max-w-lg">
                  Nie jesteśmy domem weselnym. Jesteśmy Twoją strefą ciszy w podróży służbowej. Zoptymalizowani pod kątem efektywnego wypoczynku.
                </p>
                <button onClick={() => onNavigate('contact')} className="bg-[#1F1F1F] text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors">
                  Rezerwuj Pobyt
                </button>
              </Reveal>
            </div>
            <div className="w-full lg:w-1/2 relative">
              <Reveal direction="left">
                <div className="aspect-[4/5] bg-gray-200 overflow-hidden relative rounded-sm shadow-xl">
                   <img 
                    src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=80" 
                    alt="Minimalist Hotel Room" 
                    className="object-cover w-full h-full"
                   />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Icons */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {[
              {
                title: "Logistyka Pracy",
                desc: "Szybkie Wi-Fi (Światłowód) + Wygodne biurko w każdym pokoju.",
                icon: (
                  <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                )
              },
              {
                title: "Meldunek Hybrydowy",
                desc: "Recepcja do 21:00 lub wejście na kod 24/7. Ty wybierasz.",
                icon: (
                   <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11.536 19.464a3 3 0 01-.879.879l-4.242.606a1 1 0 01-1.213-1.213l.606-4.242a3 3 0 01.879-.879l4.757-4.757a6 6 0 117.743-5.743z" /></svg>
                )
              },
              {
                title: "Nowy Standard",
                desc: "18 fabrycznie nowych pokoi. Gwarancja czystości i nowoczesnej łazienki.",
                icon: (
                  <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
                )
              }
            ].map((item, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="flex flex-col items-start p-6 hover:bg-gray-50 transition-colors rounded-lg">
                  <div className="mb-4 p-3 bg-background rounded-full">{item.icon}</div>
                  <h3 className="font-serif text-xl mb-3 text-[#1F1F1F]">{item.title}</h3>
                  <p className="text-sm text-textMuted font-light">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Unique Value - Lunchbox */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#1F1F1F]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2">
              <Reveal>
                <img 
                  src="https://images.unsplash.com/photo-1593011940610-c63f7898389c?auto=format&fit=crop&w=1000&q=80" 
                  alt="Lunchbox and Coffee" 
                  className="rounded shadow-2xl" 
                />
              </Reveal>
            </div>
            <div className="w-full md:w-1/2 text-white">
               <Reveal>
                <h2 className="font-serif text-4xl md:text-5xl mb-6">Wyjeżdżasz skoro świt?</h2>
                <div className="w-16 h-1 bg-gold mb-6"></div>
                <p className="text-gray-300 font-light text-lg mb-8 leading-relaxed">
                  Jako jedyni w Ciechanowie oferujemy pełnowartościowy <strong className="text-white font-normal">Lunchbox 24/7</strong>. 
                  Odbierz śniadanie i kawę nawet o 4:00 rano. Nie musisz szukać otwartej stacji benzynowej.
                </p>
                <button onClick={() => onNavigate('contact')} className="text-gold border-b border-gold pb-1 hover:text-white hover:border-white transition-colors text-sm font-bold uppercase tracking-widest">
                  Zapytaj o szczegóły
                </button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms List */}
      <section className="py-24 container mx-auto px-6">
         <div className="text-center mb-16">
            <Reveal>
              <h2 className="font-serif text-4xl mb-4">Wybierz swój komfort</h2>
              <p className="text-textMuted">Wszystkie pokoje wyposażone w materace klasy premium dla pełnej regeneracji.</p>
            </Reveal>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { name: "Jedynka (Biznes)", price: "Idealny dla solistów" },
              { name: "Dwójka (Twin/King)", price: "Przestrzeń dla dwojga" },
              { name: "Apartament", price: "Luksus i przestrzeń" }
            ].map((room, i) => (
               <Reveal key={i} delay={i * 100}>
                  <div className="bg-white border border-gray-100 p-8 hover:shadow-xl transition-shadow group">
                     <h3 className="font-serif text-2xl mb-2 group-hover:text-accent transition-colors">{room.name}</h3>
                     <p className="text-textMuted text-sm mb-6">{room.price}</p>
                     <div className="h-px w-full bg-gray-100 mb-6"></div>
                     <ul className="text-sm text-gray-500 space-y-2 font-light mb-8">
                        <li>• Biurko do pracy</li>
                        <li>• Szybkie Wi-Fi</li>
                        <li>• Prywatna łazienka</li>
                        <li>• Zestaw do kawy</li>
                     </ul>
                     <button onClick={() => onNavigate('contact')} className="w-full py-3 border border-[#1F1F1F] text-[#1F1F1F] text-xs font-bold uppercase hover:bg-[#1F1F1F] hover:text-white transition-colors">
                        Wybierz
                     </button>
                  </div>
               </Reveal>
            ))}
         </div>
      </section>

      {/* Footer CTA */}
      <div className="bg-accent/10 py-12 text-center">
         <p className="font-serif text-xl text-[#1F1F1F] mb-4">Planujesz regularne przyjazdy do Cedrob lub Fanar?</p>
         <button onClick={() => onNavigate('contact')} className="text-accent font-bold border-b-2 border-accent hover:text-[#1F1F1F] hover:border-[#1F1F1F] transition-colors pb-1 uppercase tracking-widest text-xs">
            Zapytaj o stawki korporacyjne
         </button>
      </div>
    </div>
  );
};