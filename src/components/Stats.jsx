import { useEffect, useRef, useState } from 'react';

function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}

const statsData = [
  { value: 50, suffix: '+', label: 'Projects Completed', emoji: '📦', description: 'Delivered across web, design & academic support' },
  { value: 40, suffix: '+', label: 'Happy Clients', emoji: '😊', description: 'Students, professionals & businesses served' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate', emoji: '⭐', description: 'Clients who return or refer us to others' },
  { value: 7,  suffix: '+', label: 'Services Offered', emoji: '🛠️', description: 'Covering the full spectrum of digital needs' },
];

export default function Stats() {
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const counts = statsData.map((s) => useCounter(s.value, 2000, started));

  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #6366f1 0%, #7c3aed 50%, #a855f7 100%)' }}
    >
      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white opacity-5" />
        <div className="absolute -bottom-16 -left-16 w-80 h-80 rounded-full bg-white opacity-5" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center mb-14 fade-in">
          <h2
            className="font-bold text-white mb-3"
            style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}
          >
            Numbers That Speak
          </h2>
          <p className="text-indigo-200 text-base max-w-md mx-auto">
            Our track record of delivering results, one project at a time.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((s, i) => (
            <div
              key={s.label}
              className="fade-in"
              style={{
                transitionDelay: `${i * 0.1}s`,
                background: 'rgba(255,255,255,0.12)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '20px',
                padding: '28px 20px',
                textAlign: 'center',
                transition: 'all 0.35s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.12)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div className="text-4xl mb-3">{s.emoji}</div>
              <div
                className="text-5xl font-black text-white mb-2"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                {counts[i]}{s.suffix}
              </div>
              <div className="text-base font-semibold text-indigo-100 mb-1">{s.label}</div>
              <p className="text-xs text-indigo-200 leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
