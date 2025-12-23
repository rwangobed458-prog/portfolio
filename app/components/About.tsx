'use client';

import { FaReact } from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss } from 'react-icons/si';

export default function About() {
  return (
    <section id="about" className="py-32 px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div className="animate-slide-in-left">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-3xl opacity-20 blur-xl"></div>
              <div className="relative bg-gradient-to-br from-cyan-300 to-cyan-400 rounded-3xl p-1">
                <div className="bg-gray-50 rounded-3xl overflow-hidden">
                  <div className="w-full h-96 bg-gradient-to-br from-cyan-200 to-blue-200 flex items-center justify-center text-gray-400 text-lg">
                    [Your Photo Here]
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-slide-in-right">
            <h2 className="text-5xl font-bold text-gray-900 mb-10">Who I Am</h2>
            
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              I'm a passionate frontend developer with a love for creating beautiful, intuitive user experiences. With expertise in modern web technologies, I transform complex problems into elegant solutions.
            </p>

            <p className="text-gray-600 text-lg mb-14 leading-relaxed">
              My journey in web development started with a curiosity about how things work on the web, and it has evolved into a career where I get to build amazing digital products every day.
            </p>

            <div className="bg-white rounded-2xl p-8 border border-cyan-200/50">
              <h3 className="text-sm font-bold text-gray-900 mb-10 uppercase tracking-widest">I Specialize In</h3>
              <div className="grid grid-cols-2 gap-8">
                <div className="flex items-center gap-4 animate-fade-in-up">
                  <div className="flex-shrink-0">
                    <FaReact className="text-3xl text-cyan-500" />
                  </div>
                  <span className="text-gray-700 font-semibold">React</span>
                </div>
                <div className="flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                  <div className="flex-shrink-0">
                    <SiNextdotjs className="text-3xl text-gray-900" />
                  </div>
                  <span className="text-gray-700 font-semibold">Next.js</span>
                </div>
                <div className="flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                  <div className="flex-shrink-0">
                    <SiTailwindcss className="text-3xl text-cyan-400" />
                  </div>
                  <span className="text-gray-700 font-semibold">Tailwind CSS</span>
                </div>
                <div className="flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                  <span className="text-gray-700 font-semibold">React Native</span>
                </div>
              </div>
            </div>

            <p className="text-gray-600 italic text-base mt-12 leading-relaxed">
              I love building responsive web applications, interactive dashboards, and mobile apps that solve real-world problems and delight users.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
