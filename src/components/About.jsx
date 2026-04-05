import { Code, Code2, Lightbulb } from 'lucide-react';
import avatar from '../assets/projects/avatar.png';

const founders = [
  {
    name: 'Surendar',
    role: 'Full-Stack Developer (Backend Focus)',
    description:
      'Specializes in building scalable backend systems and robust APIs. Focused on performance, security, and clean architecture to power modern web applications.',
    icon: Code,
    skills: ['Node.js', 'API Development & Integration', 'MongoDB', 'Deployment'],
  },
  {
    name: 'Santhosh',
    role: 'Software Developer & Creative Designer',
    description:
      'Focuses on crafting modern frontend experiences along with personal branding and portfolio systems. Combines design and development to create visually stunning digital products.',
    icon: Code2,
    skills: ['Frontend Engineering', 'UI/UX', 'Personal Branding', 'Digital Portfolio Architecture'],
  },
  {
    name: 'Tharunkumar',
    role: 'Tech Problem Solver & Social Media Handler',
    description:
      'The strategic mind behind our digital presence. Solves complex tech problems and amplifies brand visibility through smart marketing and optimization.',
    icon: Lightbulb,
    skills: ['Growth Strategy', 'Brand Positioning', 'Digital Marketing', 'Tech Support'],
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #f2f4ff 0%, #ffffff 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Heading */}
        <div className="text-center mb-16 fade-in">
          <span className="badge mb-4 inline-block">Our Story</span>
          <h2 className="section-heading gradient-text-2 mb-4">
            Meet the Team Behind Saztro Tech
          </h2>
        </div>

        {/* Founder cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {founders.map((f) => {
            const Icon = f.icon;

            return (
              <div
                key={f.name}
                className="neu-card p-7 flex flex-col items-center text-center transition-all duration-300 will-change-transform"
                style={{
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.2s ease',
                }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  const y = e.clientY - rect.top;

                  const rotateX = ((y / rect.height) - 0.5) * 20;
                  const rotateY = ((x / rect.width) - 0.5) * -20;

                  e.currentTarget.style.transform =
                    `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform =
                    'perspective(700px) rotateX(0deg) rotateY(0deg) scale(1)';
                }}
              >

                {/* Avatar */}
                <div
                  className="w-28 h-28 rounded-2xl overflow-hidden mb-5 relative"
                  style={{
                    transform: 'translateZ(60px)',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.08)',
                  }}
                >
                  <img
                    src={avatar}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />

                  {/* Icon badge */}
                  <div
                    className="absolute -bottom-2 -right-2 w-8 h-8 rounded-lg flex items-center justify-center bg-white"
                    style={{ boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}
                  >
                    <Icon size={16} className="icon-color" />
                  </div>
                </div>

                {/* Name */}
                <h3
                  className="font-bold text-xl text-slate-800 mb-1"
                  style={{
                    fontFamily: 'Syne, sans-serif',
                    transform: 'translateZ(40px)',
                  }}
                >
                  {f.name}
                </h3>

                {/* Role */}
                <span
                  className="badge mb-4"
                  style={{ transform: 'translateZ(30px)' }}
                >
                  {f.role}
                </span>

                {/* Description */}
                <p
                  className="text-sm text-slate-600 leading-relaxed mb-5"
                  style={{ transform: 'translateZ(20px)' }}
                >
                  {f.description}
                </p>

                {/* Skills */}
                <div
                  className="flex flex-wrap justify-center gap-2"
                  style={{ transform: 'translateZ(10px)' }}
                >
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

        {/* Mission / Values / Vision */}
        <div className="mt-20 neu-card p-8 md:p-10">
          <div className="grid md:grid-cols-3 gap-8 text-left">

            <div>
              <div className="text-2xl mb-3">🎯</div>
              <h3 className="font-semibold text-lg mb-2 text-slate-800">
                Our Mission
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To democratize digital excellence — making premium tech services accessible to everyone from college students to growing businesses.
              </p>
            </div>

            <div>
              <div className="text-2xl mb-3">💎</div>
              <h3 className="font-semibold text-lg mb-2 text-slate-800">
                Our Values
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Quality, creativity, transparency, and a relentless drive to exceed expectations on every project we take on.
              </p>
            </div>

            <div>
              <div className="text-2xl mb-3">🌱</div>
              <h3 className="font-semibold text-lg mb-2 text-slate-800">
                Our Vision
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To become the go-to digital partner for 1000+ clients across India, known for results-driven innovation.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}