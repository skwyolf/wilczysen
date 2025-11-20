import React from 'react';
import { Reveal } from '../ui/Reveal';
import { ViewState } from '../../App';

interface BusinessViewProps {
  onNavigate: (view: ViewState) => void;
}

export const BusinessView: React.FC<BusinessViewProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-white">
      
      {/* Hero */}
      <section className="bg-[#F0EFEA] pt-32 pb-20 px-6 text-center">
         <Reveal>
            <h1 className="font-serif text-5xl text-[#1F1F1F] mb-6">Dyskrecja. Cisza. Efektywność.</h1>
            <p className="text-textMuted max-w-2xl mx-auto font-light text-lg">
               Przestrzeń na spotkania zarządu, rekrutacje i szkolenia. Alternatywa dla gwarnych, sieciowych hoteli.
            </p>
         </Reveal>
      </section>

      {/* Nora Wilka */}
      <section className="py-24 container mx-auto px-6">
         <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
               <Reveal direction="right">
                  <div className="relative">
                     <div className="absolute -top-4 -left-4 bg-gold text-white px-4 py-2 font-bold uppercase text-xs z-10">Sala VIP</div>
                     <img 
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80" 
                        alt="Meeting Room" 
                        className="rounded-sm shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                     />
                  </div>
               </Reveal>
            </div>
            <div className="w-full lg:w-1/2">
               <Reveal>
                  <h2 className="font-serif text-4xl mb-6 text-[#1F1F1F]">Sala "Nora Wilka"</h2>
                  <p className="text-textMuted mb-6 font-light">
                     Sala w przyziemiu zapewniająca 100% izolacji akustycznej i brak przypadkowych świadków. Idealna na rozmowy, które wymagają ciszy.
                  </p>
                  <ul className="space-y-4 text-sm text-[#1F1F1F] mb-8">
                     <li className="flex items-center gap-3">
                        <span className="w-2 h-2 bg-gold rounded-full"></span>
                        Własne łącze światłowodowe (bezpieczeństwo wideokonferencji)
                     </li>
                     <li className="flex items-center gap-3">
                        <span className="w-2 h-2 bg-gold rounded-full"></span>
                        Rzutnik HD + Ekran
                     </li>
                     <li className="flex items-center gap-3">
                        <span className="w-2 h-2 bg-gold rounded-full"></span>
                        Profesjonalna wentylacja i oświetlenie (brak uczucia zamknięcia)
                     </li>
                  </ul>
                  <button onClick={() => onNavigate('contact')} className="px-6 py-3 border border-[#1F1F1F] text-[#1F1F1F] text-xs font-bold uppercase tracking-widest hover:bg-[#1F1F1F] hover:text-white transition-colors">
                     Zapytaj o termin
                  </button>
               </Reveal>
            </div>
         </div>
      </section>

      {/* Packages */}
      <section className="py-20 bg-[#1F1F1F] text-white">
         <div className="container mx-auto px-6 max-w-5xl">
            <h2 className="text-center font-serif text-3xl mb-16">Pakiety dla Firm</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <Reveal delay={100}>
                  <div className="border border-white/20 p-8 hover:bg-white/5 transition-colors">
                     <h3 className="text-gold font-bold text-xl mb-4">Pakiet Dyskrecja</h3>
                     <p className="text-gray-400 text-sm mb-6">Idealny na poufne rekrutacje lub negocjacje.</p>
                     <ul className="text-sm space-y-2 mb-8 text-gray-300">
                        <li>• Wynajem sali na 4h</li>
                        <li>• Serwis kawowy ciągły</li>
                        <li>• Lunch biznesowy</li>
                     </ul>
                  </div>
               </Reveal>
               <Reveal delay={200}>
                  <div className="border border-white/20 p-8 hover:bg-white/5 transition-colors">
                     <h3 className="text-gold font-bold text-xl mb-4">Pakiet Szkoleniowy</h3>
                     <p className="text-gray-400 text-sm mb-6">Kompleksowe rozwiązanie dla zespołów.</p>
                     <ul className="text-sm space-y-2 mb-8 text-gray-300">
                        <li>• Sala na cały dzień</li>
                        <li>• Pełne wyżywienie (Lunch + Kolacja)</li>
                        <li>• Nocleg ze śniadaniem</li>
                     </ul>
                  </div>
               </Reveal>
            </div>
         </div>
      </section>

      {/* Why HR */}
      <section className="py-24 container mx-auto px-6 text-center">
         <Reveal>
            <h2 className="font-serif text-3xl mb-12 text-[#1F1F1F]">Dlaczego HR wybiera Wilczy Sen?</h2>
         </Reveal>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <Reveal delay={100}>
               <div className="p-6">
                  <h4 className="font-bold mb-3">Jedna Faktura</h4>
                  <p className="text-sm text-textMuted">Sala, lunch, nocleg na jednym dokumencie. Proste rozliczenie delegacji.</p>
               </div>
            </Reveal>
            <Reveal delay={200}>
               <div className="p-6">
                  <h4 className="font-bold mb-3">Standard Premium</h4>
                  <p className="text-sm text-textMuted">Brak "wstydu noclegowego". Twoi goście śpią w nowych, czystych pokojach.</p>
               </div>
            </Reveal>
            <Reveal delay={300}>
               <div className="p-6">
                  <h4 className="font-bold mb-3">Bezpieczeństwo</h4>
                  <p className="text-sm text-textMuted">Brak wesel i imprez masowych w trakcie Twojego szkolenia. Tylko cisza.</p>
               </div>
            </Reveal>
         </div>
      </section>

      {/* Footer CTA */}
      <div className="bg-gray-100 py-12 text-center border-t border-gray-200">
         <p className="font-serif text-xl text-[#1F1F1F] mb-6">Zorganizuj spotkanie bez ryzyka wpadki.</p>
         <button onClick={() => onNavigate('contact')} className="bg-accent text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-[#1F1F1F] transition-colors shadow-lg">
            Pobierz ofertę dla firm (PDF)
         </button>
      </div>
    </div>
  );
};