import React, { useState, useEffect } from 'react';

const navLinks = [
  { href: '#why', label: '도입효과' },
  { href: '#features', label: '핵심기능' },
  { href: '#architecture', label: '아키텍처' },
  { href: '#success', label: '성공사례' },
  { href: '#pricing', label: '요금안내' },
];

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-lg shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#" className={`text-2xl tracking-tight transition-colors duration-300 ${isScrolled ? 'text-corporate-blue-800' : 'text-gray-800'}`}>
            <span className="font-black">OSANG</span><span className="font-medium"> TECHNOLOGY</span>
          </a>
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={`font-medium transition-colors ${isScrolled ? 'text-gray-600 hover:text-corporate-blue-600' : 'text-gray-600 hover:text-corporate-blue-700'}`}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center space-x-4">
            <a href="#contact" className="hidden sm:inline-block bg-corporate-blue-700 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-corporate-blue-800 transition-transform hover:scale-105">
              도입 문의
            </a>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`lg:hidden p-2 transition-colors ${isScrolled ? 'text-gray-700' : 'text-gray-800'}`}
              aria-label="메뉴 열기"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden bg-white`}>
        <nav className="flex flex-col px-6 py-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-2 text-gray-700 font-semibold hover:text-corporate-blue-600"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="block py-2 text-gray-700 font-semibold hover:text-corporate-blue-600"
            onClick={() => setIsMenuOpen(false)}
          >
            도입 문의
          </a>
        </nav>
      </div>
    </header>
  );
};