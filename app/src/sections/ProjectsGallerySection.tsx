import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import SectionHeader from '@/components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const projects = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  image: `/images/project${i + 1}.jpg`,
  title: `Project ${String(i + 1).padStart(2, '0')}`,
}));

export default function ProjectsGallerySection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.project-item', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%',
        },
      });
    },
    { scope: gridRef }
  );

  return (
    <section className="section-padding bg-euro-dark">
      <div className="content-max-width">
        <SectionHeader
          label="Portfolio"
          headline="Our Projects"
          subheadline="Discover our finest kitchen and pantry designs across Sri Lanka"
        />

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-16"
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-item group relative overflow-hidden rounded-lg aspect-[4/3] cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-euro-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
                <span className="font-display text-5xl text-euro-cream">
                  {String(project.id).padStart(2, '0')}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/projects" className="btn-primary">
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
