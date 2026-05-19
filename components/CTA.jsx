'use client';
import { useScrollReveal } from '@/hooks/useScrollAnimation';
import { ArrowRight, Phone, Mail, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

const BENEFITS = [
  'UGC Approved University',
  'NEP 2020 Compliant Programs',
  'Industry-Aligned Curriculum',
  'Full Pay On-The-Job Training',
  'International Collaborations',
  'World-Class Infrastructure',
];

export default function CTA() {
  useScrollReveal();

  return (
    <section id="cta" className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-navy-950" />
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Gradient orbs */}
      <div className="orb w-[600px] h-[600px] bg-sapphire-500/15 left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2" />
      <div className="orb w-[300px] h-[300px] bg-gold-500/15 -left-24 bottom-0" />
      <div className="orb w-[250px] h-[250px] bg-sapphire-400/10 -right-12 top-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA Card */}
        <div className="glass-card rounded-3xl overflow-hidden border border-sapphire-500/20 reveal">
          <div className="grid lg:grid-cols-2 gap-0">

            {/* ── Left: Call to Action ── */}
            <div className="p-8 sm:p-12 lg:p-16 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-sapphire-600/10 to-transparent" />
              <div className="relative z-10">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/25 text-gold-400 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase mb-8">
                  <Calendar className="w-3.5 h-3.5" />
                  Admissions Open · 2026–27
                </div>

                <h2 className="font-display font-bold text-4xl sm:text-5xl text-white leading-tight mb-6">
                  Begin Your{' '}
                  <span className="gradient-text-gold">Academic Journey</span>{' '}
                  Today
                </h2>

                <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8">
                  Join thousands of JG University graduates who are leading industries across India and the world. Applications for 2026–27 are now open across all programs.
                </p>

                {/* Benefits Checklist */}
                <div className="grid sm:grid-cols-2 gap-3 mb-10">
                  {BENEFITS.map((b) => (
                    <div key={b} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{b}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="https://jguni.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <span>Apply Online Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="tel:+917966555586"
                    className="btn-secondary"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Admissions</span>
                  </a>
                </div>
              </div>
            </div>

            {/* ── Right: Contact Details ── */}
            <div className="p-8 sm:p-12 lg:p-16 border-t lg:border-t-0 lg:border-l border-white/8 bg-white/2 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 to-transparent" />
              <div className="relative z-10 h-full flex flex-col">
                <h3 className="font-display font-bold text-2xl text-white mb-2">Get In Touch</h3>
                <p className="text-gray-500 text-sm mb-8">We're here to guide you at every step of your admission journey.</p>

                {/* Contact Cards */}
                <div className="space-y-4 flex-1">
                  {[
                    {
                      icon: Phone,
                      label: 'Admissions Helpline',
                      value: '+91 79665 55586',
                      href: 'tel:+917966555586',
                      color: 'text-green-400',
                      bg: 'bg-green-500/10',
                    },
                    {
                      icon: Mail,
                      label: 'Email Enquiry',
                      value: 'admissions@jguni.in',
                      href: 'mailto:admissions@jguni.in',
                      color: 'text-sapphire-400',
                      bg: 'bg-sapphire-500/10',
                    },
                    {
                      icon: MapPin,
                      label: 'Campus Address',
                      value: 'Opp. Nirma University, S.G. Highway, Ahmedabad — 382 481, Gujarat, India',
                      href: 'https://maps.google.com',
                      color: 'text-gold-400',
                      bg: 'bg-gold-500/10',
                    },
                  ].map((contact) => {
                    const Icon = contact.icon;
                    return (
                      <a
                        key={contact.label}
                        href={contact.href}
                        target={contact.icon === MapPin ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="flex items-start gap-4 glass-card rounded-2xl p-5 hover:bg-white/5 transition-all duration-200 group"
                      >
                        <div className={`w-10 h-10 rounded-xl ${contact.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                          <Icon className={`w-5 h-5 ${contact.color}`} />
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs uppercase tracking-wider font-medium mb-1">{contact.label}</p>
                          <p className="text-white text-sm group-hover:text-sapphire-300 transition-colors">{contact.value}</p>
                        </div>
                      </a>
                    );
                  })}
                </div>

                {/* Deadline notice */}
                <div className="mt-8 bg-red-500/10 border border-red-500/20 rounded-2xl p-4 flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-400 flex-shrink-0 mt-1.5 animate-pulse" />
                  <div>
                    <p className="text-red-400 font-semibold text-sm">Limited Seats Available</p>
                    <p className="text-gray-500 text-xs mt-0.5">Admission to select programmes is on a first-come, first-served basis. Apply early to secure your seat.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
