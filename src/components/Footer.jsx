import { Mail, Share2, ArrowUp, Heart } from 'lucide-react';

import logo from "../assets/logo.png";

const links = {
  Services: ['Web Development', 'Portfolio Design', 'Resume Building', 'Job Application', 'Student Support', 'IEEE Paper', 'Poster Design'],
  Company: ['About Us', 'Our Team', 'Projects', 'Why Us', 'Contact'],
};

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      className="relative overflow-hidden pt-16 pb-6"
      style={{ background: 'linear-gradient(180deg, #1e1b4b 0%, #0f0d2e 100%)' }}
    >
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(99,102,241,0.3) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-1 rounded-full"
        style={{ background: 'linear-gradient(90deg, transparent, #6366f1, #a855f7, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">

              {/* 🔥 LOGO REPLACED HERE */}
              <img
  src={logo}
  alt="Saztro Tech"
  className="h-16 object-contain"
/>

            </div>

            <p className="text-indigo-200 text-sm leading-relaxed max-w-sm mb-6">
              Turning ideas into results — one project at a time. Your trusted digital partner for web development, design, career support, and beyond.
            </p>

            <div className="flex gap-3">

              <a
                href="mailto:saztrotech@gmail.com"
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-1"
                style={{ background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.3)' }}
              >
                <Mail size={17} className="text-indigo-300" />
              </a>

              <a
                href="https://instagram.com/saztrotech"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-1"
                style={{ background: 'rgba(168,85,247,0.2)', border: '1px solid rgba(168,85,247,0.3)' }}
              >

                {/* 🔥 REAL INSTAGRAM LOGO */}
                <svg width="17" height="17" fill="none" viewBox="0 0 24 24" className="text-purple-300">
                  <path
                    fill="currentColor"
                    d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5ZM12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm4.5-.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z"
                  />
                </svg>

              </a>

            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest">{category}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-indigo-300 text-sm hover:text-white transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6"
          style={{ borderTop: '1px solid rgba(99,102,241,0.2)' }}
        >
          <p className="text-indigo-400 text-xs flex items-center gap-1.5">
            © 2025 Saztro Tech. Made with{' '}
            <Heart size={12} className="text-rose-400" fill="#f43f5e" /> in Tamil Nadu, India.
          </p>

          <p className="text-indigo-400 text-xs">Turning ideas into results 🚀</p>

          <button
            onClick={scrollTop}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-1 hover:shadow-glow"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
          >
            <ArrowUp size={16} color="white" />
          </button>
        </div>

      </div>
    </footer>
  );
}