'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToQuote = () => {
    document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`
      fixed top-0 w-full z-50 transition-all duration-300
      ${isScrolled 
        ? 'bg-white shadow-sm border-b border-gray-200' 
        : 'bg-transparent'
      }
    `}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-5">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Image
                src={isScrolled ? "/images/header.png" : "/images/colored-logo.png"}
                alt="London Taxi Services"
                width={220}
                height={85}
                className="object-contain transition-all duration-300"
                priority
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {/* Navigation Links */}
            {['About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`font-semibold text-lg transition-colors duration-200 ${
                  isScrolled 
                    ? 'text-gray-800 hover:text-[#022C60]' 
                    : 'text-white hover:text-[#FAB120]'
                }`}
              >
                {item}
              </a>
            ))}
            
            {/* Phone Number */}
            <div className={`flex items-center space-x-2 ml-4 ${
              isScrolled ? 'text-gray-800' : 'text-white'
            }`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-semibold text-lg">020 3951 3610</span>
            </div>

            {/* Get Quote Button */}
            <button
              onClick={scrollToQuote}
              className={`ml-4 px-6 py-3 rounded-lg font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 ${
                isScrolled
                  ? 'bg-[#FAB120] hover:bg-[#e09e1d] text-gray-900'
                  : 'bg-[#FAB120] hover:bg-[#e09e1d] text-gray-900'
              }`}
            >
              Get Quote
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-3 transition-colors duration-200 ${
                isScrolled ? 'text-gray-800' : 'text-white'
              }`}
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`
          lg:hidden fixed inset-x-4 top-20 rounded-2xl shadow-2xl border transition-all duration-300 transform origin-top
          ${
            isScrolled 
              ? 'bg-white border-gray-200' 
              : 'bg-black/80 backdrop-blur-md border-white/20'
          }
          ${isMenuOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}
        `}>
          <div className="p-6 space-y-4">
            {/* Navigation Links */}
            {['Home', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`block font-semibold text-lg py-3 transition-colors duration-200 ${
                  isScrolled
                    ? 'text-gray-800 hover:text-[#022C60]'
                    : 'text-white hover:text-[#FAB120]'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            
            {/* Phone Number */}
            <div className={`flex items-center space-x-2 py-3 ${
              isScrolled ? 'text-gray-800' : 'text-white'
            }`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-semibold text-lg">020 3951 3610</span>
            </div>

            {/* Get Quote Button */}
            <button
              onClick={() => {
                scrollToQuote();
                setIsMenuOpen(false);
              }}
              className="w-full bg-[#FAB120] hover:bg-[#e09e1d] text-gray-900 px-6 py-4 rounded-lg font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl text-center"
            >
              Get Quote
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}