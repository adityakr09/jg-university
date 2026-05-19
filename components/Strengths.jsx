'use client';
import { useScrollReveal } from '@/hooks/useScrollAnimation';
import { Network, Lightbulb, Brain, Users, Briefcase, Globe, Rocket, Shield } from 'lucide-react';

const STRENGTHS = [
  {
    icon: Network,
    title: 'Interdisciplinary Approach',
    description:
      'Students from diverse backgrounds connect, ideate, and solve problems using different conceptual frameworks and methods of understanding.',
    gradient: 'from-blue-500/20 to-purple-500/20',
    iconColor: 'text-blue-400',
    borderColor: 'border-blue-500/20',
    hoverBorder: 'hover:border-blue-400/40',
  },
  {
    icon: Lightbulb,
    title: 'Immersive & Experiential Learning',
    description:
      'Real-life industry projects and use-cases to develop hands-on expertise that goes far beyond textbook theory.',
    gradient: 'from-gold-500/20 to-orange-500/20',
    iconColor: 'text-gold-400',
    borderColor: 'border-gold-500/20',
    hoverBorder: 'hover:border-gold-400/40',
  },
  {
    icon: Brain,
    title: 'Whole Brain Learning Pedagogy',
    description:
      'Innovative pedagogy that empowers learners to acquire future-proof technical skills while moulding them into creative, critical thinkers.',
    gradient: 'from-purple-500/20 to-pink-500/20',
    iconColor: 'text-purple-400',
    borderColor: 'border-purple-500/20',
    hoverBorder: 'hover:border-purple-400/40',
  },
  {
    icon: Users,
    title: 'Faculty from Academia & Industry',
    description:
      'Inspired by dynamic scholars with vast academic knowledge and real-world industry experience — bridging classroom and career.',
    gradient: 'from-green-500/20 to-teal-500/20',
    iconColor: 'text-green-400',
    borderColor: 'border-green-500/20',
    hoverBorder: 'hover:border-green-400/40',
  },
  {
    icon: Globe,
    title: 'Global Collaborations',
    description:
      'Partnerships with foreign universities for curriculum design, delivery, and student exchange programmes that offer a truly global perspective.',
    gradient: 'from-sapphire-500/20 to-cyan-500/20',
    iconColor: 'text-sapphire-400',
    borderColor: 'border-sapphire-500/20',
    hoverBorder: 'hover:border-sapphire-400/40',
  },
  {
    icon: Briefcase,
    title: 'Full Pay On-The-Job Training',
    description:
      'Cross-cultural, cross-sectoral internship opportunities with real compensation — building professional confidence before graduation.',
    gradient: 'from-orange-500/20 to-red-500/20',
    iconColor: 'text-orange-400',
    borderColor: 'border-orange-500/20',
    hoverBorder: 'hover:border-orange-400/40',
  },
  {
    icon: Rocket,
    title: 'Course-Embedded Capstone Projects',
    description:
      'Every program includes capstone projects designed to solve real industry challenges, ensuring graduates are job-ready from day one.',
    gradient: 'from-pink-500/20 to-rose-500/20',
    iconColor: 'text-pink-400',
    borderColor: 'border-pink-500/20',
    hoverBorder: 'hover:border-pink-400/40',
  },
  {
    icon: Shield,
    title: 'NEP 2020 & UGC Compliant',
    description:
      'All programmes are fully aligned with the National Education Policy 2020 and approved by the University Grants Commission of India.',
    gradient: 'from-teal-500/20 to-green-500/20',
    iconColor: 'text-teal-400',
    borderColor: 'border-teal-500/20',
    hoverBorder: 'hover:border-teal-400/40',
  },
];

export default function Strengths() {
  useScrollReveal();

  return (
    <section id="strengths" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950" />
      <div className="orb w-[500px] h-[500px] bg-sapphire-500/8 -right-48 top-1/2 -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="section-label mb-5">Why Choose JG University</div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-5">
            Our Core{' '}
            <span className="gradient-text-blue">Strengths</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Eight pillars that make JG University the preferred choice for students seeking excellence, innovation, and real-world readiness.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STRENGTHS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className={`reveal glass-card rounded-3xl p-6 border ${s.borderColor} ${s.hoverBorder} group cursor-default transition-all duration-400`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-7 h-7 ${s.iconColor}`} />
                </div>

                {/* Number */}
                <span className={`font-display font-bold text-5xl ${s.iconColor} opacity-10 absolute top-4 right-4 select-none`}>
                  {String(i + 1).padStart(2, '0')}
                </span>

                <h3 className="font-display font-bold text-xl text-white mb-3 leading-tight group-hover:text-white transition-colors">
                  {s.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors">
                  {s.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
