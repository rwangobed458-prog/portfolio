'use client';

import { useState, useEffect } from 'react';
import {
  FaReact,
  FaNode,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaPhone,
  FaEnvelope,
  FaCode,
  FaMobileAlt,
  FaPalette,
} from 'react-icons/fa';
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiReactnative,
  SiExpo,
  SiGit,
  SiAxios,
  SiGsap,
  SiWebpack,
  SiVite,
  SiJest,
  SiCypress,
  SiFigma,
  SiPostman,
  SiDocker,
  SiRedux,
  SiZustand,
} from 'react-icons/si';
import {
  IoSettings,
  IoCodeSlash,
  IoArrowDown,
  IoClose,
} from 'react-icons/io5';

export default function Portfolio() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Message sent! Thanks for reaching out.');
    setFormData({ name: '', email: '', message: '' });
  };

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

  const skills = [
    { name: 'React', level: 95 },
    { name: 'Next.js', level: 92 },
    { name: 'TypeScript', level: 88 },
    { name: 'Tailwind CSS', level: 95 },
    { name: 'React Native', level: 85 },
    { name: 'Node.js', level: 80 }
  ];

  const toolsData = [
    { name: 'React Native', icon: FaReact, color: '#61DAFB' },
    { name: 'Expo', icon: SiExpo, color: '#000' },
    { name: 'Git', icon: FaGithub, color: '#fff' },
    { name: 'Axios', icon: FaCode, color: '#5C2D91' },
    { name: 'GSAP', icon: IoCodeSlash, color: '#000' },
    { name: 'Webpack', icon: FaCode, color: '#8DD6F9' },
    { name: 'Vite', icon: SiVite, color: '#646CFF' },
    { name: 'Jest', icon: FaCode, color: '#C63161' },
    { name: 'Cypress', icon: FaCode, color: '#06B535' },
    { name: 'Figma', icon: FaPalette, color: '#F24E1E' },
    { name: 'Postman', icon: FaCode, color: '#FF6C37' },
    { name: 'Docker', icon: FaCode, color: '#2496ED' },
    { name: 'Redux', icon: SiRedux, color: '#764ABC' },
    { name: 'Zustand', icon: SiZustand, color: '#393E46' }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Product Manager at TechCorp',
      text: 'Kimmie delivered an exceptional dashboard that exceeded our expectations. Her attention to detail and technical expertise made the entire process smooth.',
    },
    {
      name: 'Michael Chen',
      role: 'CEO at StartupHub',
      text: 'Working with Kimmie was a pleasure. She transformed our design mockups into a pixel-perfect, responsive website with beautiful animations.',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Founder at AppStudio',
      text: 'The mobile app Kimmie built for us is fast, intuitive, and our users love it. Her React Native skills are top-notch.',
    }
  ];

  const blogPosts = [
    {
      title: 'Building Scalable React Applications',
      excerpt: 'Learn best practices for structuring large-scale React applications with proper component architecture and state management.',
      date: 'Jan 15, 2025',
      readTime: '8 min read',
      tag: 'REACT'
    },
    {
      title: 'Mastering Tailwind CSS Animations',
      excerpt: 'Discover how to create stunning animations and transitions using Tailwind CSS utility classes and custom configurations.',
      date: 'Jan 10, 2025',
      readTime: '6 min read',
      tag: 'CSS'
    },
    {
      title: 'TypeScript Tips for React Developers',
      excerpt: 'Essential TypeScript patterns and techniques that will make your React code more robust and maintainable.',
      date: 'Jan 5, 2025',
      readTime: '10 min read',
      tag: 'TYPESCRIPT'
    },
    {
      title: 'React Native Performance Optimization',
      excerpt: 'Practical strategies to improve the performance of your React Native applications and deliver smooth user experiences.',
      date: 'Dec 28, 2024',
      readTime: '12 min read',
      tag: 'REACT NATIVE'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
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

      {/* Hero Section */}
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
          <div className="mb-8 inline-block px-4 py-2 bg-cyan-500/20 rounded-full border border-cyan-400/30 animate-fade-in-down">
            <span className="text-cyan-400 text-sm font-semibold">Available for Freelance</span>
          </div>

          <h1 className="text-7xl md:text-8xl font-bold text-white mb-8 animate-fade-in-up leading-tight">
            Hi, I'm <span className="gradient-text">Kimmie</span>
          </h1>

          <p className="text-2xl text-cyan-100 mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Frontend Developer
          </p>

          <p className="text-lg text-gray-300 mb-16 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Crafting pixel-perfect experiences with React & Next.js.
            <br />
            Turning ideas into beautiful, functional web applications.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-16 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <button className="btn-primary text-lg px-8 py-3">View Projects →</button>
            <button className="btn-secondary text-lg px-8 py-3">Contact Me</button>
          </div>

          <div className="inline-flex items-center gap-3 px-6 py-3 bg-slate-700/50 backdrop-blur rounded-full animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <span className="text-cyan-400 text-xl">✓</span>
            <span className="text-white font-medium">5+ Projects Delivered</span>
          </div>

          <div className="mt-20 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="text-cyan-400 animate-float text-3xl inline-block">
              <IoArrowDown />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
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
              <h2 className="text-5xl font-bold text-gray-900 mb-8">Who I Am</h2>
              
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                I'm a passionate frontend developer with a love for creating beautiful, intuitive user experiences. With expertise in modern web technologies, I transform complex problems into elegant solutions.
              </p>

              <p className="text-gray-600 text-lg mb-12 leading-relaxed">
                My journey in web development started with a curiosity about how things work on the web, and it has evolved into a career where I get to build amazing digital products every day.
              </p>

              <div className="bg-white rounded-2xl p-8 border border-cyan-200/50">
                <h3 className="text-sm font-bold text-gray-900 mb-8 uppercase tracking-widest">I Specialize In</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-3 animate-fade-in-up">
                    <div className="flex-shrink-0">
                      <FaReact className="text-3xl text-cyan-500" />
                    </div>
                    <span className="text-gray-700 font-semibold">React</span>
                  </div>
                  <div className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                    <div className="flex-shrink-0">
                      <SiNextdotjs className="text-3xl text-gray-900" />
                    </div>
                    <span className="text-gray-700 font-semibold">Next.js</span>
                  </div>
                  <div className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <div className="flex-shrink-0">
                      <SiTailwindcss className="text-3xl text-cyan-400" />
                    </div>
                    <span className="text-gray-700 font-semibold">Tailwind CSS</span>
                  </div>
                  <div className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                    <div className="flex-shrink-0">
                      <SiReactnative className="text-3xl text-cyan-500" />
                    </div>
                    <span className="text-gray-700 font-semibold">React Native</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 italic text-base mt-8">
                I love building responsive web applications, interactive dashboards, and mobile apps that solve real-world problems and delight users.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Featured Projects</h2>
            <p className="text-xl text-gray-600">Real-world applications solving real problems</p>
          </div>

          {/* Project Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-20 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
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
              <div key={project.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:translate-y-[-8px] animate-fade-in-up border border-gray-100">
                <div className="h-56 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden relative">
                  <div className="absolute top-4 right-4 bg-cyan-500 text-white px-4 py-2 rounded-full text-sm font-semibold z-10">
                    {project.id.toString().padStart(2, '0')}
                  </div>
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-lg">
                    [Project Image]
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-8 text-base">{project.description}</p>

                  <div className="bg-cyan-50 rounded-lg p-4 mb-8 border-l-4 border-cyan-500">
                    <p className="text-gray-700 font-semibold text-sm">
                      <span className="text-cyan-600">✓ Problem Solved:</span> {project.problem}
                    </p>
                  </div>

                  <div className="mb-8">
                    <p className="text-gray-500 text-xs font-bold mb-4 uppercase tracking-wider">Tech Stack</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <a href={project.links.code} className="text-cyan-600 hover:text-cyan-700 font-semibold text-sm transition-colors">
                      View Code
                    </a>
                    <a href={project.links.demo} className="text-cyan-600 hover:text-cyan-700 font-semibold text-sm transition-colors">
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="skills" className="py-32 px-8 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-white text-center mb-4 animate-fade-in-up">Tech Stack</h2>
          <p className="text-center text-gray-300 text-lg mb-24 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Tools and technologies I work with
          </p>

          {/* Main Skills with Progress */}
          <div className="mb-32 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="grid md:grid-cols-2 gap-10">
              {skills.map((skill, idx) => (
                <div key={skill.name} className="stagger-children" style={{ animationDelay: `${0.3 + idx * 0.1}s` }}>
                  <div className="flex justify-between items-center mb-4">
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
          <div className="mb-20">
            <h3 className="text-white font-bold text-lg mb-12 text-center">Featured Technologies</h3>
            <div className="flex flex-wrap justify-center gap-12 mb-20">
              {[
                { name: 'React Native', icon: SiReactnative },
                { name: 'Expo', icon: SiExpo },
                { name: 'Git', icon: FaGithub },
                { name: 'Axios', icon: SiAxios }
              ].map((tool) => (
                <div key={tool.name} className="flex flex-col items-center gap-4 animate-fade-in-up">
                  <div className="w-20 h-20 rounded-full border-2 border-cyan-500 flex items-center justify-center hover:bg-cyan-500/10 transition-colors">
                    <tool.icon className="text-3xl text-cyan-400" />
                  </div>
                  <p className="text-gray-300 font-semibold text-sm">{tool.name}</p>
                  <div className="w-12 h-0.5 bg-cyan-500"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Tools Grid */}
          <div>
            <h3 className="text-white font-bold text-lg mb-12 text-center">Additional Tools & Technologies</h3>
            <div className="flex flex-wrap justify-center gap-6">
              {['GSAP', 'Webpack', 'Vite', 'Jest', 'Cypress', 'Figma', 'Postman', 'Docker', 'Redux', 'Zustand', 'React', 'Node.js'].map((tool) => (
                <div key={tool} className="px-6 py-3 rounded-full bg-gray-800 text-gray-300 font-medium text-sm border border-gray-700 hover:border-cyan-500 hover:text-cyan-400 transition-all">
                  {tool}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-gray-900 text-center mb-20 animate-fade-in-up">Kind Words</h2>

          <div className="grid md:grid-cols-3 gap-10 stagger-children">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-10 shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-cyan-500 animate-fade-in-up"
              >
                <div className="flex gap-2 mb-6">
                  {[...Array(3)].map((_, i) => (
                    <span key={i} className="text-2xl text-cyan-500">❝</span>
                  ))}
                </div>
                <p className="text-gray-700 italic leading-relaxed mb-8">{testimonial.text}</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{testimonial.name}</p>
                    <p className="text-xs text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-32 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-gray-900 text-center mb-20 animate-fade-in-up">Latest Thoughts</h2>

          <div className="grid md:grid-cols-2 gap-10 mb-16 stagger-children">
            {blogPosts.map((post, idx) => (
              <a
                key={idx}
                href="#"
                className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:translate-y-[-8px] animate-fade-in-up border border-gray-100"
              >
                <div className="h-56 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden relative">
                  <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white ${
                    post.tag === 'REACT' ? 'bg-blue-500' : post.tag === 'CSS' ? 'bg-purple-500' : post.tag === 'TYPESCRIPT' ? 'bg-orange-500' : 'bg-green-500'
                  }`}>
                    {post.tag}
                  </div>
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    [Blog Image]
                  </div>
                </div>

                <div className="p-8 bg-white">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-cyan-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed text-base">{post.excerpt}</p>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center animate-fade-in-up">
            <button className="btn-primary text-lg px-8 py-3">View All Articles →</button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 px-8 bg-cyan-500">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="animate-slide-in-left">
              <h2 className="text-5xl font-bold text-white mb-4">Let's Connect</h2>
              <p className="text-cyan-100 text-lg mb-12">Open to freelance projects and full-time opportunities</p>

              <div className="space-y-6">
                <a href="mailto:kimmie@example.com" className="flex items-center gap-4 text-white hover:text-cyan-50 transition-colors group">
                  <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl group-hover:bg-white/30 transition-colors flex-shrink-0">
                    <FaEnvelope />
                  </div>
                  <div>
                    <p className="text-xs text-cyan-100 uppercase tracking-wider font-semibold">Email</p>
                    <p className="font-semibold text-lg">kimmie@example.com</p>
                  </div>
                </a>

                <a href="#" className="flex items-center gap-4 text-white hover:text-cyan-50 transition-colors group">
                  <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl group-hover:bg-white/30 transition-colors flex-shrink-0">
                    <FaGithub />
                  </div>
                  <div>
                    <p className="text-xs text-cyan-100 uppercase tracking-wider font-semibold">GitHub</p>
                    <p className="font-semibold text-lg">github.com/kimmie</p>
                  </div>
                </a>

                <a href="#" className="flex items-center gap-4 text-white hover:text-cyan-50 transition-colors group">
                  <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl group-hover:bg-white/30 transition-colors flex-shrink-0">
                    <FaLinkedin />
                  </div>
                  <div>
                    <p className="text-xs text-cyan-100 uppercase tracking-wider font-semibold">LinkedIn</p>
                    <p className="font-semibold text-lg">linkedin.com/in/kimmie</p>
                  </div>
                </a>

                <a href="tel:+12345678901" className="flex items-center gap-4 text-white hover:text-cyan-50 transition-colors group">
                  <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl group-hover:bg-white/30 transition-colors flex-shrink-0">
                    <FaPhone />
                  </div>
                  <div>
                    <p className="text-xs text-cyan-100 uppercase tracking-wider font-semibold">Phone</p>
                    <p className="font-semibold text-lg">+1 (234) 567-890</p>
                  </div>
                </a>

                <div className="flex gap-4 pt-4">
                  <a href="#" className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors text-white text-xl">
                    <FaTwitter />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors text-white text-xl">
                    <FaGithub />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors text-white text-xl">
                    <FaLinkedin />
                  </a>
                </div>
              </div>
            </div>

            <div className="animate-slide-in-right">
              <form onSubmit={handleFormSubmit} className="bg-white rounded-2xl p-10 shadow-2xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-8">Send a Message</h3>

                <div className="mb-8">
                  <label className="block text-gray-700 font-bold text-xs uppercase mb-3 tracking-wider">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all bg-gray-50"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="mb-8">
                  <label className="block text-gray-700 font-bold text-xs uppercase mb-3 tracking-wider">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all bg-gray-50"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div className="mb-8">
                  <label className="block text-gray-700 font-bold text-xs uppercase mb-3 tracking-wider">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleFormChange}
                    rows={5}
                    className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all resize-none bg-gray-50"
                    placeholder="Your message..."
                    required
                  ></textarea>
                  <p className="text-gray-500 text-xs mt-2">0/500 characters</p>
                </div>

                <button type="submit" className="w-full btn-primary text-lg py-3 font-semibold">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-gray-300 py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-16 mb-16">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Kimmie</h3>
              <p className="text-gray-400 text-sm">Building the web, one component at a time</p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Navigation</h4>
              <ul className="space-y-3">
                <li><a href="#about" className="hover:text-cyan-400 transition-colors text-sm">About</a></li>
                <li><a href="#projects" className="hover:text-cyan-400 transition-colors text-sm">Projects</a></li>
                <li><a href="#skills" className="hover:text-cyan-400 transition-colors text-sm">Skills</a></li>
                <li><a href="#blog" className="hover:text-cyan-400 transition-colors text-sm">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Projects</h4>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">Web Apps</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">Mobile</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">UI Clones</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">View All</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Connect</h4>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">GitHub</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">LinkedIn</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">Twitter</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">Resume</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-12 flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-500 text-sm">© 2025 Kimmie. All rights reserved.</p>
            <a href="#" className="text-cyan-400 hover:text-cyan-300 transition-colors font-semibold text-sm mt-6 md:mt-0">
              ↓ Download Resume
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
