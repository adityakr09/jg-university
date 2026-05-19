'use client';
import { useScrollReveal } from '@/hooks/useScrollAnimation';

const PARTNERS = [
  { name: 'IBM', abbr: 'IBM', color: 'from-blue-600 to-blue-800' },
  { name: 'ISRO', abbr: 'ISRO', color: 'from-orange-500 to-red-600' },
  { name: 'SAC — Space Applications Centre', abbr: 'SAC', color: 'from-indigo-500 to-purple-600' },
  { name: 'Yudiz Solutions', abbr: 'YUDIZ', color: 'from-green-500 to-teal-600' },
  { name: 'Coding Pro', abbr: 'CODE', color: 'from-sapphire-500 to-blue-600' },
  { name: 'Asian-African Chambers', abbr: 'AACI', color: 'from-gold-500 to-orange-600' },
  { name: 'Virtual Height IT', abbr: 'VH', color: 'from-purple-500 to-pink-600' },
  { name: 'Aventure Innovations', abbr: 'AVN', color: 'from-cyan-500 to-blue-500' },
  { name: 'Dev Solutions', abbr: 'DEV', color: 'from-rose-500 to-red-600' },
  { name: 'SAMY', abbr: 'SAMY', color: 'from-amber-500 to-orange-600' },
];

// Duplicate for seamless loop
const ALL = [...PARTNERS, ...PARTNERS];

export default function Partners() {
  useScrollReveal();

  return (
    <section id="partners" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-navy-950" />
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center reveal">
          <div className="section-label mb-5">Our Ecosystem</div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-5">
            Industry{' '}
            <span className="gradient-text-gold">Partners & Collaborators</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Building bridges between academia and industry through powerful partnerships that open doors for our students.
          </p>
        </div>
      </div>

      {/* ── Marquee Track 1 ── */}
      <div className="relative overflow-hidden py-3">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-navy-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-navy-950 to-transparent z-10 pointer-events-none" />

        <div className="marquee-track gap-4">
          {ALL.map((p, i) => (
            <div
              key={`${p.name}-${i}`}
              className="flex-shrink-0 mx-3 glass-card rounded-2xl px-6 py-4 flex items-center gap-4 group hover:border-white/20 transition-all duration-300 w-52"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center flex-shrink-0`}>
                <span className="text-white font-black text-xs">{p.abbr.slice(0, 3)}</span>
              </div>
              <span className="text-gray-300 text-sm font-medium whitespace-nowrap group-hover:text-white transition-colors">
                {p.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Stats Row ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 reveal">
          {[
            { value: '10+', label: 'Industry Partners' },
            { value: '100%', label: 'Placement Support' },
            { value: '5+', label: 'Foreign Universities' },
            { value: '∞', label: 'Opportunities' },
          ].map((stat) => (
            <div key={stat.label} className="glass-card rounded-2xl p-5 text-center">
              <p className="font-display font-bold text-3xl gradient-text-blue mb-1">{stat.value}</p>
              <p className="text-gray-500 text-xs uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
