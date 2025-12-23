'use client';

import { useState } from 'react';
import ProjectCard from './ProjectCard';

export default function Projects() {
  const [activeTab, setActiveTab] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Personal Portfolio Website',
      category: 'web-apps',
      description: 'A modern, responsive portfolio website showcasing projects and skills with smooth animations and interactive elements. Built with performance and SEO in mind.',
      problem: 'Creating a memorable first impression for potential clients and employers',
      tags: ['React', 'Tailwind CSS', 'Framer Motion', 'TypeScript'],
      image: '/project-1.jpg',
      links: { code: '#', demo: '#' }
    },
    {
      id: 2,
      title: 'Analytics Dashboard',
      category: 'web-apps',
      description: 'Comprehensive analytics dashboard with real-time data visualization, interactive charts, and advanced filtering capabilities for business intelligence.',
      problem: 'Making complex data accessible and actionable for decision-makers',
      tags: ['Next.js', 'Chart.js', 'React Query', 'Tailwind CSS'],
      image: '/project-2.jpg',
      links: { code: '#', demo: '#' }
    },
    {
      id: 3,
      title: 'Animated Landing Page',
      category: 'web-apps',
      description: 'High-converting landing page with stunning scroll animations, parallax effects, and micro-interactions that engage visitors.',
      problem: 'Creating engaging landing pages that convert visitors into leads',
      tags: ['React', 'GSAP', 'Tailwind CSS', 'Vite'],
      image: '/project-3.jpg',
      links: { code: '#', demo: '#' }
    },
    {
      id: 4,
      title: 'Fitness Tracker Mobile App',
      category: 'mobile',
      description: 'Cross-platform mobile app for tracking workouts, nutrition, and fitness goals with offline support and push notifications.',
      problem: 'Helping users stay motivated and accountable on their fitness journey',
      tags: ['React Native', 'Expo', 'Redux', 'Firebase'],
      image: '/project-4.jpg',
      links: { code: '#', demo: '#' }
    },
    {
      id: 5,
      title: 'Twitter/X UI Clone',
      category: 'ui-clones',
      description: 'Pixel-perfect recreation of Twitter/X interface with real-time updates, infinite scroll, and responsive design across all devices.',
      problem: 'Learning to replicate complex real-world UI patterns and interactions',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Socket.io'],
      image: '/project-5.jpg',
      links: { code: '#', demo: '#' }
    },
    {
      id: 6,
      title: 'E-commerce Platform',
      category: 'web-apps',
      description: 'Full-featured online store with product catalog, shopping cart, checkout flow, and payment integration.',
      problem: 'Enabling seamless online shopping experiences with secure payments',
      tags: ['Next.js', 'Stripe', 'Prisma', 'PostgreSQL'],
      image: '/project-6.jpg',
      links: { code: '#', demo: '#' }
    }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <section id="projects" className="py-32 px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-24 animate-fade-in-up">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">Featured Projects</h2>
          <p className="text-xl text-gray-600">Real-world applications solving real problems</p>
        </div>

        {/* Project Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-24 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {['all', 'web-apps', 'mobile', 'ui-clones'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-cyan-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {tab === 'all' ? 'All' : tab === 'web-apps' ? 'Web Apps' : tab === 'mobile' ? 'Mobile' : 'UI Clones'}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-10 stagger-children">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
