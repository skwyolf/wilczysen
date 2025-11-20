import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { ViewState } from '../App';

interface NavbarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; view: ViewState }[] = [
    { label: 'Hotel', view: 'hotel' },
    { label: 'Restauracja', view: 'restaurant' },
    { label: 'Dla Biznesu', view: 'business' },
    { label: 'Kontakt', view: 'contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 border-b ${
        isScrolled || mobileMenuOpen
          ? 'bg-[#F0EFEA]/95 backdrop-blur-md border-[#1F1F1F]/5 py-2 shadow-sm' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => onNavigate('home')} className="group transform transition-transform duration-300 hover:scale-105 origin-left">
          <div className="flex items-center gap-2">
             <span className="font-serif font-bold text-xl tracking-widest text-[#1F1F1F]">WILCZY SEN</span>
          </div>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.view}
              onClick={() => onNavigate(link.view)}
              className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
                currentView === link.view ? 'text-accent border-b border-accent' : 'text-textMain hover:text-accent'
              }`}
            >
              {link.label}
            </button>
          ))}
          
          <button 
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 rounded-sm bg-[#1F1F1F] text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors duration-500"
          >
            Rezerwacja
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#1F1F1F] p-2"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              {mobileMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#F0EFEA] border-b border-gray-200 py-4 flex flex-col items-center gap-4 shadow-lg">
           {navLinks.map((link) => (
            <button
              key={link.view}
              onClick={() => {
                onNavigate(link.view);
                setMobileMenuOpen(false);
              }}
              className="text-sm font-bold uppercase tracking-widest text-textMain hover:text-accent py-2"
            >
              {link.label}
            </button>
          ))}
           <button 
            onClick={() => {
              onNavigate('contact');
              setMobileMenuOpen(false);
            }}
            className="mt-2 px-8 py-3 rounded-sm bg-[#1F1F1F] text-white text-xs font-bold uppercase tracking-widest"
          >
            Rezerwacja
          </button>
        </div>
      )}
    </nav>
  );
};