import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-label', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
      })
        .from(
          '.hero-headline',
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
          },
          '-=0.5'
        )
        .from(
          '.hero-subheadline',
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
          },
          '-=0.5'
        )
        .from(
          '.hero-cta',
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
          },
          '-=0.5'
        );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-end overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Modern kitchen interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-euro-dark/80 via-euro-dark/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 content-max-width pb-24 md:pb-32 pt-32">
        <span className="hero-label label-text block">Since 1995</span>
        <h1 className="hero-headline font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-euro-cream mt-4 leading-[1.1] max-w-3xl">
          Euro Pantry Systems
        </h1>
        <p className="hero-subheadline text-lg md:text-xl text-euro-gray mt-6 max-w-lg font-light leading-relaxed">
          Sri Lanka's premier destination for bespoke kitchen pantry systems and
          world-class SMEG appliances.
        </p>
        <div className="hero-cta mt-10">
          <Link to="/projects" className="btn-primary">
            Explore Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}
