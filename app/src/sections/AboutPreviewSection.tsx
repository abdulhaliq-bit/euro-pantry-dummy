import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AboutPreviewSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.about-image', {
        x: -40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      gsap.from('.about-content > *', {
        x: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="section-padding bg-euro-dark">
      <div className="content-max-width">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Image */}
          <div className="lg:col-span-6 about-image">
            <div className="relative overflow-hidden rounded-lg aspect-[4/3]">
              <img
                src="/images/project7.jpg"
                alt="Euro Pantry kitchen design"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-6 about-content">
            <span className="label-text">About Us</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-euro-cream mt-4 leading-tight">
              Crafting Exceptional Kitchens Since 1995
            </h2>
            <p className="text-euro-gray mt-6 leading-relaxed">
              Euro Pantry System is a worldwide purveyor of bespoke fitted cabinetry
              from the wealthy setting of internationally recognized designs. In 1995,
              Euro Pantry System was established in Sri Lanka by an Italian qualified
              Interior Designer, Mr. Butus Balasooriya. For over two decades, our
              experts have advanced a profoundly diverse portfolio of perfectly
              executed custom-made Kitchen Pantry Designs & Furniture.
            </p>
            <p className="text-euro-gray mt-4 leading-relaxed">
              We partner with world-class brands including TOP STAR post forming
              laminates, FGV Dolce Vita kitchen accessories, Aluminia Italia aluminum
              profiles, Vicostone quartz countertops, SIGE Italy wire basket inner
              wear, and FBS Italy aluminum roller shutters.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-euro-gold mt-8 text-sm font-medium uppercase tracking-wider hover:gap-4 transition-all duration-300"
            >
              Learn More About Us
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
