'use client';

import BlogCard from './BlogCard';

export default function Blog() {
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
    <section id="blog" className="py-32 px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-gray-900 text-center mb-24 animate-fade-in-up">Latest Thoughts</h2>

        <div className="grid md:grid-cols-2 gap-10 mb-20 stagger-children">
          {blogPosts.map((post, idx) => (
            <BlogCard key={idx} {...post} />
          ))}
        </div>

        <div className="text-center animate-fade-in-up">
          <button className="btn-primary text-lg px-8 py-3">View All Articles →</button>
        </div>
      </div>
    </section>
  );
}
