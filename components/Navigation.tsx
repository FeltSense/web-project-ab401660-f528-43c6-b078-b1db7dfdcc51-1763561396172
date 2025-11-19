"use client";

import { useState, useEffect } from 'react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-slate-900/95 backdrop-blur-md shadow-2xl py-4' 
        : 'bg-gradient-to-b from-slate-900/80 to-transparent backdrop-blur-sm py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Section */}
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg blur opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-br from-amber-500 to-amber-700 p-2.5 rounded-lg transform group-hover:scale-105 transition-transform duration-300">
                <svg className="w-7 h-7 text-slate-900" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 9v12h7v-6h6v6h7V9l-10-7zm8 17h-3v-6H7v6H4V9.5l8-5.6 8 5.6V19z"/>
                </svg>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white tracking-tight">Luxe Estate</span>
              <span className="text-xs text-amber-400 tracking-widest uppercase">Properties</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <a href="#properties" className="relative px-5 py-2.5 text-white font-medium text-sm tracking-wide group overflow-hidden rounded-lg">
              <span className="relative z-10 group-hover:text-amber-400 transition-colors duration-300">Properties</span>
              <div className="absolute inset-0 bg-white/5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </a>
            <a href="#exclusive" className="relative px-5 py-2.5 text-white font-medium text-sm tracking-wide group overflow-hidden rounded-lg">
              <span className="relative z-10 group-hover:text-amber-400 transition-colors duration-300">Exclusive Listings</span>
              <div className="absolute inset-0 bg-white/5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </a>
            <a href="#neighborhoods" className="relative px-5 py-2.5 text-white font-medium text-sm tracking-wide group overflow-hidden rounded-lg">
              <span className="relative z-10 group-hover:text-amber-400 transition-colors duration-300">Neighborhoods</span>
              <div className="absolute inset-0 bg-white/5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </a>
            <a href="#services" className="relative px-5 py-2.5 text-white font-medium text-sm tracking-wide group overflow-hidden rounded-lg">
              <span className="relative z-10 group-hover:text-amber-400 transition-colors duration-300">Services</span>
              <div className="absolute inset-0 bg-white/5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </a>
            <a href="#about" className="relative px-5 py-2.5 text-white font-medium text-sm tracking-wide group overflow-hidden rounded-lg">
              <span className="relative z-10 group-hover:text-amber-400 transition-colors duration-300">About</span>
              <div className="absolute inset-0 bg-white/5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href="#contact" className="px-6 py-2.5 text-white font-medium text-sm tracking-wide hover:text-amber-400 transition-colors duration-300">
              Contact
            </a>
            <a href="#schedule" className="relative group overflow-hidden px-8 py-3 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 font-bold text-sm tracking-wide shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-105">
              <span className="relative z-10">Schedule Viewing</span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors duration-300"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-500 ${
          mobileMenuOpen ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0'
        }`}>
          <div className="flex flex-col space-y-2 pb-4 bg-slate-800/50 backdrop-blur-md rounded-xl p-4 border border-white/10">
            <a href="#properties" className="px-4 py-3 text-white font-medium hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300">
              Properties
            </a>
            <a href="#exclusive" className="px-4 py-3 text-white font-medium hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300">
              Exclusive Listings
            </a>
            <a href="#neighborhoods" className="px-4 py-3 text-white font-medium hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300">
              Neighborhoods
            </a>
            <a href="#services" className="px-4 py-3 text-white font-medium hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300">
              Services
            </a>
            <a href="#about" className="px-4 py-3 text-white font-medium hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300">
              About
            </a>
            <a href="#contact" className="px-4 py-3 text-white font-medium hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-300">
              Contact
            </a>
            <a href="#schedule" className="mt-2 px-6 py-3 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 font-bold text-center shadow-xl hover:shadow-2xl transition-all duration-300">
              Schedule Viewing
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}