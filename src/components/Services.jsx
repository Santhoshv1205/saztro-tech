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
      'Navigating the job application process can be overwhelming. We guide you through every step — from finding the right opportunities to crafting applications that get results.',
    features: [
      'Job role identification & market research',
      'Application form filling & review',
      'Government job guidance',
      'Private sector application strategy',
      'Interview preparation',
      'Follow-up email templates',
    ],
    ideal: 'Job seekers, fresh graduates',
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
      'We provide complete support for students navigating higher education.',
    features: [
      'College selection',
      'Application assistance',
      'SOP writing',
      'Scholarships',
      'Document prep',
      'Post-admission guidance',
    ],
    ideal: 'Students & parents',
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
      'We help publish IEEE papers from idea to submission.',
    features: [
      'Topic selection',
      'Formatting',
      'Writing',
      'Plagiarism check',
      'Submission',
    ],
    ideal: 'Students & researchers',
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
      'We create high-impact visual designs.',
    features: [
      'Social media',
      'Event posters',
      'Branding',
      'Infographics',
    ],
    ideal: 'Businesses & creators',
  },
];

export default function Services() {
  const [active, setActive] = useState(null);

  return (
    <section
      id="services"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f2f4ff 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        <div className="text-center mb-14 fade-in">
          <span className="badge mb-4 inline-block">What We Do</span>
          <h2 className="section-heading gradient-text-2 mb-4">Our Services</h2>
          <p className="section-sub mx-auto text-center">
            Click on any service to learn more.
          </p>
        </div>

        {/* 🔥 FIXED GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

          {services.map((svc, i) => {
            const isActive = active === svc.id;

            return (
              <div key={svc.id} className={`fade-in delay-${(i % 4) * 100 + 100}`}>

                {!isActive && (
                  <button
                    onClick={() => setActive(svc.id)}
                    className="text-left neu-card p-6 flex flex-col gap-4 w-full h-full"
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                      style={{
                        backgroundImage: `linear-gradient(135deg, ${svc.gradient.replace('from-', '').replace(' to-', ', ')})`,
                        boxShadow: `0 6px 18px ${svc.glow}`,
                      }}
                    >
                      {svc.emoji}
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-800">{svc.title}</h3>
                      <p className="text-xs text-slate-500">{svc.short}</p>
                    </div>

                    <span className="mt-auto text-xs text-indigo-500">
                      Learn more →
                    </span>
                  </button>
                )}

                {isActive && (
                  <div className="glass-card p-6 relative h-full">

                    <button
                      onClick={() => setActive(null)}
                      className="absolute top-3 right-3"
                    >
                      <X size={16} />
                    </button>

                    <h3 className="font-bold text-lg mb-2">{svc.title}</h3>
                    <p className="text-sm text-slate-600 mb-3">{svc.description}</p>

                    <ul className="text-xs space-y-1">
                      {svc.features.slice(0, 4).map(f => (
                        <li key={f}>✔ {f}</li>
                      ))}
                    </ul>

                  </div>
                )}

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}