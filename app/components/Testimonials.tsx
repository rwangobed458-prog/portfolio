'use client';

import TestimonialCard from './TestimonialCard';

export default function Testimonials() {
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

  return (
    <section className="py-32 px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-gray-900 text-center mb-24 animate-fade-in-up">Kind Words</h2>

        <div className="grid md:grid-cols-3 gap-10 stagger-children">
          {testimonials.map((testimonial, idx) => (
            <TestimonialCard key={idx} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
