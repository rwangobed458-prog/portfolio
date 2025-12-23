'use client';

import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
        <div className="text-2xl font-bold text-gray-900 animate-fade-in">Kimmie</div>
        <div className="hidden md:flex items-center gap-12">
          <a href="#about" className="text-gray-700 hover:text-cyan-500 transition-colors text-sm">About</a>
          <a href="#projects" className="text-gray-700 hover:text-cyan-500 transition-colors text-sm">Projects</a>
          <a href="#skills" className="text-gray-700 hover:text-cyan-500 transition-colors text-sm">Skills</a>
          <a href="#blog" className="text-gray-700 hover:text-cyan-500 transition-colors text-sm">Blog</a>
        </div>
        <button className="btn-primary text-sm">Contact Me</button>
      </div>
    </nav>
  );
}
