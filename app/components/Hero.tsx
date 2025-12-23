'use client';

import { IoSettings, IoCodeSlash, IoArrowDown } from 'react-icons/io5';
import { FaCode } from 'react-icons/fa';

export default function Hero() {
  return (
    <section className="pt-40 pb-24 px-8 min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-cyan-900 to-slate-900">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-72 h-72 bg-cyan-400 rounded-full filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-cyan-300 rounded-full filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Floating Icons */}
      <div className="absolute top-32 right-16 text-cyan-400 opacity-50 animate-float text-6xl">
        <IoSettings />
      </div>
      <div className="absolute bottom-40 right-24 text-cyan-300 opacity-40 animate-float text-5xl" style={{ animationDelay: '1.5s' }}>
        <IoCodeSlash />
      </div>
      <div className="absolute top-48 left-12 text-cyan-200 opacity-30 animate-float text-4xl" style={{ animationDelay: '2s' }}>
        <FaCode />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-12 inline-block px-4 py-2 bg-cyan-500/20 rounded-full border border-cyan-400/30 animate-fade-in-down">
          <span className="text-cyan-400 text-sm font-semibold">Available for Freelance</span>
        </div>

        <h1 className="text-7xl md:text-8xl font-bold text-white mb-12 animate-fade-in-up leading-tight">
          Hi, I'm <span className="gradient-text">Kimmie</span>
        </h1>

        <p className="text-2xl text-cyan-100 mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          Frontend Developer
        </p>

        <p className="text-lg text-gray-300 mb-20 max-w-2xl mx-auto animate-fade-in-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
          Crafting pixel-perfect experiences with React & Next.js.
          <br />
          Turning ideas into beautiful, functional web applications.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-20 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <button className="btn-primary text-lg px-8 py-3">View Projects →</button>
          <button className="btn-secondary text-lg px-8 py-3">Contact Me</button>
        </div>

        <div className="inline-flex items-center gap-3 px-6 py-3 bg-slate-700/50 backdrop-blur rounded-full animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <span className="text-cyan-400 text-xl">✓</span>
          <span className="text-white font-medium">5+ Projects Delivered</span>
        </div>

        <div className="mt-24 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <div className="text-cyan-400 animate-float text-3xl inline-block">
            <IoArrowDown />
          </div>
        </div>
      </div>
    </section>
  );
}
