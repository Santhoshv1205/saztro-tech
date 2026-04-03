import { useState } from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'RMK ZapOut',
    description:
      'Enterprise-grade campus workflow automation system handling gate pass and on-duty approvals with role-based access control, JWT authentication, real-time tracking, and audit logs.',
    category: 'Web App',
    categoryColor: 'from-blue-400 to-indigo-500',
    outcome: 'Digitized campus workflow & reduced manual approval delays',
    outcomeEmoji: '🚀',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'JWT'],
    emoji: '⚡',
    bg: 'from-blue-50 to-indigo-50',
    border: 'rgba(99,102,241,0.2)',
    live: 'https://rmkzapout.web.app/',
  },
  {
    id: 2,
    title: 'HSE-FLS',
    description:
      'IoT-powered intelligent monitoring system tracking environmental data and human stress indicators with real-time analytics using a Firebase-backed React dashboard.',
    category: 'IoT System',
    categoryColor: 'from-purple-400 to-indigo-500',
    outcome: 'Real-time monitoring for smarter environmental insights',
    outcomeEmoji: '📊',
    tags: ['React', 'Firebase', 'ESP32', 'IoT'],
    emoji: '🧠',
    bg: 'from-purple-50 to-indigo-50',
    border: 'rgba(168,85,247,0.2)',
    live: 'https://hse-fls.web.app/',
  },
  {
    id: 3,
    title: 'Resume Revamp – IT Professional',
    description:
      'Complete resume overhaul with ATS optimisation and a tailored cover letter for a software engineer seeking senior-level roles.',
    category: 'Resume',
    categoryColor: 'from-emerald-400 to-teal-500',
    outcome: 'Helped client land job at top MNC',
    outcomeEmoji: '🚀',
    tags: ['ATS Optimisation', 'Cover Letter', 'LinkedIn'],
    emoji: '📄',
    bg: 'from-emerald-50 to-teal-50',
    border: 'rgba(16,185,129,0.2)',
    live: '#',
  },
  {
    id: 4,
    title: 'TechBrand Social Kit',
    description:
      'A complete social media branding kit — 30 custom templates for Instagram, LinkedIn, and Twitter for a tech startup.',
    category: 'Design',
    categoryColor: 'from-pink-400 to-fuchsia-500',
    outcome: 'Improved brand engagement by 120%',
    outcomeEmoji: '✨',
    tags: ['Figma', 'Canva Pro', 'Brand Strategy'],
    emoji: '🎯',
    bg: 'from-pink-50 to-fuchsia-50',
    border: 'rgba(236,72,153,0.2)',
    live: '#',
  },
  {
    id: 5,
    title: 'IEEE Smart Grid Paper',
    description:
      'End-to-end research paper assistance on IoT-based smart grid monitoring — from structuring to IEEE journal submission.',
    category: 'IEEE Paper',
    categoryColor: 'from-red-400 to-rose-500',
    outcome: 'Paper accepted in IEEE Xplore conference',
    outcomeEmoji: '🏅',
    tags: ['IEEE Format', 'Research', 'Technical Writing'],
    emoji: '📑',
    bg: 'from-red-50 to-rose-50',
    border: 'rgba(239,68,68,0.2)',
    live: '#',
  },
  {
    id: 6,
    title: 'ShopEase E-commerce App',
    description:
      'A modern e-commerce web app with product catalogues, cart, Razorpay payments, and an admin dashboard for a local retailer.',
    category: 'Web Dev',
    categoryColor: 'from-orange-400 to-amber-500',
    outcome: 'Generated ₹2L+ in first-month online sales',
    outcomeEmoji: '💰',
    tags: ['React', 'Express', 'Razorpay', 'MySQL'],
    emoji: '🛒',
    bg: 'from-orange-50 to-amber-50',
    border: 'rgba(245,158,11,0.2)',
    live: '#',
  },
];

export default function Projects() {
  const [hovered, setHovered] = useState(null);

  return (
    <section
      id="projects"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #f2f4ff 0%, #eaedff 100%)' }}
    >
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-16 fade-in">
          <span className="badge mb-4 inline-block">Portfolio</span>
          <h2 className="section-heading gradient-text-2 mb-4">
            Our Work Speaks
          </h2>
          <p className="section-sub mx-auto text-center">
            Real projects. Real results. Here's a snapshot of what we've built,
            designed, and delivered.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((p, i) => (
            <div
              key={p.id}
              className={`fade-in delay-${(i % 3) * 100 + 100} group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-400`}
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                backgroundImage: `linear-gradient(145deg, ${p.bg.replace(
                  'from-',
                  ''
                ).replace(' to-', ', ')})`,
                border: `1.5px solid ${p.border}`,
                boxShadow:
                  hovered === p.id
                    ? `0 20px 50px ${p.border.replace(
                        '0.2)',
                        '0.5)'
                      )}, 0 8px 24px rgba(0,0,0,0.08)`
                    : '0 4px 20px rgba(0,0,0,0.06)',
                transform:
                  hovered === p.id
                    ? 'translateY(-8px) scale(1.01)'
                    : 'translateY(0)',
              }}
            >
              <div className="p-6 pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-md"
                      style={{
                        backgroundImage: `linear-gradient(135deg, ${p.categoryColor.replace(
                          'from-',
                          ''
                        ).replace(' to-', ', ')})`,
                      }}
                    >
                      {p.emoji}
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm"
                      style={{
                        backgroundImage: `linear-gradient(135deg, ${p.categoryColor.replace(
                          'from-',
                          ''
                        ).replace(' to-', ', ')})`,
                      }}
                    >
                      {p.category}
                    </span>
                  </div>

                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{
                      background: 'rgba(255,255,255,0.8)',
                      color: '#6366f1',
                      border: '1px solid rgba(99,102,241,0.25)',
                    }}
                  >
                    Live <ExternalLink size={11} />
                  </a>
                </div>

                <h3 className="font-bold text-lg text-slate-800 mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-600">{p.description}</p>
              </div>

              <div className="px-6 pb-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full text-xs font-medium"
                    style={{
                      background: 'rgba(255,255,255,0.7)',
                      color: '#475569',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mx-4 mb-5 px-4 py-3 rounded-xl flex items-center gap-2 bg-white/70">
                <span>{p.outcomeEmoji}</span>
                <p className="text-xs font-semibold text-slate-700">
                  {p.outcome}
                </p>
              </div>

              <div
                className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                  opacity: hovered === p.id ? 1 : 0,
                  transform: hovered === p.id ? 'scale(1)' : 'scale(0.5)',
                }}
              >
                <ArrowUpRight size={16} color="white" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}