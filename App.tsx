import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Background } from './components/Background';
import { HomeView } from './components/views/HomeView';
import { HotelView } from './components/views/HotelView';
import { RestaurantView } from './components/views/RestaurantView';
import { BusinessView } from './components/views/BusinessView';
import { ContactView } from './components/views/ContactView';

export type ViewState = 'home' | 'hotel' | 'restaurant' | 'business' | 'contact';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const renderView = () => {
    switch (currentView) {
      case 'home': return <HomeView onNavigate={setCurrentView} />;
      case 'hotel': return <HotelView onNavigate={setCurrentView} />;
      case 'restaurant': return <RestaurantView onNavigate={setCurrentView} />;
      case 'business': return <BusinessView onNavigate={setCurrentView} />;
      case 'contact': return <ContactView />;
      default: return <HomeView onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col font-sans text-textMain">
      <Background />
      <Navbar currentView={currentView} onNavigate={setCurrentView} />
      <main className="flex-grow z-10 pt-20">
        {renderView()}
      </main>
      <Footer onNavigate={setCurrentView} />
    </div>
  );
};

export default App;