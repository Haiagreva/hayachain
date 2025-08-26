
import React, { useState } from 'react';
import { ViewType } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import RegistryView from './components/RegistryView';
import ProducerView from './components/ProducerView';
import VerifierView from './components/VerifierView';
import VerifyView from './components/VerifyView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'registry':
        return <RegistryView />;
      case 'producer':
        return <ProducerView />;
      case 'verifier':
        return <VerifierView />;
      case 'verify':
        return <VerifyView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg-dark text-text-primary font-sans">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
