import { useState, useEffect, useRef, useCallback } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '@/components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      'It is with sincere appreciation of work rendered to the PWA team that I recommend Euro Pantry Systems (Pvt) Ltd. as one of the leading suppliers of Kitchen & Pantry systems in Sri Lanka. We have utilized their services for a number of years with great satisfaction with the quality of their products & excellent service.',
    author: 'Philip Weeraratne',
    title: 'Principal / Chartered Architect',
  },
  {
    quote:
      'Euro Pantry Systems Pvt Ltd was associated with our Company for more than 7 years now. The hall mark of the company was that they were always coming up with new ideas in terms of modern Pantry and Furniture designs.',
    author: 'Mr. Chandana Edirisuriya',
    title: 'Chartered Architect',
  },
  {
    quote:
      'I have had the opportunity of working with Euro Pantry Systems (Pvt.) Ltd. and have no hesitation in recommending their Company as a leading supplier for Kitchen and pantry systems.',
    author: 'Ravi Karunanayake',
    title: 'Chartered Architect, PWA Architects',
  },
  {
    quote:
      'Wanted to share with you a quick note to let you know that you did a great job in installing all the bedroom furniture in our apartment. We personally like it very much.',
    author: 'Mr. Ruan Samarasinghe',
    title: 'Managing Director, Jetwing Hotels',
  },
  {
    quote:
      "It's with great pleasure that I recommend you highly on the professional way you handle your business. And I wish you all the best in your future endeavors.",
    author: 'Mr. Cyrille Fernando',
    title: 'Chartered Architect',
  },
  {
    quote:
      'I have known Butus from his simple beginning in his workshop in Kaduwela many years ago. In Butus I found a wealth of knowledge and an eye for design and detail that is of immense value for us designers.',
    author: 'Mr. Pradeep Kodikara',
    title: 'Chartered Architect',
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating || index === activeIndex) return;
      setIsAnimating(true);

      gsap.to(quoteRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 0.3,
        onComplete: () => {
          setActiveIndex(index);
          gsap.to(quoteRef.current, {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            onComplete: () => setIsAnimating(false),
          });
        },
      });
    },
    [activeIndex, isAnimating]
  );

  // Auto-play
  useEffect(() => {
    const timer = setInterval(() => {
      goTo((activeIndex + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex, goTo]);

  useGSAP(
    () => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        },
      });
    },
    { scope: sectionRef }
  );

  const current = testimonials[activeIndex];

  return (
    <section ref={sectionRef} className="section-padding bg-euro-dark-alt">
      <div className="content-max-width">
        <SectionHeader
          label="Testimonials"
          headline="What Our Clients Say"
        />

        <div className="max-w-3xl mx-auto mt-16 text-center">
          {/* Quote Mark */}
          <span
            className="font-display text-[120px] text-euro-gold leading-none opacity-30 select-none"
            aria-hidden="true"
          >
            &ldquo;
          </span>

          {/* Quote Content */}
          <div ref={quoteRef} className="-mt-12">
            <p className="font-display italic text-xl md:text-2xl text-euro-cream leading-relaxed">
              {current.quote}
            </p>
            <div className="mt-8">
              <p className="text-base font-medium text-euro-cream">
                {current.author}
              </p>
              <p className="text-sm text-euro-gray mt-1">{current.title}</p>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? 'bg-euro-gold w-8'
                    : 'bg-euro-border-dark hover:bg-euro-gray'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
