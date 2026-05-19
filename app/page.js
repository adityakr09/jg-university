import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Programs from '@/components/Programs';
import Strengths from '@/components/Strengths';
import Leaders from '@/components/Leaders';
import Campus from '@/components/Campus';
import Testimonials from '@/components/Testimonials';
import Partners from '@/components/Partners';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Programs />
      <Strengths />
      <Leaders />
      <Campus />
      <Testimonials />
      <Partners />
      <CTA />
      <Footer />
    </main>
  );
}
