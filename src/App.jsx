import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PropertySearch from './components/PropertySearch';
import Features from './components/Features';
import Subscriptions from './components/Subscriptions';
import Footer from './components/Footer';
import OnboardingModal from './components/OnboardingModal';
import { ToastContainer } from './components/Toast';
import { UserProvider } from './context/UserContext';
import { PropertyProvider } from './context/PropertyContext';
import { useToast } from './hooks/useToast';

function App() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const { toasts, removeToast } = useToast();

  useEffect(() => {
    // Check if user has completed onboarding
    const hasCompletedOnboarding = localStorage.getItem('realtyai_onboarding_complete');
    if (!hasCompletedOnboarding) {
      setShowOnboarding(true);
    }
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('realtyai_onboarding_complete', 'true');
    setShowOnboarding(false);
  };

  return (
    <UserProvider>
      <PropertyProvider>
        <div className="App">
          <Header />
          <Hero onGetStarted={() => setShowOnboarding(true)} />
          <PropertySearch />
          <Features />
          <Subscriptions />
          <Footer />
          
          {showOnboarding && (
            <OnboardingModal onComplete={handleOnboardingComplete} />
          )}
          
          <ToastContainer toasts={toasts} onRemoveToast={removeToast} />
        </div>
      </PropertyProvider>
    </UserProvider>
  );
}

export default App;
