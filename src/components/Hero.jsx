import { useEffect, useRef } from 'react';
import { ArrowRight, Eye, ChevronDown } from 'lucide-react';

import coffe from '../assets/projects/coffeespot.png';
import hselfs from '../assets/projects/hsefls.png';
import iconedu from '../assets/projects/iconedu.png';
import profuel from '../assets/projects/profuel.png';
import zapout from '../assets/projects/zapout.png';

/* 🔥 FIXED PREMIUM 3D (ALL IMAGES INTERACTIVE) */
function SphereCluster() {
  const containerRef = useRef(null);
  const rotation = useRef({ x: 10, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);

  const projects = [coffe, hselfs, iconedu, profuel, zapout];

  const goToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const el = containerRef.current;
    let frame;

    const animate = () => {
      if (!isDragging.current) {
        velocity.current.y *= 0.95;
        rotation.current.y += velocity.current.y || 0.15;
      }

      el.style.transform = `
        rotateX(${rotation.current.x}deg)
        rotateY(${rotation.current.y}deg)
      `;

      frame = requestAnimationFrame(animate);
    };

    animate();

    const parent = el.parentElement;

    const handleDown = () => (isDragging.current = true);
    const handleUp = () => (isDragging.current = false);

    const handleMove = (e) => {
      if (!isDragging.current) return;

      velocity.current.y = e.movementX * 0.4;
      velocity.current.x = e.movementY * 0.2;

      rotation.current.y += velocity.current.y;
      rotation.current.x -= velocity.current.x;
    };

    parent.addEventListener('mousedown', handleDown);
    parent.addEventListener('mouseup', handleUp);
    parent.addEventListener('mouseleave', handleUp);
    parent.addEventListener('mousemove', handleMove);

    return () => {
      cancelAnimationFrame(frame);
      parent.removeEventListener('mousedown', handleDown);
      parent.removeEventListener('mouseup', handleUp);
      parent.removeEventListener('mouseleave', handleUp);
      parent.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <div
      className="relative w-[460px] h-[460px] sm:w-[600px] sm:h-[600px] mx-auto"
      style={{ perspective: '1600px' }}
    >
      <div
        ref={containerRef}
        className="absolute inset-0"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {projects.map((img, i) => {
          const phi = Math.acos(-1 + (2 * i) / projects.length);
          const theta = Math.sqrt(projects.length * Math.PI) * phi;

          const radius = 260;

          const x = radius * Math.cos(theta) * Math.sin(phi);
          const y = radius * Math.sin(theta) * Math.sin(phi);
          const z = radius * Math.cos(phi);

          const scale = (z + radius) / (2 * radius);

          return (
            <div
              key={i}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `
                  translate3d(${x}px, ${y}px, ${z}px)
                  translate(-50%, -50%)
                `,
                pointerEvents: 'none', // 🔥 FIX
                zIndex: Math.round(scale * 100), // better layering
              }}
            >
              <div style={{ pointerEvents: 'auto' }}>
                <img
                  src={img}
                  alt="project"
                  onClick={goToProjects}
                  style={{
                    width: `${140 + scale * 60}px`,
                    height: `${140 + scale * 60}px`,
                    objectFit: 'cover',
                    borderRadius: '18px',
                    cursor: 'pointer',
                    background: '#fff',
                    padding: '8px',
                    opacity: 1,

                    boxShadow: `0 20px 50px rgba(0,0,0,0.25)`,

                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.2)';
                    e.currentTarget.style.boxShadow =
                      '0 30px 80px rgba(0,0,0,0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow =
                      '0 20px 50px rgba(0,0,0,0.25)';
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;

    const handleMouseMove = (e) => {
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
      style={{
        background: 'linear-gradient(135deg, #f2f4ff 0%, #eaedff 40%, #f5f0ff 100%)',
      }}
    >
      {/* Background */}
      <div className="orb parallax-layer w-96 h-96 bg-primary-300" style={{ top: '-10%', right: '-5%' }} />
      <div className="orb parallax-layer w-72 h-72 bg-accent-400" style={{ bottom: '10%', left: '-5%' }} />
      <div className="orb parallax-layer w-48 h-48 bg-pink-300" style={{ top: '40%', right: '30%' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT */}
          <div className="space-y-7">
            <h1 className="section-heading">
              Turning Ideas Into <br />
              <span className="gradient-text">Results 🚀</span>
            </h1>

            <p className="section-sub">
              We help students, professionals & businesses grow digitally.
            </p>

            <div className="flex gap-4">
              <button onClick={() => scrollTo('#projects')} className="btn-primary">
                <Eye size={17} /> View Projects
              </button>

              <button onClick={() => scrollTo('#contact')} className="btn-outline">
                Get Started <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center items-center">
            <SphereCluster />
          </div>

        </div>
      </div>

      <button
        onClick={() => scrollTo('#about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown size={20} />
      </button>
    </section>
  );
}