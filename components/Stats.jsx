'use client';
import { useEffect, useRef } from 'react';
import { useScrollReveal } from '@/hooks/useScrollAnimation';

const STATS = [
  { prefix: '', value: 1965, suffix: '', label: 'Year Established', description: 'Legacy of excellence' },
  { prefix: '', value: 17, suffix: '+', label: 'Colleges', description: 'Under ASIA Trust' },
  { prefix: '', value: 3, suffix: '', label: 'Schools', description: 'Managed campuses' },
  { prefix: '', value: 50, suffix: '+', label: 'Expert Faculty', description: 'Academic & Industry' },
  { prefix: '10', value: null, suffix: 'K+', label: 'Alumni', description: 'Global network' },
  { prefix: '29', value: null, suffix: '+', label: 'UG Programs', description: 'Diverse choices' },
];

function Counter({ target, duration = 2000 }) {
  const ref = useRef(null);
  const ran = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || target === null) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !ran.current) {
          ran.current = true;
          const start = Date.now();
          const tick = () => {
            const progress = Math.min((Date.now() - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(target * eased);
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = target;
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>0</span>;
}

export default function Stats() {
  useScrollReveal();

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950" />
      <div className="orb w-64 h-64 bg-sapphire-500/10 left-1/4 top-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Divider line */}
        <div className="flex items-center gap-6 mb-16 reveal">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-sapphire-500/40 to-transparent" />
          <span className="section-label whitespace-nowrap">By The Numbers</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-sapphire-500/40 to-transparent" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="reveal glass-card glass-card-hover rounded-2xl p-6 text-center"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="font-display font-bold text-3xl sm:text-4xl gradient-text-gold mb-1">
                {stat.prefix}
                {stat.value !== null ? <Counter target={stat.value} /> : null}
                {stat.suffix}
              </div>
              <p className="text-white font-semibold text-sm mb-1">{stat.label}</p>
              <p className="text-gray-500 text-xs">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
