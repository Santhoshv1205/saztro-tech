import { Zap, DollarSign, Sparkles, Heart, ArrowRight } from 'lucide-react';

const usps = [
  {
    icon: Zap,
    emoji: '⚡',
    title: 'Fast Delivery',
    description:
      'We respect your time. Projects are delivered on schedule — always. Our agile workflow ensures rapid turnarounds without compromising quality.',
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.35)',
    bg: 'from-amber-50 to-orange-50',
  },
  {
    icon: DollarSign,
    emoji: '💰',
    title: 'Affordable Pricing',
    description:
      "Premium quality doesn't have to break the bank. We offer transparent, student-friendly pricing with flexible payment options.",
    color: '#10b981',
    glow: 'rgba(16,185,129,0.35)',
    bg: 'from-emerald-50 to-teal-50',
  },
  {
    icon: Sparkles,
    emoji: '🎨',
    title: 'Creative Designs',
    description:
      'Every pixel is intentional. We blend aesthetics with functionality to create experiences that look incredible and work flawlessly.',
    color: '#a855f7',
    glow: 'rgba(168,85,247,0.35)',
    bg: 'from-violet-50 to-purple-50',
  },
  {
    icon: Heart,
    emoji: '🤝',
    title: 'Client-Focused Approach',
    description:
      "You're not just a client — you're a partner. We listen deeply, communicate openly, and iterate until you're 100% satisfied.",
    color: '#ef4444',
    glow: 'rgba(239,68,68,0.35)',
    bg: 'from-red-50 to-rose-50',
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Requirement Analysis',
    description: 'We deep-dive into your goals, target audience, and project requirements through a detailed discovery call.',
    emoji: '🔍',
  },
  {
    step: '02',
    title: 'Strategic Planning',
    description: 'We create a clear project roadmap, wireframes, and a timeline that aligns with your vision and deadline.',
    emoji: '🗺️',
  },
  {
    step: '03',
    title: 'Design & Prototype',
    description: 'Visual designs and interactive prototypes are crafted and shared for your feedback before development begins.',
    emoji: '✏️',
  },
  {
    step: '04',
    title: 'Development & Build',
    description: 'Our team brings designs to life with clean, scalable code — built for performance and maintainability.',
    emoji: '⚙️',
  },
  {
    step: '05',
    title: 'Testing & Review',
    description: 'Rigorous quality checks across devices, browsers, and edge cases to ensure a flawless final product.',
    emoji: '🧪',
  },
  {
    step: '06',
    title: 'Launch & Support',
    description: 'We handle deployment and remain available post-launch for updates, support, and continuous improvements.',
    emoji: '🚀',
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f2f4ff 100%)' }}
    >
      {/* Background orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* ── USP Section ── */}
        <div className="text-center mb-16 fade-in">
          <span className="badge mb-4 inline-block">Why Saztro Tech</span>
          <h2 className="section-heading gradient-text-2 mb-4">Why Choose Us?</h2>
          <p className="section-sub mx-auto text-center">
            We don&apos;t just deliver projects — we deliver impact. Here's what sets us apart from the rest.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {usps.map((u, i) => (
            <div
              key={u.title}
              className={`fade-in delay-${(i + 1) * 100} glass-card p-7 flex flex-col items-center text-center`}
              style={{
                backgroundImage: `linear-gradient(145deg, ${u.bg.replace('from-', '').replace(' to-', ', ')})`,
              }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-5 shadow-lg"
                style={{
                  background: 'white',
                  boxShadow: `0 8px 20px ${u.glow}`,
                }}
              >
                {u.emoji}
              </div>
              <h3 className="font-bold text-lg text-slate-800 mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                {u.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{u.description}</p>
            </div>
          ))}
        </div>

        {/* ── Process Section ── */}
        <div className="text-center mb-14 fade-in">
          <span className="badge mb-4 inline-block">How We Work</span>
          <h2 className="section-heading gradient-text-2 mb-4">Our Process</h2>
          <p className="section-sub mx-auto text-center">
            A proven, structured workflow that ensures every project is delivered with precision and care.
          </p>
        </div>

        {/* Process timeline – desktop */}
{/* Process timeline – desktop */}
<div className="hidden md:block relative">

  

 

 

  {/* 🔥 FIRST ROW */}
  <div className="grid grid-cols-3 gap-8 mb-20">
    {processSteps.slice(0, 3).map((step, i) => (
      <div
        key={step.step}
        className={`fade-in delay-${(i % 3) * 100 + 100} flex flex-col items-center text-center`}
      >
        <div
          className="w-20 h-20 rounded-2xl flex flex-col items-center justify-center mb-5 z-10"
          style={{
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            boxShadow: '0 8px 25px rgba(99,102,241,0.4)',
          }}
        >
          <span className="text-2xl">{step.emoji}</span>
          <span className="text-white text-xs font-bold">{step.step}</span>
        </div>

        <h3 className="font-bold text-slate-800 mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
          {step.title}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed px-2">
          {step.description}
        </p>
      </div>
    ))}
  </div>

  {/* 🔥 SECOND ROW (REVERSED ORDER) */}
  <div className="grid grid-cols-3 gap-8">
    {[...processSteps.slice(3, 6)].map((step, i) => (
      <div
        key={step.step}
        className={`fade-in delay-${(i % 3) * 100 + 100} flex flex-col items-center text-center`}
      >
        <div
          className="w-20 h-20 rounded-2xl flex flex-col items-center justify-center mb-5 z-10"
          style={{
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            boxShadow: '0 8px 25px rgba(99,102,241,0.4)',
          }}
        >
          <span className="text-2xl">{step.emoji}</span>
          <span className="text-white text-xs font-bold">{step.step}</span>
        </div>

        <h3 className="font-bold text-slate-800 mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
          {step.title}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed px-2">
          {step.description}
        </p>
      </div>
    ))}
  </div>



</div>

        {/* Process – mobile vertical */}
        <div className="md:hidden space-y-0">
          {processSteps.map((step, i) => (
            <div key={step.step} className={`fade-in delay-${(i % 3) * 100} flex gap-5`}>
              {/* Left: circle + line */}
              <div className="flex flex-col items-center">
                <div
                  className="w-12 h-12 rounded-xl flex flex-col items-center justify-center flex-shrink-0"
                  style={{
                    background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                    boxShadow: '0 6px 18px rgba(99,102,241,0.4)',
                  }}
                >
                  <span className="text-lg">{step.emoji}</span>
                </div>
                {i < processSteps.length - 1 && (
                  <div className="w-0.5 h-full my-1 flex-1" style={{ background: 'linear-gradient(180deg, #6366f1, #a855f7)' }} />
                )}
              </div>
              {/* Right: content */}
              <div className="pb-8">
                <div className="text-xs font-bold text-primary-500 mb-1">{step.step}</div>
                <h3 className="font-bold text-slate-800 mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 fade-in">
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Let's Build Together <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
