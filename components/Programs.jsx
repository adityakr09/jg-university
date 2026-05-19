'use client';
import { useState, useEffect } from 'react';
import { useScrollReveal } from '@/hooks/useScrollAnimation';
import { GraduationCap, BookOpen, FlaskConical, Award, ArrowRight, Clock } from 'lucide-react';

const PROGRAM_DATA = {
  ug: {
    label: 'Undergraduate',
    icon: GraduationCap,
    color: 'sapphire',
    programs: [
      { name: 'BBA', duration: '3 Yrs', tag: 'business', href: 'https://jguni.in/bba.html' },
      { name: 'BBA (Hons)', duration: '4 Yrs', tag: 'business', href: 'https://jguni.in/bba.html' },
      { name: 'BBA (Hons) — Intl Trade & Finance', duration: '4 Yrs', tag: 'business', href: 'https://jguni.in/bba-hons-itrade&finance.html' },
      { name: 'iMBA', duration: '5 Yrs', tag: 'business', href: 'https://jguni.in/imba.html' },
      { name: 'iMBA — Aviation, Hospitality & Travel', duration: '5 Yrs', tag: 'business', href: 'https://jguni.in/ibbambaaht.html' },
      { name: 'B.Com', duration: '3 Yrs', tag: 'commerce', href: 'https://jguni.in/bcom.html' },
      { name: 'B.Com (Hons)', duration: '4 Yrs', tag: 'commerce', href: 'https://jguni.in/bcom.html' },
      { name: 'B.Com (Hons) with ACCA', duration: '4 Yrs', tag: 'commerce', href: 'https://jguni.in/bcom-hons-acca.html' },
      { name: 'BCA', duration: '3 Yrs', tag: 'computing', href: 'https://jguni.in/bca.html' },
      { name: 'BCA (Hons)', duration: '4 Yrs', tag: 'computing', href: 'https://jguni.in/bca.html' },
      { name: 'iMCA', duration: '5 Yrs', tag: 'computing', href: 'https://jguni.in/imca.html' },
      { name: 'iMSc (IT)', duration: '5 Yrs', tag: 'computing', href: 'https://jguni.in/imsc-it.html' },
      { name: 'B.Tech — Computer Science & Engg.', duration: '4 Yrs', tag: 'engineering', href: 'https://jguni.in/b-tech.html' },
      { name: 'B.Tech — Information Technology', duration: '4 Yrs', tag: 'engineering', href: 'https://jguni.in/b-tech-it.html' },
      { name: 'B.Tech — AI & Data Science', duration: '4 Yrs', tag: 'engineering', href: 'https://jguni.in/btech-data-science.html' },
      { name: 'B.Tech — AI & Machine Learning', duration: '4 Yrs', tag: 'engineering', href: 'https://jguni.in/btech-artificial-Intelligence.html' },
      { name: 'B.Tech — CSE (AI)', duration: '4 Yrs', tag: 'engineering', href: 'https://jguni.in/b-tech.html' },
      { name: 'B.Tech — CSE (Big Data Analytics)', duration: '4 Yrs', tag: 'engineering', href: 'https://jguni.in/b-tech.html' },
      { name: 'B.Sc. — Quantum Computing', duration: '3–5 Yrs', tag: 'science', href: 'https://jguni.in/bsc-hons-imsc-quantum-computing.html' },
      { name: 'B.Sc. — Cyber & Digital Forensic', duration: '3–5 Yrs', tag: 'science', href: 'https://jguni.in/bsc-hons-imsc-cyber-digital-forensic.html' },
      { name: 'B.Sc. — Forensic Science & Technology', duration: '3–5 Yrs', tag: 'science', href: 'https://jguni.in/bsc-hons-imsc-forensic-science.html' },
      { name: 'B.Sc. — Mathematics & Computing', duration: '3–5 Yrs', tag: 'science', href: 'https://jguni.in/bsc-hons-imsc-mathematics-computing.html' },
      { name: 'B.Sc. — Clinical Embryology & Biology', duration: '3–5 Yrs', tag: 'science', href: 'https://jguni.in/bsc-hons-imsc-clinical-embryology.html' },
      { name: 'B.Sc. — Food, Nutrition & Lifestyle', duration: '3–5 Yrs', tag: 'science', href: 'https://jguni.in/bsc-hons-imsc-food-nutrition-lifestyle.html' },
      { name: 'LL.B.', duration: '3 Yrs', tag: 'law', href: 'https://jguni.in/llb.html' },
    ],
  },
  pg: {
    label: 'Postgraduate',
    icon: BookOpen,
    color: 'gold',
    programs: [
      { name: 'MBA', duration: '2 Yrs', tag: 'business', href: 'https://jguni.in/mba.html' },
      { name: 'Masters — Intl Trade & Finance', duration: '2 Yrs', tag: 'business', href: 'https://jguni.in/MBA-Internation-Trade &-Finance.html' },
      { name: 'Masters — Aviation, Hospitality & Travel', duration: '2 Yrs', tag: 'business', href: 'https://jguni.in/MAHTM-Aviation-Hospitality-&-Travel-Management.html' },
      { name: 'M.Com (Hons)', duration: '2 Yrs', tag: 'commerce', href: 'https://jguni.in/mcom.html' },
      { name: 'MCA', duration: '2 Yrs', tag: 'computing', href: 'https://jguni.in/mca.html' },
      { name: 'MCA - AI & Full Stack Development', duration: '2 Yrs', tag: 'computing', href: 'https://jguni.in/mca.html' },
      { name: 'M.Sc. — Cyber Security & Digital Forensics', duration: '2 Yrs', tag: 'science', href: 'https://jguni.in/msc-cyber.html' },
      { name: 'M.Sc. — Forensic Science & Technology', duration: '2 Yrs', tag: 'science', href: 'https://jguni.in/msc-forensic.html' },
      { name: 'M.Sc. — Clinical Embryology & ART', duration: '2 Yrs', tag: 'science', href: 'https://jguni.in/msc-clinic.html' },
      { name: 'LL.M.', duration: '2 Yrs', tag: 'law', href: '#' },
    ],
  },
  doctoral: {
    label: 'Doctoral (Ph.D)',
    icon: FlaskConical,
    color: 'purple',
    programs: [
      { name: 'Ph.D. — Commerce', duration: 'Research', tag: 'research', href: 'https://jguni.in/doctoral-programmes.html' },
      { name: 'Ph.D. — Management', duration: 'Research', tag: 'research', href: 'https://jguni.in/doctoral-programmes.html' },
      { name: 'Ph.D. — Computing', duration: 'Research', tag: 'research', href: 'https://jguni.in/doctoral-programmes.html' },
      { name: 'Ph.D. — Interdisciplinary Studies', duration: 'Research', tag: 'research', href: 'https://jguni.in/doctoral-programmes.html' },
      { name: 'Ph.D. — Law', duration: 'Research', tag: 'research', href: 'https://jguni.in/doctoral-programmes.html' },
    ],
  },
  certificate: {
    label: 'Certificate',
    icon: Award,
    color: 'green',
    programs: [
      { name: 'Data Science, AI & Machine Learning', duration: '6 Mo', tag: 'tech', href: 'https://jguni.in/data-science-ai-ml-&-deep-learning.html' },
      { name: 'Cyber Security', duration: '6 Mo', tag: 'tech', href: 'https://jguni.in/cyber-security.html' },
      { name: 'Blockchain', duration: '6 Mo', tag: 'tech', href: 'https://jguni.in/blockchain.html' },
      { name: 'Digital Marketing', duration: '6 Mo', tag: 'business', href: 'https://jguni.in/digital-marketing.html' },
      { name: 'Metaverse', duration: '6 Mo', tag: 'tech', href: 'https://jguni.in/metaverse.html' },
      { name: 'Mobile Applications Development', duration: '6 Mo', tag: 'tech', href: 'https://jguni.in/mobile-applications.html' },
      { name: 'Full Stack Architect', duration: '6 Mo', tag: 'tech', href: 'https://jguni.in/full-stack-architect.html' },
      { name: 'Industrial IoT', duration: '6 Mo', tag: 'tech', href: 'https://jguni.in/industrial-internet-of-things.html' },
      { name: 'Robotic Process Automation', duration: '6 Mo', tag: 'tech', href: 'https://jguni.in/robotic-process-automation.html' },
      { name: 'Azure DevOps', duration: '6 Mo', tag: 'tech', href: 'https://jguni.in/azure-devops.html' },
    ],
  },
};

const TAG_COLORS = {
  business: 'tag-business',
  computing: 'tag-computing',
  commerce: 'tag-commerce',
  engineering: 'tag-engineering',
  law: 'tag-law',
  science: 'tag-science',
  tech: 'tag-tech',
  research: 'tag-research',
};

export default function Programs() {
  const [activeTab, setActiveTab] = useState('ug');
  useScrollReveal();

  const current = PROGRAM_DATA[activeTab];

  return (
    <section id="programs" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-navy-950" />
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="orb w-96 h-96 bg-gold-500/8 top-0 left-0" />
      <div className="orb w-96 h-96 bg-sapphire-500/8 bottom-0 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <div className="section-label mb-5">Academic Programmes</div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-5">
            Find Your{' '}
            <span className="gradient-text-gold">Perfect Program</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From undergraduate to doctoral — industry-aligned, future-proof, and globally recognised programs across disciplines.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 reveal">
          {Object.entries(PROGRAM_DATA).map(([key, data]) => {
            const Icon = data.icon;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold text-sm transition-all duration-300 ${
                  activeTab === key ? 'tab-active' : 'tab-inactive'
                }`}
              >
                <Icon className="w-4 h-4" />
                {data.label}
                <span
                  className={`ml-1 text-xs px-2 py-0.5 rounded-full font-bold ${
                    activeTab === key ? 'bg-white/20' : 'bg-white/5'
                  }`}
                >
                  {data.programs.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Programs Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {current.programs.map((prog, i) => (
            <a
              key={prog.name}
              href={prog.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col gap-3 group reveal"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {/* Tag */}
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${TAG_COLORS[prog.tag]}`}>
                  {prog.tag}
                </span>
                <div className="flex items-center gap-1 text-gray-500 text-xs">
                  <Clock className="w-3 h-3" />
                  {prog.duration}
                </div>
              </div>

              {/* Name */}
              <p className="text-white font-semibold text-sm leading-snug group-hover:text-sapphire-300 transition-colors duration-200 flex-1">
                {prog.name}
              </p>

              {/* Arrow */}
              <div className="flex items-center gap-1 text-gray-600 text-xs group-hover:text-sapphire-400 transition-all duration-200">
                <span>Learn more</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 reveal">
          <a
            href="https://jguni.in"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex"
          >
            <span>View All Programs on jguni.in</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
