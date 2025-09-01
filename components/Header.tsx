
import React from 'react';
import { ViewType } from '../types';
import { LogoIcon } from './icons/Icons';

interface HeaderProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
}

const NavLink: React.FC<{
  label: string;
  viewName: ViewType;
  currentView: ViewType;
  onClick: () => void;
}> = ({ label, viewName, currentView, onClick }) => {
  const isActive = currentView === viewName;
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
        isActive ? 'text-primary bg-primary/10' : 'text-text-secondary hover:text-text-primary hover:bg-bg-lighter/60'
      }`}
    >
      {label}
    </button>
  );
};

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
  const navItems: { label: string; view: ViewType }[] = [
    { label: 'Dashboard', view: 'dashboard' },
    { label: 'Certificate Registry', view: 'registry' },
    { label: 'Producer Portal', view: 'producer' },
    { label: 'Verifier Portal', view: 'verifier' },
    { label: 'Verify Certificate', view: 'verify' },
  ];

  return (
    <header className="bg-bg-light/80 backdrop-blur-sm sticky top-0 z-50 border-b border-bg-lighter">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <LogoIcon className="h-8 w-8 text-primary" />
            </div>
            <div className="ml-3">
                <h1 className="text-xl font-bold text-text-primary">VoltLedger</h1>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.view}
                  label={item.label}
                  viewName={item.view}
                  currentView={currentView}
                  onClick={() => setCurrentView(item.view)}
                />
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
