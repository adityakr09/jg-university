'use client';
import { useScrollReveal } from '@/hooks/useScrollAnimation';
import { Wifi, Library, FlaskConical, Cpu, Building2, Coffee } from 'lucide-react';

const FACILITIES = [
  { icon: Cpu, title: 'IIoT Laboratory', description: 'State-of-the-art Industrial IoT lab for hands-on experimentation and innovation.', color: 'from-sapphire-500/20 to-blue-600/20', iconColor: 'text-sapphire-400' },
  { icon: FlaskConical, title: 'R&D + Incubation Centre', description: 'Dedicated research & development space with incubation support for student startups.', color: 'from-purple-500/20 to-pink-500/20', iconColor: 'text-purple-400' },
  { icon: Library, title: 'Tech-Enabled Library', description: 'Modern digital library with thousands of resources, e-journals, and research databases.', color: 'from-gold-500/20 to-orange-500/20', iconColor: 'text-gold-400' },
  { icon: Wifi, title: 'Wi-Fi Enabled Campus', description: 'High-speed internet connectivity across the entire campus — always connected, always learning.', color: 'from-green-500/20 to-teal-500/20', iconColor: 'text-green-400' },
  { icon: Building2, title: 'Modern Classrooms', description: '24×7 access to smart classrooms equipped with the latest AV and collaboration tools.', color: 'from-orange-500/20 to-red-500/20', iconColor: 'text-orange-400' },
  { icon: Coffee, title: 'Student Activity Zones', description: 'Dedicated zones for co-curricular activities, clubs, sports, and student wellbeing.', color: 'from-cyan-500/20 to-blue-500/20', iconColor: 'text-cyan-400' },
];

// Placeholder campus visual blocks (in real project, use next/image with actual campus photos)
const CAMPUS_BLOCKS = [
  { label: 'Main Building', span: 'col-span-2 row-span-2', color: 'from-navy-800 to-navy-700', height: 'h-64' },
  { label: 'Innovation Hub', span: 'col-span-1 row-span-1', color: 'from-sapphire-900 to-navy-800', height: 'h-32' },
  { label: 'Library', span: 'col-span-1 row-span-1', color: 'from-navy-700 to-navy-800', height: 'h-32' },
  { label: 'Auditorium', span: 'col-span-1 row-span-1', color: 'from-navy-800 to-navy-900', height: 'h-32' },
  { label: 'Sports Complex', span: 'col-span-2 row-span-1', color: 'from-navy-700 to-sapphire-900', height: 'h-32' },
];

export default function Campus() {
  useScrollReveal();

  return (
    <section id="campus" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950" />
      <div className="orb w-[500px] h-[500px] bg-sapphire-500/8 -right-48 top-1/2 -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="section-label mb-5">Campus Life</div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-5">
            A Campus Built for{' '}
            <span className="gradient-text-blue">Future Leaders</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            World-class infrastructure meets a vibrant student community. Every corner of our campus is designed to inspire, collaborate, and innovate.
          </p>
        </div>

        {/* Campus Visual Grid */}
        <div className="grid grid-cols-3 gap-4 mb-16 reveal">
          {/* Large featured block */}
          <div className="col-span-3 sm:col-span-2 row-span-2 relative rounded-3xl overflow-hidden h-72 sm:h-80 glass-card border border-white/10 flex items-end p-6"
               style={{ background: 'linear-gradient(135deg, #0D1F3C, #152B50)' }}>
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Building2 className="w-16 h-16 text-sapphire-400/30 mx-auto mb-3" />
                <p className="text-gray-600 text-sm">Campus Photo</p>
              </div>
            </div>
            <div className="relative z-10 bg-black/40 backdrop-blur-sm rounded-2xl px-4 py-3">
              <p className="text-white font-display font-bold text-lg">JG University Main Campus</p>
              <p className="text-gray-400 text-xs">Ahmedabad, Gujarat, India</p>
            </div>
          </div>

          {/* Smaller blocks */}
          {[
            { label: 'IIoT Lab', icon: Cpu },
            { label: 'Digital Library', icon: Library },
            { label: 'Innovation Hub', icon: FlaskConical },
          ].map((block) => {
            const Icon = block.icon;
            return (
              <div
                key={block.label}
                className="col-span-1 relative rounded-2xl overflow-hidden glass-card border border-white/10 h-36 sm:h-auto flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #071428, #0D1F3C)' }}
              >
                <div className="text-center p-4">
                  <Icon className="w-8 h-8 text-sapphire-400/50 mx-auto mb-2" />
                  <p className="text-gray-500 text-xs">{block.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Facilities Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FACILITIES.map((fac, i) => {
            const Icon = fac.icon;
            return (
              <div
                key={fac.title}
                className="reveal glass-card glass-card-hover rounded-2xl p-6 flex gap-4"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${fac.color} flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-6 h-6 ${fac.iconColor}`} />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{fac.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{fac.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
