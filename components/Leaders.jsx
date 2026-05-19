'use client';
import { useScrollReveal } from '@/hooks/useScrollAnimation';
import { Quote, ExternalLink } from 'lucide-react';

const LEADERS = [
  {
    name: 'M.P. Chandran',
    title: 'President',
    org: 'JG University',
    avatar: 'MC',
    color: 'from-sapphire-500 to-blue-600',
    quote:
      'Excellence is a matter of choice. If we choose to be excellent, we will be for sure. JG University aims to bring excellence in everything it does — for students, faculty, staff, parents and all stakeholders.',
    highlights: [
      '30+ years in senior & board-level positions',
      'Chairperson — Education Task Force, Gujarat CCI',
      'Chairman — ASIA Charitable Trust (ACT)',
      'Oversees 17 colleges & 3 schools under ACT',
    ],
    tag: 'Leadership & Vision',
  },
  {
    name: 'Dr. CA Achyut Dani',
    title: 'Director-General & Provost',
    org: 'JG University',
    avatar: 'AD',
    color: 'from-gold-500 to-orange-500',
    quote:
      'Knowledge beyond books is what we believe in. Our curriculum is designed to produce not just graduates, but global change leaders equipped with skills, values, and wisdom.',
    highlights: [
      'Doctorate in Management & Commerce',
      'Fellow — ICAI CRET Committee Member',
      'Bharat Jyoti Award (National) recipient',
      'Author of textbooks for Gujarat Higher Secondary Board',
    ],
    tag: 'Academic Excellence',
  },
];

export default function Leaders() {
  useScrollReveal();

  return (
    <section id="leaders" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-navy-950" />
      <div className="orb w-[400px] h-[400px] bg-gold-500/8 left-0 top-1/2 -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="section-label mb-5">Leadership</div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-5">
            Our{' '}
            <span className="gradient-text-gold">Visionary Leaders</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Decades of combined expertise driving JG University's mission to be a world-class, tech-driven institution.
          </p>
        </div>

        {/* Leaders Grid */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {LEADERS.map((leader, i) => (
            <div
              key={leader.name}
              className={`reveal glass-card rounded-3xl overflow-hidden group ${i === 0 ? 'reveal-left' : 'reveal-right'}`}
            >
              {/* Top Banner */}
              <div className={`bg-gradient-to-r ${leader.color} p-6 relative overflow-hidden`}>
                <div className="absolute inset-0 grid-bg opacity-20" />
                <div className="relative z-10 flex items-end gap-4">
                  {/* Avatar */}
                  <div className="w-20 h-20 rounded-2xl bg-white/20 border-2 border-white/30 flex items-center justify-center backdrop-blur-sm flex-shrink-0">
                    <span className="font-display font-bold text-2xl text-white">{leader.avatar}</span>
                  </div>
                  <div>
                    <span className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-2">
                      {leader.tag}
                    </span>
                    <h3 className="font-display font-bold text-2xl text-white leading-tight">{leader.name}</h3>
                    <p className="text-white/80 text-sm font-medium">{leader.title} · {leader.org}</p>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-7">
                {/* Quote */}
                <div className="relative mb-6">
                  <Quote className="w-8 h-8 text-sapphire-500/30 absolute -top-1 -left-1" />
                  <p className="text-gray-300 italic text-sm leading-relaxed pl-6">
                    "{leader.quote}"
                  </p>
                </div>

                {/* Highlights */}
                <ul className="space-y-2.5">
                  {leader.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${leader.color} flex-shrink-0 mt-1.5`} />
                      <span className="text-gray-400 text-sm">{h}</span>
                    </li>
                  ))}
                </ul>

                {/* Read More */}
                <a
                  href="https://jguni.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center gap-2 text-sapphire-400 hover:text-sapphire-300 text-sm font-medium transition-colors group"
                >
                  <span>View Full Message</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Faculty CTA */}
        <div className="text-center mt-16 reveal">
          <div className="glass-card rounded-3xl p-8 max-w-2xl mx-auto">
            <h3 className="font-display font-bold text-2xl text-white mb-3">50+ Distinguished Faculty Members</h3>
            <p className="text-gray-400 text-sm mb-6">
              From leading academics to industry veterans — our faculty bring unparalleled experience across Schools of Management, Commerce, Computing, Engineering, Law, and Aviation & Hospitality.
            </p>
            <a
              href="https://jguni.in/faculty.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex"
            >
              <span>Meet Our Faculty</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
