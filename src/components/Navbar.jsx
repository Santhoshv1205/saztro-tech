import { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); scrollTo('#hero'); }}
          className="flex items-center gap-2 font-display font-800 text-xl"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-glow">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <span className="gradient-text font-bold" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
            Saztro Tech
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => scrollTo(l.href)}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-primary-600 rounded-lg hover:bg-primary-50 transition-all duration-200"
            >
              {l.label}
            </button>
          ))}
          {/* USP button */}
          <button
            onClick={() => scrollTo('#why')}
            className="ml-2 flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-primary-600 border-2 border-primary-300 rounded-full hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-250 hover:shadow-glow"
          >
            <Zap size={14} />
            Why Us
          </button>
          <button
            onClick={() => scrollTo('#contact')}
            className="ml-3 btn-primary !py-2 !px-5 !text-sm"
          >
            Get Started
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-primary-50 text-slate-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-primary-100 px-5 py-4 flex flex-col gap-2 shadow-lg">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => scrollTo(l.href)}
              className="text-left px-4 py-3 text-sm font-medium text-slate-700 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo('#why')}
            className="text-left px-4 py-3 text-sm font-semibold text-primary-600 hover:bg-primary-50 rounded-xl transition-all flex items-center gap-2"
          >
            <Zap size={14} /> Why Us (USP)
          </button>
          <button
            onClick={() => scrollTo('#contact')}
            className="mt-1 btn-primary justify-center"
          >
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
}
