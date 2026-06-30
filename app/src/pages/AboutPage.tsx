import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import SectionHeader from '@/components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    year: '1995',
    title: 'FOUNDED',
    description:
      'Euro Pantry Systems founded in 1995 by Mr. Butus Balasooriya',
    side: 'left' as const,
  },
  {
    year: '2005',
    title: 'FACTORY',
    description: 'Partnership with SMEG',
    side: 'right' as const,
  },
  {
    year: '2013',
    title: 'SHOWROOM',
    description: 'Opening of luxurious showroom in Colombo',
    side: 'left' as const,
  },
];

const collaborators = [
  { name: 'Nela De Zoysa', title: 'Charted Architect' },
  { name: 'Philip Weeraratne (PWA)', title: 'Charted Architect' },
  { name: 'Murad Ismail', title: 'Charted Architect' },
  { name: 'Channa Daswatte', title: 'Charted Architect' },
  { name: 'Mr. Cyrille Fernando', title: 'Charted Architect' },
  { name: 'Mr. Pradeep Kodikara', title: 'Charted Architect' },
  { name: 'Mr. Chandana Edirisuriya', title: 'Charted Architect' },
  { name: 'Ravi Karunanayake', title: 'Charted Architect' },
];

export default function AboutPage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const collaboratorsRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.story-content > *', {
        x: -30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: storyRef.current,
          start: 'top 80%',
        },
      });

      gsap.from('.story-image', {
        x: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: storyRef.current,
          start: 'top 80%',
        },
      });

      gsap.from('.milestone-card', {
        x: (i) => (milestones[i].side === 'left' ? -40 : 40),
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 80%',
        },
      });

      gsap.from('.collaborator-card', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: collaboratorsRef.current,
          start: 'top 85%',
        },
      });
      void collaborators;
    },
    { scope: timelineRef }
  );

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-euro-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="/images/hero-bg.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <span className="label-text">About Us</span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-euro-cream mt-4">
            Euro Pantry Systems (Pvt) Ltd.
          </h1>
          <p className="text-euro-gray mt-4 text-lg">
            Redefining lifestyle through exceptional kitchen design
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section ref={storyRef} className="section-padding bg-euro-dark">
        <div className="content-max-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="story-content">
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-euro-cream leading-tight">
                Our Story
              </h2>
              <p className="text-euro-gray mt-6 leading-relaxed">
                Euro Pantry System is a worldwide purveyor of bespoke fitted
                cabinetry from the wealthy setting of internationally recognized
                designs. In 1995 Euro Pantry System was established in Sri Lanka,
                by an Italian qualified Interior Designer Mr. Butus Balasooriya.
                For over a decade its experts have advanced a profoundly diverse
                portfolio of perfectly executed custom-made Kitchen Pantry Designs
                & Furniture.
              </p>
              <p className="text-euro-gray mt-4 leading-relaxed">
                At EPS we have built up an extraordinary reputation, where
                consideration to detail and wonderful craftsmanship is second to
                none. EPS is an expert on a long time of involvement in Cabinetry
                and Furniture to form concepts with unique highlights custom-made
                to suit the individual needs and desires of each client.
              </p>
            </div>
            <div className="story-image">
              <div className="overflow-hidden rounded-lg aspect-[3/4]">
                <img
                  src="/images/project3.jpg"
                  alt="Kitchen craftsmanship"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-padding bg-euro-dark-alt">
        <div className="content-max-width max-w-3xl text-center">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-euro-cream">
            Our Philosophy
          </h2>
          <p className="text-euro-gray mt-6 text-lg leading-relaxed">
            Every EPS component of our kitchens & furniture gets the same level
            of consideration to detail and individual care that creates the
            special finish. Modern technique kitchen designs offers everything
            from modern chic with the clean cuts, ground-breaking plan that
            permits for expanded storing and sleek finishes, to classic kitchens.
          </p>
          <Link to="/projects" className="btn-primary mt-10 inline-block">
            View Our Projects
          </Link>
        </div>
      </section>

      {/* History Timeline */}
      <section className="section-padding bg-euro-dark">
        <div className="content-max-width">
          <SectionHeader
            label="Our Journey"
            headline="Our History"
            subheadline="Here's our little story"
          />

          <div
            ref={timelineRef}
            className="relative max-w-3xl mx-auto mt-16"
          >
            {/* Vertical Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-euro-border-dark -translate-x-1/2 hidden md:block" />

            <div className="space-y-12 md:space-y-16">
              {milestones.map((milestone) => (
                <div
                  key={milestone.year}
                  className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-0 ${
                    milestone.side === 'right'
                      ? 'md:flex-row-reverse'
                      : ''
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-euro-gold rounded-full hidden md:block z-10" />

                  {/* Card */}
                  <div
                    className={`milestone-card w-full md:w-5/12 ${
                      milestone.side === 'right'
                        ? 'md:text-left'
                        : 'md:text-right md:pr-12'
                    } ${
                      milestone.side === 'right' ? 'md:pl-12' : ''
                    }`}
                  >
                    <div className="bg-euro-surface p-6 md:p-8 rounded-lg">
                      <span className="font-display text-3xl md:text-4xl text-euro-gold">
                        {milestone.year}
                      </span>
                      <h3 className="text-sm font-body font-medium uppercase tracking-[0.1em] text-euro-cream mt-2">
                        {milestone.title}
                      </h3>
                      <p className="text-euro-gray mt-2">
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Spacer for other side */}
                  <div className="hidden md:block md:w-5/12" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Collaborators */}
      <section ref={collaboratorsRef} className="section-padding bg-euro-dark-alt">
        <div className="content-max-width">
          <SectionHeader
            label="Our Network"
            headline="Our Constant Collaborators"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 max-w-5xl mx-auto">
            {collaborators.map((person, index) => (
              <div
                key={index}
                className="collaborator-card bg-euro-surface p-8 rounded-lg text-center"
              >
                <h3 className="font-body text-lg font-medium text-euro-cream">
                  {person.name}
                </h3>
                <p className="text-sm text-euro-gray mt-2">{person.title}</p>
                <div className="w-10 h-0.5 bg-euro-gold mx-auto mt-4" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
