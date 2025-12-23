'use client';

import { useState } from 'react';
import { FaEnvelope, FaGithub, FaLinkedin, FaPhone, FaTwitter } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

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

  return (
    <section className="py-32 px-8 bg-cyan-500">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div className="animate-slide-in-left">
            <h2 className="text-5xl font-bold text-white mb-6">Let's Connect</h2>
            <p className="text-cyan-100 text-lg mb-16">Open to freelance projects and full-time opportunities</p>

            <div className="space-y-8">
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
              <h3 className="text-2xl font-bold text-gray-900 mb-10">Send a Message</h3>

              <div className="mb-10">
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

              <div className="mb-10">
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

              <div className="mb-10">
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
  );
}
