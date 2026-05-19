'use client';
import { useState, useEffect, useCallback } from 'react';
import { useScrollReveal } from '@/hooks/useScrollAnimation';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Jigardan Gadhvi',
    role: 'Celebrity Singer',
    program: 'JG Alumni',
    initials: 'JG',
    color: 'from-orange-500 to-red-500',
    quote:
      'As a celebrity singer today, I owe a great deal to JG for shaping me into the person I am. The faculty members were more than just teachers — they served as mentors who supported and guided us at every step. At JG, we were given a nurturing environment where we could explore our passions freely.',
  },
  {
    name: 'Yatendra Sinh Joddha',
    role: 'Technical Lead',
    program: 'BCA · Tata Consultancy Services',
    initials: 'YJ',
    color: 'from-sapphire-500 to-blue-600',
    quote:
      'My education at JG has been instrumental in shaping my career at TCS. The BCA program provided a strong foundation in IT and the faculty\'s focus on the best training gave me the opportunity to apply my knowledge in real-world scenarios. I draw upon the skills gained at JG every single day.',
  },
  {
    name: 'Krishna Soni',
    role: 'Assistant Manager',
    program: 'BBA · ICICI Bank',
    initials: 'KS',
    color: 'from-gold-500 to-orange-500',
    quote:
      'The Management programme offers cutting-edge course design, top-notch industry teachers, and hands-on experience projects. I was encouraged to uncover skills I had no idea I possessed. The University places a strong emphasis on personality development in addition to academics.',
  },
  {
    name: 'Aayushi Gor',
    role: 'HR Trainer',
    program: 'BBA · Godrej and Boyce Manufacturing',
    initials: 'AG',
    color: 'from-green-500 to-teal-500',
    quote:
      'My time at JG has enriched my life in many ways. The faculty was supportive and dedicated to helping students achieve their goals. They challenged us to think critically, communicate effectively, and work collaboratively — skills that have been invaluable in my career at Godrej.',
  },
  {
    name: 'Parth Rupareliya',
    role: 'Art Director',
    program: 'JG Alumni',
    initials: 'PR',
    color: 'from-purple-500 to-pink-500',
    quote:
      'JG\'s programme helped me develop a strong foundation in my area of interest and equipped me with the skills and knowledge necessary to succeed professionally. The demanding academic programme and top-notch teachers gave me something invaluable — a solid creative foundation.',
  },
  {
    name: 'Disha Thaker',
    role: 'Project Associate',
    program: 'BCA · Cognizant',
    initials: 'DT',
    color: 'from-cyan-500 to-blue-500',
    quote:
      'I gained a solid foundation in computer science and programming languages from the BCA programme. The emphasis on practical learning through projects and assignments allowed me to truly use my skills in the real world. My work at Cognizant has benefited greatly from my JG education.',
  },
  {
    name: 'Stavan Doshi',
    role: 'Owner',
    program: 'B.Com · The Golden Time',
    initials: 'SD',
    color: 'from-amber-500 to-gold-500',
    quote:
      'I owe my success as a business owner to the education and experiences I gained at JG. The university\'s strong emphasis on entrepreneurship and innovation inspired me to pursue my dream. The mentorship programs and access to opportunities were invaluable in turning my vision into reality.',
  },
  {
    name: 'Shrushti Raval',
    role: 'Recruitment Consultant',
    program: 'BBA · United HR Solutions',
    initials: 'SR',
    color: 'from-rose-500 to-pink-500',
    quote:
      'JG was instrumental in shaping my career and helping me achieve my professional goals. The BBA program provided a strong foundation in business principles, and the focus on experiential learning through internships and real-world projects has been invaluable throughout my career.',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isAuto, setIsAuto] = useState(true);
  useScrollReveal();

  const next = useCallback(() => setCurrent((c) => (c + 1) % TESTIMONIALS.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length), []);

  useEffect(() => {
    if (!isAuto) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isAuto, next]);

  const t = TESTIMONIALS[current];

  return (
    <section id="testimonials" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950" />
      <div className="orb w-[500px] h-[500px] bg-sapphire-500/8 left-1/2 -translate-x-1/2 top-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="section-label mb-5">Alumni Stories</div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-5">
            Words From Our{' '}
            <span className="gradient-text-blue">Alumni</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Thousands of JG graduates are shaping industries — from banking and tech to media, arts, and entrepreneurship.
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto reveal">
          <div className="glass-card rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            {/* BG Accent */}
            <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${t.color} opacity-5 rounded-full -translate-y-1/2 translate-x-1/2`} />

            <div className="relative z-10">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-gold-400 fill-gold-400" />
                ))}
              </div>

              {/* Quote */}
              <Quote className="w-10 h-10 text-sapphire-500/30 mb-4" />
              <p className="text-gray-200 text-lg sm:text-xl leading-relaxed mb-8 font-light italic">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0`}>
                  <span className="font-display font-bold text-white text-lg">{t.initials}</span>
                </div>
                <div>
                  <p className="font-display font-bold text-xl text-white">{t.name}</p>
                  <p className="text-sapphire-400 text-sm font-medium">{t.role}</p>
                  <p className="text-gray-500 text-xs">{t.program}</p>
                </div>

                {/* Navigation */}
                <div className="ml-auto flex gap-2">
                  <button
                    onClick={() => { prev(); setIsAuto(false); }}
                    className="w-10 h-10 rounded-xl glass-card hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => { next(); setIsAuto(false); }}
                    className="w-10 h-10 rounded-xl glass-card hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => { setCurrent(i); setIsAuto(false); }}
                className={`transition-all duration-300 rounded-full ${
                  i === current
                    ? 'w-8 h-2 bg-sapphire-500'
                    : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Testimonial Thumbnail Strip */}
        <div className="mt-10 flex flex-wrap justify-center gap-3 reveal">
          {TESTIMONIALS.map((item, i) => (
            <button
              key={item.name}
              onClick={() => { setCurrent(i); setIsAuto(false); }}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl transition-all duration-300 ${
                i === current
                  ? 'bg-sapphire-500/20 border border-sapphire-500/40 text-white'
                  : 'glass-card text-gray-500 hover:text-gray-300'
              }`}
            >
              <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                <span className="text-white text-xs font-bold">{item.initials}</span>
              </div>
              <span className="text-xs font-medium hidden sm:inline">{item.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
