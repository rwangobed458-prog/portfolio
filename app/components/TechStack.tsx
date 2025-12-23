'use client';

import { FaReact, FaGithub } from 'react-icons/fa';
import { SiExpo, SiAxios } from 'react-icons/si';

export default function TechStack() {
  const skills = [
    { name: 'React', level: 95 },
    { name: 'Next.js', level: 92 },
    { name: 'TypeScript', level: 88 },
    { name: 'Tailwind CSS', level: 95 },
    { name: 'React Native', level: 85 },
    { name: 'Node.js', level: 80 }
  ];

  const featuredTools = [
    { name: 'React Native', icon: FaReact },
    { name: 'Expo', icon: SiExpo },
    { name: 'Git', icon: FaGithub },
    { name: 'Axios', icon: SiAxios }
  ];

  const additionalTools = [
    'GSAP', 'Webpack', 'Vite', 'Jest', 'Cypress', 'Figma', 'Postman', 'Docker', 'Redux', 'Zustand', 'React', 'Node.js'
  ];

  return (
    <section id="skills" className="py-32 px-8 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-white text-center mb-6 animate-fade-in-up">Tech Stack</h2>
        <p className="text-center text-gray-300 text-lg mb-28 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          Tools and technologies I work with
        </p>

        {/* Main Skills with Progress */}
        <div className="mb-32 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="grid md:grid-cols-2 gap-10">
            {skills.map((skill, idx) => (
              <div key={skill.name} className="stagger-children" style={{ animationDelay: `${0.3 + idx * 0.1}s` }}>
                <div className="flex justify-between items-center mb-5">
                  <h3 className="text-white font-bold text-lg">{skill.name}</h3>
                  <span className="text-cyan-400 font-semibold">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-cyan-400 to-cyan-600 h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Tools */}
        <div className="mb-24">
          <h3 className="text-white font-bold text-lg mb-14 text-center">Featured Technologies</h3>
          <div className="flex flex-wrap justify-center gap-14 mb-24">
            {featuredTools.map((tool) => (
              <div key={tool.name} className="flex flex-col items-center gap-5 animate-fade-in-up">
                <div className="w-20 h-20 rounded-full border-2 border-cyan-500 flex items-center justify-center hover:bg-cyan-500/10 transition-colors">
                  <tool.icon className="text-3xl text-cyan-400" />
                </div>
                <p className="text-gray-300 font-semibold text-sm text-center">{tool.name}</p>
                <div className="w-12 h-0.5 bg-cyan-500"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Tools Grid */}
        <div>
          <h3 className="text-white font-bold text-lg mb-14 text-center">Additional Tools & Technologies</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {additionalTools.map((tool) => (
              <div key={tool} className="px-6 py-3 rounded-full bg-gray-800 text-gray-300 font-medium text-sm border border-gray-700 hover:border-cyan-500 hover:text-cyan-400 transition-all">
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
