import React, { useState, useEffect } from 'react';
import { View } from '../types';

interface NavbarProps {
  currentView: View;
  onNavigate: (view: View) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine navbar background based on view and scroll
  const navBackground = currentView === 'HOME' 
    ? (isScrolled ? 'bg-stone-900/95 backdrop-blur-md shadow-lg border-b border-stone-800' : 'bg-transparent')
    : 'bg-stone-900 shadow-lg border-b border-stone-800';

  const getButtonClass = (view: View) => {
    const baseClass = "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ";
    if (currentView === view) {
      return baseClass + "text-amber-500 bg-amber-900/20";
    }
    return baseClass + "text-stone-300 hover:text-amber-500 hover:bg-stone-800/50";
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navBackground}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 cursor-pointer" onClick={() => onNavigate('HOME')}>
            <span className="text-2xl font-bold text-amber-500 tracking-wider font-display">LITHIC</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <button onClick={() => onNavigate('TIMELINE')} className={getButtonClass('TIMELINE')}>Timeline</button>
              <button onClick={() => onNavigate('ARTIFACTS')} className={getButtonClass('ARTIFACTS')}>Artifacts</button>
              <button onClick={() => onNavigate('TEAM')} className={getButtonClass('TEAM')}>Team</button>
              <button 
                onClick={() => onNavigate('GUIDE')} 
                className={`ml-4 px-4 py-2 rounded-full text-sm font-bold transition-transform transform hover:scale-105 ${
                    currentView === 'GUIDE' 
                    ? 'bg-amber-500 text-stone-900' 
                    : 'bg-amber-600 hover:bg-amber-700 text-stone-900'
                }`}
              >
                Ask Lithos (AI)
              </button>
            </div>
          </div>

          {/* Mobile Hamburger Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-stone-300 hover:text-amber-500 p-2 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-stone-900 border-t border-stone-800 shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button
                onClick={() => {
                  onNavigate('TIMELINE');
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  currentView === 'TIMELINE' ? 'text-amber-500 bg-amber-900/20' : 'text-stone-300 hover:text-amber-500 hover:bg-stone-800/50'
                }`}
              >
                Timeline
              </button>
              <button
                onClick={() => {
                  onNavigate('ARTIFACTS');
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  currentView === 'ARTIFACTS' ? 'text-amber-500 bg-amber-900/20' : 'text-stone-300 hover:text-amber-500 hover:bg-stone-800/50'
                }`}
              >
                Artifacts
              </button>
              <button
                onClick={() => {
                  onNavigate('TEAM');
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  currentView === 'TEAM' ? 'text-amber-500 bg-amber-900/20' : 'text-stone-300 hover:text-amber-500 hover:bg-stone-800/50'
                }`}
              >
                Team
              </button>
              <button
                onClick={() => {
                  onNavigate('GUIDE');
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-full text-base font-bold transition-colors ${
                  currentView === 'GUIDE' ? 'bg-amber-500 text-stone-900' : 'bg-amber-600 hover:bg-amber-700 text-stone-900'
                }`}
              >
                Ask Lithos (AI)
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;