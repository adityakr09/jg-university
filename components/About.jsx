'use client';
import { useEffect } from 'react';
import { useScrollReveal } from '@/hooks/useScrollAnimation';
import { CheckCircle2, Award, Globe2, BookOpen, Cpu } from 'lucide-react';

const FEATURES = [
  { icon: Award, text: 'UGC Approved University', color: 'text-gold-400' },
  { icon: Globe2, text: 'International Collaborations', color: 'text-sapphire-400' },
  { icon: BookOpen, text: 'NEP 2020 Compliant Programs', color: 'text-green-400' },
  { icon: Cpu, text: 'Industry-Integrated Curriculum', color: 'text-purple-400' },
  { icon: CheckCircle2, text: 'Full Pay On-The-Job Training', color: 'text-gold-400' },
  { icon: CheckCircle2, text: '24×7 Campus Facilities Access', color: 'text-sapphire-400' },
];

export default function About() {
  useScrollReveal();

  return (
    <section id="about" className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-navy-950" />
      <div className="orb w-[400px] h-[400px] bg-sapphire-500/10 right-0 top-1/2 -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: Text ── */}
          <div className="reveal-left">
            <div className="section-label mb-6">About JG University</div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
              A New Age{' '}
              <span className="gradient-text-blue">Tech-Driven</span>{' '}
              University
            </h2>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-6">
              JG University empowers students not to restrict themselves — but to explore and gain wisdom beyond the pages of books. Our pedagogy is designed to match everyday challenges while bringing out the academic brilliance of every knowledge seeker.
            </p>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-10">
              Sponsored by the <span className="text-white font-medium">ASIA Charitable Trust</span>, which has been shaping education since <span className="text-gold-400 font-semibold">1965</span>, successfully managing 17 colleges and 3 schools across Gujarat.
            </p>

            {/* Features Checklist */}
            <div className="grid sm:grid-cols-2 gap-3 mb-10">
              {FEATURES.map((f, i) => {
                const Icon = f.icon;
                return (
                  <div key={i} className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 flex-shrink-0 ${f.color}`} />
                    <span className="text-gray-300 text-sm">{f.text}</span>
                  </div>
                );
              })}
            </div>

            <a href="#programs" className="btn-secondary inline-flex">
              <span>View All Programs</span>
            </a>
          </div>

          {/* ── Right: Visual Card Stack ── */}
          <div className="reveal-right relative">
            {/* Main card */}
            <div className="glass-card rounded-3xl p-8 relative z-10">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sapphire-500 to-gold-500 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl text-white mb-1">Our Mission</h3>
                  <p className="text-sapphire-400 text-sm font-medium">Knowledge Beyond Books</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm mb-6">
                "Excellence is a matter of choice. JG University aims to bring excellence in everything it does — striking an equilibrium between state-of-the-art infrastructure and globally recognised high-quality education."
              </p>
              <div className="flex gap-4">
                <div className="flex-1 glass-card rounded-xl p-4 text-center">
                  <p className="font-display font-bold text-2xl gradient-text-gold">NEP</p>
                  <p className="text-gray-500 text-xs mt-1">2020 Compliant</p>
                </div>
                <div className="flex-1 glass-card rounded-xl p-4 text-center">
                  <p className="font-display font-bold text-2xl gradient-text-blue">UGC</p>
                  <p className="text-gray-500 text-xs mt-1">Approved</p>
                </div>
                <div className="flex-1 glass-card rounded-xl p-4 text-center">
                  <p className="font-display font-bold text-2xl text-green-400">IIoT</p>
                  <p className="text-gray-500 text-xs mt-1">Lab Ready</p>
                </div>
              </div>
            </div>

            {/* Floating accent card */}
            <div className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-5 max-w-xs z-20 shadow-2xl border border-gold-500/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/20 flex items-center justify-center">
                  <Award className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Ranked & Recognised</p>
                  <p className="text-gray-500 text-xs">Multiple national awards</p>
                </div>
              </div>
              <div className="flex gap-2">
                {['Bharat Jyoti', 'ICAI Gem Award', 'CCS Excellence'].map((award) => (
                  <span key={award} className="bg-gold-500/10 text-gold-400 text-[10px] px-2 py-1 rounded-full border border-gold-500/20 whitespace-nowrap">
                    {award}
                  </span>
                ))}
              </div>
            </div>

            {/* Floating top-right badge */}
            <div className="absolute -top-4 -right-4 glass-card rounded-2xl p-4 z-20 border border-sapphire-500/20">
              <p className="text-2xl font-display font-bold gradient-text-blue">60+</p>
              <p className="text-gray-400 text-xs">Programs Offered</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
