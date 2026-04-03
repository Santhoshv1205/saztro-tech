import { useState } from 'react';
import {
  Globe, User, FileText, Briefcase, GraduationCap, BookOpen, Paintbrush,
  X, ArrowRight, Check
} from 'lucide-react';

const services = [
  {
    id: 'web',
    icon: Globe,
    emoji: '🌐',
    title: 'Web Development',
    short: 'Full-stack websites & powerful web apps',
    gradient: 'from-blue-400 to-indigo-500',
    glow: 'rgba(99,102,241,0.35)',
    description:
      'We build end-to-end web solutions — from stunning landing pages to full-featured web applications. Every project is crafted with modern tech stacks ensuring performance, scalability, and a flawless user experience.',
    features: [
      'Custom React / Next.js frontends',
      'Node.js & Express backend APIs',
      'MongoDB / PostgreSQL database design',
      'RESTful API & third-party integrations',
      'SEO-optimised, mobile-first responsive design',
      'Deployment on Vercel, Netlify, or AWS',
    ],
    ideal: 'Startups, businesses, personal brands',
  },
  {
    id: 'portfolio',
    icon: User,
    emoji: '💼',
    title: 'Portfolio Design',
    short: 'Personal branding & professional websites',
    gradient: 'from-violet-400 to-purple-500',
    glow: 'rgba(168,85,247,0.35)',
    description:
      'Stand out from the crowd with a portfolio that tells your story powerfully. We create visually stunning, highly personalised websites that showcase your work, skills, and personality to potential clients and employers.',
    features: [
      'Custom domain setup & hosting guidance',
      'Unique design tailored to your personality',
      'Project showcase with live demos',
      'Blog / testimonials integration',
      'Contact forms & social links',
      'Fast-loading, optimised performance',
    ],
    ideal: 'Developers, designers, freelancers, students',
  },
  {
    id: 'resume',
    icon: FileText,
    emoji: '📄',
    title: 'Resume Building',
    short: 'ATS-friendly resumes & compelling cover letters',
    gradient: 'from-emerald-400 to-teal-500',
    glow: 'rgba(16,185,129,0.35)',
    description:
      'Your resume is your first impression — make it count. We craft professional, ATS-optimised resumes that pass digital filters and impress human recruiters, significantly increasing your callback rate.',
    features: [
      'ATS keyword optimisation for your target role',
      'Clean, modern formatting that stands out',
      'Tailored content for specific industries',
      'Compelling cover letters that tell your story',
      'LinkedIn profile optimisation',
      'Multiple format versions (PDF, Word)',
    ],
    ideal: 'Fresh graduates, career switchers, professionals',
  },
  {
    id: 'jobapp',
    icon: Briefcase,
    emoji: '🏢',
    title: 'Job Application Assistance',
    short: 'Private & public sector application support',
    gradient: 'from-orange-400 to-amber-500',
    glow: 'rgba(245,158,11,0.35)',
    description:
      'Navigating the job application process can be overwhelming. We guide you through every step — from finding the right opportunities to crafting applications that get results, for both private companies and government positions.',
    features: [
      'Job role identification & market research',
      'Application form filling & review',
      'Government job (SSC, TNPSC, UPSC) guidance',
      'Private sector application strategy',
      'Interview preparation & mock sessions',
      'Follow-up email templates',
    ],
    ideal: 'Job seekers, fresh graduates, government job aspirants',
  },
  {
    id: 'student',
    icon: GraduationCap,
    emoji: '🎓',
    title: 'Student Support',
    short: 'College application to admission guidance',
    gradient: 'from-sky-400 to-cyan-500',
    glow: 'rgba(14,165,233,0.35)',
    description:
      'From choosing the right college to completing the application process, we provide comprehensive guidance for students navigating higher education. We simplify complex processes and help you make informed decisions.',
    features: [
      'College selection & shortlisting strategy',
      'Application form assistance (TANCA, JOSAA, etc.)',
      'Statement of Purpose (SOP) writing',
      'Scholarship identification & application',
      'Document preparation & checklist',
      'Post-admission guidance & support',
    ],
    ideal: 'School leavers, undergraduate students, parents',
  },
  {
    id: 'ieee',
    icon: BookOpen,
    emoji: '📑',
    title: 'IEEE Paper Assistance',
    short: 'Research paper writing & publication support',
    gradient: 'from-red-400 to-rose-500',
    glow: 'rgba(239,68,68,0.35)',
    description:
      "Publishing research doesn't have to be daunting. We assist students and researchers in writing, formatting, and submitting IEEE-standard technical papers, from initial concept to final publication acceptance.",
    features: [
      'Topic selection & literature review guidance',
      'IEEE paper structure & formatting',
      'Abstract, introduction & methodology writing',
      'Results, discussion & conclusion framing',
      'Plagiarism checking & reduction',
      'Journal / conference submission support',
    ],
    ideal: 'Engineering students, researchers, academicians',
  },
  {
    id: 'poster',
    icon: Paintbrush,
    emoji: '🎨',
    title: 'Poster Design',
    short: 'Creative visuals & social media graphics',
    gradient: 'from-pink-400 to-fuchsia-500',
    glow: 'rgba(236,72,153,0.35)',
    description:
      'Visual communication is powerful. We create eye-catching, brand-consistent posters and social media graphics that captivate your audience, drive engagement, and reinforce your brand identity across all platforms.',
    features: [
      'Social media content (Instagram, LinkedIn, Twitter)',
      'Event & promotional poster design',
      'Brand identity & logo creation',
      'Infographic design',
      'Print-ready & digital format delivery',
      'Consistent brand style guide',
    ],
    ideal: 'Businesses, events, social media creators, colleges',
  },
];

export default function Services() {
  const [active, setActive] = useState(null);

  const selected = services.find((s) => s.id === active);

  return (
    <section
      id="services"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f2f4ff 100%)' }}
    >
      {/* Background orb */}
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="text-center mb-14 fade-in">
          <span className="badge mb-4 inline-block">What We Do</span>
          <h2 className="section-heading gradient-text-2 mb-4">Our Services</h2>
          <p className="section-sub mx-auto text-center">
            Click on any service to learn more. We deliver premium quality across
            every discipline we touch.
          </p>
        </div>

        {/* Service grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            const isActive = active === svc.id;
            return (
              <button
                key={svc.id}
                onClick={() => setActive(isActive ? null : svc.id)}
                className={`fade-in delay-${(i % 4) * 100 + 100} text-left neu-card p-6 flex flex-col gap-4 transition-all duration-300 focus:outline-none ${
                  isActive
                    ? 'ring-2 ring-primary-400 shadow-glow'
                    : 'hover:ring-1 hover:ring-primary-300'
                }`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{
                    background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
                    backgroundImage: `linear-gradient(135deg, ${svc.gradient.replace('from-', '').replace(' to-', ', ')})`,
                    boxShadow: `0 6px 18px ${svc.glow}`,
                  }}
                >
                  {svc.emoji}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {svc.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{svc.short}</p>
                </div>
                <span
                  className="mt-auto text-xs font-semibold flex items-center gap-1"
                  style={{ color: '#6366f1' }}
                >
                  {isActive ? 'Close ✕' : 'Learn more'} <ArrowRight size={12} />
                </span>
              </button>
            );
          })}
        </div>

        {/* Expanded panel */}
        {selected && (
          <div className="mt-8 glass-card p-8 service-expand relative fade-in visible">
            <button
              onClick={() => setActive(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
            >
              <X size={18} />
            </button>

            <div className="grid md:grid-cols-2 gap-8 items-start">
              {/* Left */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${selected.gradient.replace('from-', '').replace(' to-', ', ')})`,
                      boxShadow: `0 8px 20px ${selected.glow}`,
                    }}
                  >
                    {selected.emoji}
                  </div>
                  <div>
                    <h3 className="font-bold text-2xl text-slate-800" style={{ fontFamily: 'Syne, sans-serif' }}>
                      {selected.title}
                    </h3>
                    <span className="badge">{selected.ideal}</span>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">{selected.description}</p>

                <button
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-6 btn-primary"
                >
                  Get a Quote <ArrowRight size={15} />
                </button>
              </div>

              {/* Right – feature list */}
              <div>
                <h4 className="font-bold text-slate-700 mb-4 text-sm uppercase tracking-widest">What's Included</h4>
                <ul className="space-y-3">
                  {selected.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span
                        className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', boxShadow: '0 3px 8px rgba(99,102,241,0.4)' }}
                      >
                        <Check size={11} color="white" strokeWidth={3} />
                      </span>
                      <span className="text-sm text-slate-700">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
