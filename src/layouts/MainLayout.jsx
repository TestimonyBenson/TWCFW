import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import logo from '../assets/logo.png'; 

export default function MainLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* Navigation */}
      <nav className="border-b border-[#EAE5DF] bg-[#FBF9F6]/95 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo Section (Also links to Home) */}
          <Link to="/" onClick={closeMenu} className="flex items-center hover:opacity-80 transition-opacity z-50">
            <img 
              src={logo} 
              alt="The Wellness Center Logo" 
              className="h-14 md:h-16 w-auto object-contain" 
            />
          </Link>

          {/* Desktop Links (The Vision restored) */}
          <div className="hidden md:flex items-center space-x-8 text-sm tracking-widest uppercase opacity-85">
            <Link to="/" className="hover:text-[#FF9800] transition-colors">The Vision</Link>
            <Link to="/areas-of-healing" className="hover:text-[#FF9800] transition-colors">Areas of Healing</Link>
            <Link to="/request-consultation" className="hover:text-[#FF9800] transition-colors">Private Consultation</Link>
            <Link 
              to="/request-consultation" 
              className="bg-[#FF9800] text-white px-6 py-2.5 text-xs tracking-widest uppercase hover:bg-[#E68A00] transition-all duration-300 rounded-sm shadow-sm"
            >
              Begin Journey
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button 
            onClick={toggleMenu}
            className="md:hidden p-2 text-[#5D4037] focus:outline-none z-50"
            aria-label="Toggle Menu"
          >
            <div className="w-6 flex flex-col items-end gap-1.5">
              <span className={`block h-[2px] bg-current transition-all duration-300 ${isMobileMenuOpen ? 'w-6 rotate-45 translate-y-[8px]' : 'w-6'}`}></span>
              <span className={`block h-[2px] bg-current transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'w-5'}`}></span>
              <span className={`block h-[2px] bg-current transition-all duration-300 ${isMobileMenuOpen ? 'w-6 -rotate-45 -translate-y-[8px]' : 'w-4'}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Dropdown Menu (The Vision restored) */}
        <div 
          className={`md:hidden absolute top-20 left-0 w-full bg-[#FBF9F6] border-b border-[#EAE5DF] shadow-lg transition-all duration-300 ease-in-out overflow-hidden ${
            isMobileMenuOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="flex flex-col px-6 py-4 space-y-4 text-sm tracking-widest uppercase text-[#5D4037]">
            <Link 
              to="/" 
              onClick={closeMenu}
              className="block py-2 border-b border-[#EAE5DF]/50 hover:text-[#FF9800] transition-colors"
            >
              The Vision
            </Link>
            <Link 
              to="/areas-of-healing" 
              onClick={closeMenu}
              className="block py-2 border-b border-[#EAE5DF]/50 hover:text-[#FF9800] transition-colors"
            >
              Areas of Healing
            </Link>
            <Link 
              to="/request-consultation" 
              onClick={closeMenu}
              className="block py-2 border-b border-[#EAE5DF]/50 hover:text-[#FF9800] transition-colors"
            >
              Private Consultation
            </Link>
            <Link 
              to="/request-consultation" 
              onClick={closeMenu}
              className="block py-3 mt-2 text-center bg-[#FF9800] text-white rounded-sm hover:bg-[#E68A00] transition-colors"
            >
              Begin Journey
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Page Content Injected Here */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#5D4037] text-[#FBF9F6] text-xs tracking-wider py-12 mt-auto">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-6 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4 opacity-80">
            <p>© {new Date().getFullYear()} The Wellness Center. All Rights Reserved.</p>
            <span className="hidden sm:inline">|</span>
            <Link to="/privacy-policy" className="hover:text-[#FF9800] transition-colors">Privacy Policy</Link>
          </div>
          <p className="italic font-serif text-sm text-[#87CEEB]">"Step Forward and Drink from the Well..."</p>
        </div>
      </footer>
    </div>
  );
}