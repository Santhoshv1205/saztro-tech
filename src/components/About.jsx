import { Code2, Palette, Lightbulb } from 'lucide-react';

const founders = [
  {
    name: 'Surendar',
    role: 'Full-Stack Developer',
    description:
      'Crafts end-to-end web applications with modern frameworks. From pixel-perfect frontends to robust backend architectures.',
    icon: Code2,
    gradient: 'from-indigo-400 to-violet-500',
    glow: 'rgba(99,102,241,0.4)',
    emoji: '👨‍💻',
    skills: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
  },
  {
    name: 'Santhosh',
    role: 'Software Dev & Creative Designer',
    description:
      'Bridges the gap between engineering and aesthetics. Builds software that not only works but looks stunning.',
    icon: Palette,
    gradient: 'from-violet-400 to-purple-500',
    glow: 'rgba(168,85,247,0.4)',
    emoji: '🎨',
    skills: ['UI/UX', 'Figma', 'Python', 'Branding'],
  },
  {
    name: 'Tharunkumar',
    role: 'Tech Problem Solver & Social Media Handler',
    description:
      'The strategic mind behind our digital presence. Solves complex tech problems and amplifies brand visibility.',
    icon: Lightbulb,
    gradient: 'from-pink-400 to-rose-500',
    glow: 'rgba(236,72,153,0.4)',
    emoji: '💡',
    skills: ['Strategy', 'SEO', 'Marketing', 'Support'],
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #f2f4ff 0%, #ffffff 100%)' }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="text-center mb-16 fade-in">
          <span className="badge mb-4 inline-block">Our Story</span>
          <h2 className="section-heading gradient-text-2 mb-4">Meet the Team Behind Saztro Tech</h2>
          <p className="section-sub mx-auto text-center">
            Three passionate tech professionals united by one mission — to empower
            students, professionals, and businesses with world-class digital solutions.
          </p>
        </div>

        {/* Intro card */}
        <div
          className="neu-card p-8 mb-16 fade-in delay-200 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.05), rgba(168,85,247,0.05))' }}
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary-500 to-accent-500 rounded-l-xl" />
          <div className="grid md:grid-cols-3 gap-8 pl-4">
            {[
              { emoji: '🎯', title: 'Our Mission', text: 'To democratize digital excellence — making premium tech services accessible to everyone from college students to growing businesses.' },
              { emoji: '💎', title: 'Our Values', text: 'Quality, creativity, transparency, and a relentless drive to exceed expectations on every project we take on.' },
              { emoji: '🌱', title: 'Our Vision', text: 'To become the go-to digital partner for 1000+ clients across India, known for results-driven innovation.' },
            ].map((item) => (
              <div key={item.title} className="space-y-2">
                <div className="text-2xl">{item.emoji}</div>
                <h3 className="font-bold text-slate-800" style={{ fontFamily: 'Syne, sans-serif' }}>{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Founder cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {founders.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.name}
                className={`glass-card p-7 flex flex-col items-center text-center fade-in delay-${(i + 1) * 100 + 200}`}
              >
                {/* Avatar */}
                <div
                  className="w-24 h-24 rounded-2xl flex items-center justify-center text-4xl mb-5 relative"
                  style={{
                    background: `linear-gradient(135deg, ${f.gradient.replace('from-', '').replace(' to-', ', ')})`,
                    boxShadow: `0 8px 25px ${f.glow}`,
                  }}
                >
                  {f.emoji}
                  <div
                    className="absolute -bottom-2 -right-2 w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: 'white', boxShadow: `0 4px 12px ${f.glow}` }}
                  >
                    <Icon size={16} style={{ color: '#6366f1' }} />
                  </div>
                </div>

                {/* Info */}
                <h3 className="font-bold text-xl text-slate-800 mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {f.name}
                </h3>
                <span className="badge mb-4">{f.role}</span>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{f.description}</p>

                {/* Skill tags */}
                <div className="flex flex-wrap justify-center gap-2">
                  {f.skills.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        background: 'rgba(99,102,241,0.08)',
                        color: '#6366f1',
                        border: '1px solid rgba(99,102,241,0.15)',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
