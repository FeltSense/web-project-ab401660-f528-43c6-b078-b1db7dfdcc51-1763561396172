"use client";

import { useState } from 'react';

export default function Hero() {
  const [searchType, setSearchType] = useState('buy');

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop"
          alt="Luxury Real Estate"
          className="w-full h-full object-cover scale-105"
        />
        {/* Multi-layer Gradient Overlay for Luxury Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/85 via-slate-800/70 to-amber-900/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent"></div>
        
        {/* Animated Particles Effect */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-amber-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 w-full">
        
        {/* Luxury Badge */}
        <div className="flex justify-center mb-8 animate-fade-in">
          <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500/20 to-amber-600/20 backdrop-blur-md border border-amber-400/30 shadow-2xl">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
            <span className="text-amber-300 font-semibold text-sm tracking-widest uppercase">Premium Real Estate</span>
            <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
        </div>

        {/* Main Heading */}
        <div className="text-center mb-8 space-y-6">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight">
            Discover Your
            <span className="block mt-2 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 bg-clip-text text-transparent drop-shadow-2xl">
              Dream Estate
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
            Exclusive collection of the world's most prestigious properties, 
            <span className="text-amber-400 font-medium"> curated for the discerning few</span>
          </p>
        </div>

        {/* Stats Bar */}
        <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
          <div className="flex items-center space-x-3 px-6 py-3 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
            <div className="text-3xl font-bold text-amber-400">500+</div>
            <div className="text-sm text-gray-300 leading-tight">
              <div className="font-semibold">Luxury Homes</div>
              <div className="text-gray-400">Available</div>
            </div>
          </div>
          <div className="flex items-center space-x-3 px-6 py-3 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
            <div className="text-3xl font-bold text-amber-400">$2B+</div>
            <div className="text-sm text-gray-300 leading-tight">
              <div className="font-semibold">Properties Sold</div>
              <div className="text-gray-400">Last Year</div>
            </div>
          </div>
          <div className="flex items-center space-x-3 px-6 py-3 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
            <div className="text-3xl font-bold text-amber-400">98%</div>
            <div className="text-sm text-gray-300 leading-tight">
              <div className="font-semibold">Client Satisfaction</div>
              <div className="text-gray-400">Rating</div>
            </div>
          </div>
        </div>

        {/* Search Card */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
            
            {/* Search Type Tabs */}
            <div className="flex flex-wrap gap-3 mb-8 justify-center">
              <button 
                onClick={() => setSearchType('buy')}
                className={`px-8 py-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 transform hover:scale-105 ${
                  searchType === 'buy' 
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 shadow-xl shadow-amber-500/30' 
                    : 'bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                Buy Property
              </button>
              <button 
                onClick={() => setSearchType('rent')}
                className={`px-8 py-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 transform hover:scale-105 ${
                  searchType === 'rent' 
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 shadow-xl shadow-amber-500/30' 
                    : 'bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                Rent Property
              </button>
              <button 
                onClick={() => setSearchType('sell')}
                className={`px-8 py-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 transform hover:scale-105 ${
                  searchType === 'sell' 
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 shadow-xl shadow-amber-500/30' 
                    : 'bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                Sell Property
              </button>
            </div>

            {/* Search Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="lg:col-span-2">
                <label className="block text-amber-300 text-sm font-semibold mb-2 tracking-wide">Location</label>
                <input 
                  type="text" 
                  placeholder="City, neighborhood or ZIP code"
                  className="w-full px-6 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                />
              </div>
              <div>
                <label className="block text-amber-300 text-sm font-semibold mb-2 tracking-wide">Property Type</label>
                <select className="w-full px-6 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 appearance-none cursor-pointer">
                  <option className="bg-slate-800 text-white">All Types</option>
                  <option className="bg-slate-800 text-white">Villa</option>
                  <option className="bg-slate-800 text-white">Penthouse</option>
                  <option className="bg-slate-800 text-white">Estate</option>
                  <option className="bg-slate-800 text-white">Mansion</option>
                </select>
              </div>
              <div>
                <label className="block text-amber-300 text-sm font-semibold mb-2 tracking-wide">Price Range</label>
                <select className="w-full px-6 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 appearance-none cursor-pointer">
                  <option className="bg-slate-800 text-white">Any Price</option>
                  <option className="bg-slate-800 text-white">$500K - $1M</option>
                  <option className="bg-slate-800 text-white">$1M - $3M</option>
                  <option className="bg-slate-800 text-white">$3M - $5M</option>
                  <option className="bg-slate-800 text-white">$5M+</option>
                </select>
              </div>
            </div>

            {/* Search Button */}
            <button className="w-full mt-6 px-8 py-5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 font-bold text-lg tracking-wide shadow-2xl shadow-amber-500/40 hover:shadow-amber-500/60 transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center space-x-3 group">
              <span>Search Luxury Properties</span>
              <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center items-center gap-6 mt-12">
          <a href="#featured" className="flex items-center space-x-2 text-white hover:text-amber-400 transition-colors duration-300 group">
            <span className="text-sm font-medium tracking-wide">View Featured Properties</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <div className="w-px h-6 bg-white/20"></div>
          <a href="#agents" className="flex items-center space-x-2 text-white hover:text-amber-400 transition-colors duration-300 group">
            <span className="text-sm font-medium tracking-wide">Meet Our Agents</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-amber-300 text-xs font-semibold tracking-widest uppercase">Explore More</span>
          <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </div>
  );
}