import { useState } from 'react';
import { ExternalLink } from 'lucide-react';

import zapoutImg from "../assets/projects/zapout.png";
import hseImg from "../assets/projects/hsefls.png";
import iconImg from "../assets/projects/iconedu.png";
import coffeeImg from "../assets/projects/coffeespot.png";
import profuelImg from "../assets/projects/profuel.png";

const projects = [
  {
    id: 1,
    title: 'Icon Edu Site',
    description:
      'Modern educational institution website with responsive UI, landing sections, and smooth animations.',
    category: 'Web Design',
    tags: ['React', 'UI/UX','Firebase', 'Responsive'],
    outcome: 'Professional school website',
    outcomeEmoji: '🎓',
    image: iconImg,
    live: 'https://icon-edu-site.web.app/',
  },
  {
    id: 2,
    title: 'RMK ZapOut',
    description:
      'Enterprise-grade campus workflow automation system with role-based access, JWT auth, and real-time tracking.',
    category: 'Web App',
    tags: ['React', 'Node.js', 'Whatsappweb.js', 'MySQL'],
    outcome: 'Automated campus workflows',
    outcomeEmoji: '🚀',
    image: zapoutImg,
    live: 'https://rmkzapout.web.app/',
  },
  {
    id: 3,
     title: 'CoffeeSpot Web App',
    description:
      'Full-stack coffee ordering platform with billing, cart, and rewards system.',
    category: 'Web App',
    tags: ['React', 'Node.js', 'MySQL', 'Firebase'],
    outcome: 'Improved ordering experience',
    outcomeEmoji: '☕',
    image: coffeeImg,
    live: 'https://caffeeespot.web.app/',
  },
  {
    id: 4,
    title: 'HSE-FLS',
    description:
      'IoT system tracking environmental and stress data with real-time Firebase dashboard.',
    category: 'IoT System',
    tags: ['React', 'Firebase', 'ESP32'],
    outcome: 'Smart monitoring system',
    outcomeEmoji: '📊',
    image: hseImg,
    live: 'https://hse-fls.web.app/',
  },
  {
    id: 5,
    title: 'ProFuel App',
    description:
      'Fuel station management system with billing, inventory tracking, and dashboards.',
    category: 'Web App',
    tags: ['React', 'Dashboard'],
    outcome: 'Simplified operations',
    outcomeEmoji: '⛽',
    image: profuelImg,
    live: 'https://surendar-k.github.io/Profuel/',
  },
  {
    id: 6,
    title: 'TechBrand Social Kit',
    description:
      '30+ social media templates for consistent branding across platforms.',
    category: 'Design',
    tags: ['Figma', 'Branding'],
    outcome: 'Boosted engagement by 120%',
    outcomeEmoji: '✨',
    image: null,
    live: '#',
  },
];

export default function Projects() {
  const [hovered, setHovered] = useState(null);

  return (
<section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((p) => (
            <div
              key={p.id}
              className="group rounded-2xl overflow-hidden transition-all duration-300"
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                border: '1px solid rgba(0,0,0,0.08)',
                transform: hovered === p.id ? 'translateY(-8px)' : 'none',
              }}
            >

              {/* IMAGE */}
              {p.image && (
                <div className="h-44 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
              )}

              {/* CONTENT */}
              <div className="p-5 bg-white">

                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-indigo-500">
                    {p.category}
                  </span>

                  <a href={p.live} target="_blank" rel="noreferrer">
                    <ExternalLink size={14} />
                  </a>
                </div>

                <h3 className="font-bold text-lg mb-2">{p.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{p.description}</p>

                <div className="flex flex-wrap gap-2 mb-3">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs bg-gray-100 px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="text-xs font-semibold text-gray-700">
                  {p.outcomeEmoji} {p.outcome}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}