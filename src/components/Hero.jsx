import { useEffect, useRef } from 'react';
import { ArrowRight, Eye, ChevronDown } from 'lucide-react';

/* Floating tech icon pill */
function FloatingPill({ label, icon, style, delay }) {
  return (
    <div
      className="absolute glass-card px-3 py-2 flex items-center gap-2 text-xs font-semibold text-slate-700 shadow-md pointer-events-none"
      style={{
        ...style,
        animation: `float ${5 + delay}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
        borderRadius: '50px',
        backdropFilter: 'blur(14px)',
        background: 'rgba(255,255,255,0.75)',
        border: '1px solid rgba(99,102,241,0.2)',
        zIndex: 2,
      }}
    >
      <span style={{ fontSize: '1.1rem' }}>{icon}</span>
      {label}
    </div>
  );
}

/* Animated 3D sphere cluster */
function SphereCluster() {
  return (
    <div className="relative w-72 h-72 sm:w-96 sm:h-96 mx-auto" style={{ perspective: '800px' }}>
      {/* Core glow */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle at 40% 35%, rgba(99,102,241,0.25) 0%, rgba(168,85,247,0.15) 50%, transparent 70%)',
          animation: 'pulseGlow 4s ease-in-out infinite',
          filter: 'blur(20px)',
        }}
      />

      {/* Main sphere */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 sm:w-44 sm:h-44 rounded-full"
        style={{
          background: 'linear-gradient(135deg, #818cf8 0%, #6366f1 40%, #a855f7 80%, #c084fc 100%)',
          boxShadow: '0 0 60px rgba(99,102,241,0.5), inset -15px -15px 30px rgba(0,0,0,0.15), inset 8px 8px 20px rgba(255,255,255,0.3)',
          animation: 'float 6s ease-in-out infinite',
        }}
      />

      {/* Orbit ring 1 */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 sm:w-72 sm:h-72 rounded-full"
        style={{
          border: '1.5px solid rgba(99,102,241,0.25)',
          animation: 'spin-orbit 10s linear infinite',
          transform: 'translate(-50%, -50%) rotateX(70deg)',
        }}
      >
        <div
          className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full"
          style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', boxShadow: '0 0 12px rgba(99,102,241,0.8)' }}
        />
      </div>

      {/* Orbit ring 2 */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 rounded-full"
        style={{
          border: '1px solid rgba(168,85,247,0.2)',
          animation: 'spin-orbit 16s linear infinite reverse',
          transform: 'translate(-50%, -50%) rotateX(70deg) rotateZ(45deg)',
        }}
      >
        <div
          className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full"
          style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899)', boxShadow: '0 0 10px rgba(168,85,247,0.8)' }}
        />
      </div>

      {/* Small floating satellite spheres */}
      {[
        { size: 'w-8 h-8', pos: 'top-8 right-12', color: '#818cf8', delay: '1s' },
        { size: 'w-5 h-5', pos: 'bottom-12 left-10', color: '#c084fc', delay: '2.5s' },
        { size: 'w-6 h-6', pos: 'top-16 left-8', color: '#6366f1', delay: '0.5s' },
      ].map((s, i) => (
        <div
          key={i}
          className={`absolute ${s.size} ${s.pos} rounded-full`}
          style={{
            background: s.color,
            boxShadow: `0 0 15px ${s.color}99`,
            animation: `float ${5 + i * 1.2}s ease-in-out infinite`,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const handleMouseMove = (e) => {
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      hero.querySelectorAll('.parallax-layer').forEach((el, i) => {
        const depth = (i + 1) * 6;
        el.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
      });
    };
    hero.addEventListener('mousemove', handleMouseMove);
    return () => hero.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
      style={{ background: 'linear-gradient(135deg, #f2f4ff 0%, #eaedff 40%, #f5f0ff 100%)' }}
    >
      {/* Background orbs */}
      <div className="orb parallax-layer w-96 h-96 bg-primary-300" style={{ top: '-10%', right: '-5%' }} />
      <div className="orb parallax-layer w-72 h-72 bg-accent-400" style={{ bottom: '10%', left: '-5%', animationDelay: '2s' }} />
      <div className="orb parallax-layer w-48 h-48 bg-pink-300" style={{ top: '40%', right: '30%', animationDelay: '1s' }} />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(rgba(99,102,241,0.15) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left copy */}
          <div className="space-y-7">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
              style={{
                background: 'rgba(99,102,241,0.1)',
                border: '1px solid rgba(99,102,241,0.25)',
                color: '#6366f1',
                animation: 'float 5s ease-in-out infinite',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
              Digital Freelance Studio
            </div>

            {/* Main heading */}
            <h1
              className="section-heading"
              style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4rem)', lineHeight: 1.08 }}
            >
              Turning Ideas Into
              <br />
              <span className="gradient-text">Results 🚀</span>
            </h1>

            {/* Sub */}
            <p className="section-sub text-base sm:text-lg">
              We help students, professionals &amp; businesses grow digitally with
              expert full-stack development, creative design, career support, and
              strategic digital solutions.
            </p>

            {/* CTA row */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => scrollTo('#projects')}
                className="btn-primary"
              >
                <Eye size={17} />
                View Projects
              </button>
              <button
                onClick={() => scrollTo('#contact')}
                className="btn-outline"
              >
                Get Started
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Mini stats row */}
            <div className="flex gap-8 pt-4">
              {[
                { val: '50+', label: 'Projects' },
                { val: '40+', label: 'Happy Clients' },
                { val: '98%', label: 'Satisfaction' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-bold gradient-text-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {s.val}
                  </div>
                  <div className="text-xs text-slate-500 font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 3D visual */}
          <div className="relative flex justify-center items-center">
            <SphereCluster />

            {/* Floating pills */}
            <FloatingPill label="Web Dev" icon="💻" style={{ top: '8%', left: '0%' }} delay={0} />
            <FloatingPill label="UI Design" icon="🎨" style={{ top: '18%', right: '-4%' }} delay={1.2} />
            <FloatingPill label="Resume" icon="📄" style={{ bottom: '20%', right: '-2%' }} delay={0.8} />
            <FloatingPill label="IEEE Paper" icon="📑" style={{ bottom: '10%', left: '2%' }} delay={2} />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo('#about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 hover:text-primary-500 transition-colors"
      >
        <span className="text-xs font-medium">Scroll</span>
        <ChevronDown size={20} className="animate-bounce" />
      </button>
    </section>
  );
}
