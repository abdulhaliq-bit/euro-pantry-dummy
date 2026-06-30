import { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '@/components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const projects = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  image: `/images/project${i + 1}.jpg`,
  title: `Project ${String(i + 1).padStart(2, '0')}`,
  category: i < 4 ? 'Residential' : i < 8 ? 'Commercial' : 'Apartments',
}));

const filters = ['All', 'Residential', 'Commercial', 'Apartments'];

const clientsLeft = [
  'Ranjith Pandithage (Chairman DIMO)',
  'Dammika Perera (Chairman Vallibel)',
  'Family of Ken Balendran (Former Chairman of John Keels)',
  'Sumal Perera (Chairman of Access group of companies)',
  'Ashrof Omar (CEO of Brandix)',
  'Nissanka Senadipathi (Chairman of Everguard)',
  'Shanel Fernando',
  'Ranil De Silva (Leo Burnet)',
];

const clientsRight = [
  'Ajith Gunawardena (Chairman of John Keels)',
  'Shammi Mutumala (Chairman of Sunil Traders)',
  'Chandana Wickramarathne (MD of David Wickramaratne)',
  'Fausul And Hussain Hameed (MD and DMD of Hameedia)',
  'Sunil Thilakawardeana (Chairman of Thilakawardena Lifestores)',
  'Raquel Yaseen (MD of Break Talk)',
  'Tasneem Moosajee (Director Park Street Mews)',
  'Ruwan Wijewardena MP',
  'Charley Austin (Chairman Austin Management)',
];

const apartments = [
  'Sanken Constructions',
  'On 320',
  'Monarch Apartments',
  'Trillium',
  'Empire',
  'Clearpoint',
  'Fairway',
  'Etc....',
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const galleryRef = useRef<HTMLDivElement>(null);
  const clientsRef = useRef<HTMLDivElement>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  useGSAP(
    () => {
      gsap.from('.project-card', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: galleryRef.current,
          start: 'top 85%',
        },
      });

      gsap.from('.client-item', {
        y: 15,
        opacity: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: clientsRef.current,
          start: 'top 85%',
        },
      });
    },
    { scope: galleryRef }
  );

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-euro-dark">
        <div className="relative z-10 text-center px-4">
          <span className="label-text">Portfolio</span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-euro-cream mt-4">
            Our Project Gallery
          </h1>
          <p className="text-euro-gray mt-4 text-lg">
            Some of our recent projects
          </p>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="py-16 md:py-20 bg-euro-dark">
        <div className="content-max-width">
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-full text-sm font-body transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-euro-gold text-euro-dark font-medium'
                    : 'text-euro-gray hover:bg-euro-surface'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div
            ref={galleryRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12"
          >
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="project-card group relative overflow-hidden rounded-lg aspect-[4/3] cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-euro-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
                  <span className="text-euro-gold text-sm font-medium uppercase tracking-wider">
                    View Project
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Clients */}
      <section ref={clientsRef} className="section-padding bg-euro-dark-alt">
        <div className="content-max-width">
          <SectionHeader
            label="Trusted By"
            headline="Professional Clients"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0 max-w-4xl mx-auto mt-16">
            <div>
              {clientsLeft.map((client, index) => (
                <div
                  key={index}
                  className="client-item py-3 border-b border-euro-border-dark text-euro-gray"
                >
                  {client}
                </div>
              ))}
            </div>
            <div>
              {clientsRight.map((client, index) => (
                <div
                  key={index}
                  className="client-item py-3 border-b border-euro-border-dark text-euro-gray"
                >
                  {client}
                </div>
              ))}
            </div>
          </div>
          <p className="text-center text-sm text-euro-gray mt-6">
            and many more.
          </p>
        </div>
      </section>

      {/* Apartments */}
      <section className="py-16 md:py-20 bg-euro-dark">
        <div className="content-max-width text-center">
          <h2 className="font-display text-3xl md:text-4xl text-euro-cream">
            Apartments
          </h2>
          <div className="max-w-xl mx-auto mt-10 space-y-4">
            {apartments.map((apt, index) => (
              <div key={index} className="py-3 text-euro-gray text-lg">
                {apt}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial Interiors */}
      <section className="py-16 md:py-20 bg-euro-dark-alt">
        <div className="content-max-width text-center">
          <h2 className="font-display text-3xl md:text-4xl text-euro-cream">
            Commercial Interiors
          </h2>
          <p className="text-euro-gray mt-4 max-w-2xl mx-auto leading-relaxed">
            We have successfully completed numerous commercial interior projects
            across Sri Lanka, delivering premium quality pantry systems and
            furniture solutions for offices, hotels, and retail spaces.
          </p>
        </div>
      </section>
    </main>
  );
}
