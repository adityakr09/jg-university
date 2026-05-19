'use client';
import { GraduationCap, Phone, Mail, MapPin, ArrowRight, ExternalLink, Heart } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Faculty', href: '#leaders' },
  { label: 'Campus Life', href: '#campus' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact Us', href: '#cta' },
];

const PROGRAMS_FOOTER = [
  { label: 'BBA / MBA', href: 'https://jguni.in/bba.html' },
  { label: 'BCA / MCA', href: 'https://jguni.in/bca.html' },
  { label: 'B.Tech / Engineering', href: 'https://jguni.in/b-tech.html' },
  { label: 'B.Com / M.Com', href: 'https://jguni.in/bcom.html' },
  { label: 'LL.B / LL.M', href: 'https://jguni.in/llb.html' },
  { label: 'Ph.D Programs', href: 'https://jguni.in/doctoral-programmes.html' },
  { label: 'Certificate Courses', href: 'https://jguni.in' },
];

const SCHOOLS = [
  'School of Management',
  'School of Commerce',
  'School of Computing',
  'School of Engineering',
  'School of Law',
  'School of Humanities',
  'School of Aviation & Hospitality',
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative pt-20 pb-8 overflow-hidden bg-navy-950 border-t border-white/5">
      {/* BG Grid */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="orb w-80 h-80 bg-sapphire-500/5 left-0 bottom-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Top Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">

          {/* Brand Column */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5 cursor-pointer" onClick={scrollToTop}>
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sapphire-500 to-gold-500 flex items-center justify-center shadow-lg">
                <GraduationCap className="w-5.5 h-5.5 text-white" />
              </div>
              <div>
                <p className="font-display font-bold text-white text-lg leading-none">JG University</p>
                <p className="text-sapphire-400 text-[10px] font-medium tracking-widest uppercase mt-0.5">Ahmedabad · Gujarat</p>
              </div>
            </div>

            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              A New Age Tech-Driven University sponsored by ASIA Charitable Trust. Empowering students since 1965 to excel in a rapidly evolving world.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { label: 'Facebook', href: 'https://www.facebook.com/JGUniversity' },
                { label: 'Instagram', href: 'https://www.instagram.com/jg_university' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/school/jg-university' },
                { label: 'YouTube', href: 'https://www.youtube.com/channel/UCy4TFm0sOCRq0ZRpB8_RCsg' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 glass-card rounded-xl flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-all duration-200 text-xs font-bold"
                  aria-label={s.label}
                >
                  {s.label[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-500 hover:text-white text-sm flex items-center gap-2 group transition-colors duration-200"
                  >
                    <ArrowRight className="w-3 h-3 text-sapphire-600 group-hover:text-sapphire-400 group-hover:translate-x-1 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Programs</h4>
            <ul className="space-y-2.5">
              {PROGRAMS_FOOTER.map((p) => (
                <li key={p.label}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-white text-sm flex items-center gap-2 group transition-colors duration-200"
                  >
                    <ArrowRight className="w-3 h-3 text-gold-600 group-hover:text-gold-400 group-hover:translate-x-1 transition-all duration-200" />
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+917966555586" className="flex items-start gap-3 group">
                  <Phone className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-0.5">Phone</p>
                    <p className="text-gray-300 group-hover:text-white text-sm transition-colors">+91 79665 55586</p>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:admissions@jguni.in" className="flex items-start gap-3 group">
                  <Mail className="w-4 h-4 text-sapphire-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-0.5">Email</p>
                    <p className="text-gray-300 group-hover:text-white text-sm transition-colors">admissions@jguni.in</p>
                  </div>
                </a>
              </li>
              <li>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group">
                  <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-0.5">Address</p>
                    <p className="text-gray-300 group-hover:text-white text-sm leading-relaxed transition-colors">
                      Opp. Nirma University, S.G. Highway, Ahmedabad – 382 481, Gujarat
                    </p>
                  </div>
                </a>
              </li>
            </ul>

            <a
              href="https://jguni.in"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sapphire-400 hover:text-sapphire-300 text-sm font-medium transition-colors group"
            >
              <span>Visit jguni.in</span>
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* ── Schools Strip ── */}
        <div className="border-t border-white/8 pt-10 mb-10">
          <p className="text-gray-600 text-xs uppercase tracking-widest font-medium mb-4 text-center">Schools & Departments</p>
          <div className="flex flex-wrap justify-center gap-2">
            {SCHOOLS.map((school) => (
              <span
                key={school}
                className="bg-white/4 border border-white/8 text-gray-500 text-xs px-3 py-1.5 rounded-full hover:text-gray-300 hover:bg-white/8 transition-all duration-200 cursor-default"
              >
                {school}
              </span>
            ))}
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} JG University. All rights reserved. · UGC Act 1956 Section 2(f) & 12(B) Approved
          </p>
          <div className="flex items-center gap-1 text-gray-600 text-xs">
            <span>Redesigned with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500 mx-0.5" />
            <span>in Ahmedabad</span>
          </div>
          <div className="flex gap-4 text-xs text-gray-600">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
