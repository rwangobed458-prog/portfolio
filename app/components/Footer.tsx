'use client';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300 py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Kimmie</h3>
            <p className="text-gray-400 text-sm">Building the web, one component at a time</p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="hover:text-cyan-400 transition-colors text-sm">About</a></li>
              <li><a href="#projects" className="hover:text-cyan-400 transition-colors text-sm">Projects</a></li>
              <li><a href="#skills" className="hover:text-cyan-400 transition-colors text-sm">Skills</a></li>
              <li><a href="#blog" className="hover:text-cyan-400 transition-colors text-sm">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 text-sm uppercase tracking-wider">Projects</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">Web Apps</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">Mobile</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">UI Clones</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">View All</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 text-sm uppercase tracking-wider">Connect</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">GitHub</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">LinkedIn</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">Twitter</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors text-sm">Resume</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-16 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 text-sm">© 2025 Kimmie. All rights reserved.</p>
          <a href="#" className="text-cyan-400 hover:text-cyan-300 transition-colors font-semibold text-sm mt-8 md:mt-0">
            ↓ Download Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
