'use client';
import { useState, useEffect } from 'react';
import { Menu, X, GraduationCap, ChevronRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Faculty', href: '#leaders' },
  { label: 'Campus', href: '#campus' },
  { label: 'Testimonials', href: '#testimonials' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-navy-900/90 backdrop-blur-xl shadow-2xl shadow-black/30 border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* ── Logo ── */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sapphire-500 to-gold-500 flex items-center justify-center shadow-lg group-hover:shadow-gold-500/30 transition-shadow duration-300">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gold-400 rounded-full border-2 border-navy-900 animate-pulse" />
              </div>
              <div className="leading-tight">
                <p className="font-display font-bold text-white text-lg leading-none tracking-wide">JG University</p>
                <p className="text-sapphire-400 text-[10px] font-body font-medium tracking-widest uppercase">Ahmedabad · Gujarat</p>
              </div>
            </a>

            {/* ── Desktop Links ── */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="relative px-4 py-2 text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-all duration-200 group"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-4 right-4 h-px bg-gradient-to-r from-sapphire-500 to-gold-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </a>
              ))}
            </div>

            {/* ── Desktop CTA ── */}
            <div className="hidden lg:flex items-center gap-3">
              <a href="#programs" className="text-gray-400 hover:text-white text-sm font-medium transition-colors duration-200">
                Explore
              </a>
              <a href="#cta" className="btn-primary text-xs py-2.5 px-5">
                <span>Apply Now 2026-27</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* ── Mobile Hamburger ── */}
            <button
              className="lg:hidden relative z-50 w-10 h-10 flex items-center justify-center rounded-xl glass-card text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Drawer ── */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />

        {/* Drawer Panel */}
        <div
          className={`absolute right-0 top-0 bottom-0 w-72 bg-navy-900 border-l border-white/10 flex flex-col transition-transform duration-400 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center gap-3 p-6 border-b border-white/10 mt-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sapphire-500 to-gold-500 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-display font-bold text-white text-base">JG University</p>
              <p className="text-sapphire-400 text-xs">Ahmedabad, Gujarat</p>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
            {NAV_LINKS.map((link, i) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 font-medium text-sm transition-all duration-200 group"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {link.label}
                <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-sapphire-400 group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </nav>

          <div className="p-6 border-t border-white/10 space-y-3">
            <a
              href="#cta"
              onClick={() => setMobileOpen(false)}
              className="btn-primary w-full justify-center text-xs"
            >
              <span>Apply Now 2026-27</span>
            </a>
            <p className="text-center text-xs text-gray-500">Deadline: June 2026</p>
          </div>
        </div>
      </div>
    </>
  );
}
