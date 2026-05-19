'use client';
import { useEffect, useState } from 'react';
import { ChevronDown, Sparkles, ArrowRight, Play } from 'lucide-react';

const WORDS = ['Commerce', 'Technology', 'Law', 'Management', 'Science'];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Entrance animation
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    // Rotating words
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % WORDS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* ── Background Gradient ── */}
      <div className="absolute inset-0 bg-navy-950" />
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* ── Animated Orbs ── */}
      <div
        className="orb w-[600px] h-[600px] bg-sapphire-500/20 top-[-200px] left-[-200px] animate-float"
        style={{ animationDuration: '10s' }}
      />
      <div
        className="orb w-[500px] h-[500px] bg-gold-500/15 bottom-[-150px] right-[-150px] animate-float-slow"
        style={{ animationDuration: '14s' }}
      />
      <div
        className="orb w-[300px] h-[300px] bg-sapphire-400/15 top-[40%] right-[20%] animate-float-fast"
        style={{ animationDuration: '8s' }}
      />

      {/* ── Geometric Accent ── */}
      <div className="absolute top-24 right-12 w-32 h-32 border border-white/5 rounded-3xl rotate-12 animate-spin-slow hidden lg:block" />
      <div className="absolute bottom-32 left-16 w-20 h-20 border border-gold-500/20 rounded-2xl -rotate-12 animate-float hidden lg:block" />
      <div className="absolute top-1/3 left-8 w-2 h-24 bg-gradient-to-b from-sapphire-500/60 to-transparent rounded-full hidden lg:block" />
      <div className="absolute top-1/3 right-8 w-2 h-16 bg-gradient-to-b from-gold-500/60 to-transparent rounded-full hidden lg:block" />

      {/* ── Main Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="max-w-5xl mx-auto text-center">

          {/* Admission badge */}
          <div
            className={`inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/30 text-gold-400 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-8 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            Admissions Open 2026–27
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          </div>

          {/* Main Headline */}
          <h1
            className={`font-display font-bold leading-[1.05] tracking-tight mb-6 transition-all duration-700 delay-100 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="block text-2xl sm:text-3xl md:text-4xl text-gray-300 font-light font-body mb-3 tracking-wide">
              Shape Your Future in
            </span>
            <span className="block text-5xl sm:text-7xl md:text-8xl gradient-text pb-2">
              {WORDS[wordIndex]}
            </span>
            <span className="block text-4xl sm:text-5xl md:text-6xl text-white mt-2">
              at JG University
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className={`text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            A <span className="text-white font-medium">New Age Tech-Driven University</span> in Ahmedabad.
            UGC approved. Industry-aligned curriculum. Powered by ASIA Charitable Trust since{' '}
            <span className="text-gold-400 font-medium">1965</span>.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center mb-16 transition-all duration-700 delay-300 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <a href="#programs" className="btn-primary">
              <span>Explore Programs</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#cta" className="btn-secondary">
              <span>Apply Now</span>
              <ChevronDown className="w-4 h-4" />
            </a>
          </div>

          {/* Video Promo Badge */}
          <div
            className={`flex justify-center mb-16 transition-all duration-700 delay-400 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <a
              href="https://www.youtube.com/watch?v=QuRupPh1kAU"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 glass-card px-5 py-3 rounded-full hover:bg-white/8 transition-all duration-300 group"
            >
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
              </div>
              <span className="text-sm text-gray-300 font-medium group-hover:text-white transition-colors">
                Watch University Overview
              </span>
              <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
            </a>
          </div>

          {/* Stat Strip */}
          <div
            className={`grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto transition-all duration-700 delay-500 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {[
              { value: '1965', label: 'Established' },
              { value: '17+', label: 'Colleges' },
              { value: '10K+', label: 'Alumni' },
              { value: 'UGC', label: 'Approved' },
            ].map((stat) => (
              <div key={stat.label} className="glass-card rounded-2xl px-4 py-4 text-center">
                <p className="font-display font-bold text-2xl sm:text-3xl gradient-text-gold">{stat.value}</p>
                <p className="text-gray-500 text-xs font-medium tracking-widest uppercase mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-gray-600 text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 text-gray-600" />
      </div>

      {/* ── Bottom Gradient Fade ── */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-950 to-transparent pointer-events-none" />
    </section>
  );
}
