import React from 'react';
import { Reveal } from '../ui/Reveal';

export const ContactView: React.FC = () => {
  return (
    <div className="w-full bg-[#F0EFEA] pt-20">
      <section className="container mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Info & Map */}
          <div className="w-full lg:w-1/2">
            <Reveal>
               <h1 className="font-serif text-5xl text-[#1F1F1F] mb-8">Skontaktuj się</h1>
               <div className="space-y-8 mb-12">
                  <div>
                     <h3 className="font-bold text-accent uppercase tracking-widest text-xs mb-2">Recepcja (24/7)</h3>
                     <p className="text-xl text-[#1F1F1F]">+48 123 456 789</p>
                     <p className="text-textMuted">rezerwacje@wilczysen.pl</p>
                  </div>
                  <div>
                     <h3 className="font-bold text-accent uppercase tracking-widest text-xs mb-2">Manager Restauracji</h3>
                     <p className="text-xl text-[#1F1F1F]">+48 987 654 321</p>
                     <p className="text-textMuted">restauracja@wilczysen.pl</p>
                  </div>
                  <div>
                     <h3 className="font-bold text-accent uppercase tracking-widest text-xs mb-2">Adres</h3>
                     <p className="text-textMuted text-lg">Ul. Leśna Polana 7, 34-500 Ciechanów</p>
                     <p className="text-sm text-gray-400 mt-1">(Blisko strefy przemysłowej)</p>
                  </div>
               </div>
            </Reveal>
            
            {/* Map Placeholder */}
            <Reveal delay={200}>
               <div className="w-full h-64 bg-gray-200 rounded-sm overflow-hidden shadow-inner relative">
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-bold tracking-widest uppercase">
                     Mapa Google
                  </div>
                  <iframe 
                    title="map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2443.0!2d20.47!3d52.87!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDUyJzEyLjAiTiAyMMKwMjgnMTIuMCJF!5e0!3m2!1sen!2spl!4v1600000000000!5m2!1sen!2spl" 
                    width="100%" 
                    height="100%" 
                    style={{border:0, filter: 'grayscale(100%) contrast(1.2) opacity(0.7)'}} 
                    allowFullScreen={false} 
                    loading="lazy"
                  ></iframe>
               </div>
            </Reveal>
          </div>

          {/* Form */}
          <div className="w-full lg:w-1/2 bg-white p-8 md:p-12 shadow-xl rounded-sm">
            <Reveal direction="left">
               <h2 className="font-serif text-3xl mb-8 text-[#1F1F1F]">Napisz do nas</h2>
               <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Imię</label>
                        <input type="text" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-accent bg-transparent transition-colors" />
                     </div>
                     <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Nazwisko</label>
                        <input type="text" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-accent bg-transparent transition-colors" />
                     </div>
                  </div>
                  
                  <div>
                     <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Email</label>
                     <input type="email" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-accent bg-transparent transition-colors" />
                  </div>

                  <div>
                     <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Temat</label>
                     <select className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-accent bg-transparent transition-colors text-[#1F1F1F]">
                        <option>Rezerwacja pokoju</option>
                        <option>Rezerwacja stolika</option>
                        <option>Oferta dla firmy</option>
                        <option>Inne</option>
                     </select>
                  </div>

                  <div>
                     <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Wiadomość</label>
                     <textarea rows={4} className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-accent bg-transparent transition-colors"></textarea>
                  </div>

                  <button type="button" className="w-full bg-[#1F1F1F] text-white py-4 font-bold uppercase tracking-widest hover:bg-accent transition-colors mt-4">
                     Wyślij Wiadomość
                  </button>
               </form>
            </Reveal>
          </div>

        </div>
      </section>
    </div>
  );
};