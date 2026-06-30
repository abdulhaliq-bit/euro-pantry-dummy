import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const brands = [
  { name: 'FBS', logo: 'https://www.fbsprofilati.it/wp-content/uploads/2020/09/FBS_logotype_black_300x300.png' },
  { name: 'Vicostone', logo: 'https://vicostone.com/-/media/new-logo/logo_en.png' },
  { name: 'SIGE', logo: 'https://europlusasia.com/cdn/shop/products/SIGELogo_5be45230-259c-4ba3-b96a-a7baeefcb6ce.webp?v=1646242331&width=1445' },
  { name: 'Aluminia', logo: 'https://profilealuminum.com/wp-content/uploads/AI_LOGO_CMYK.png' },
  { name: 'TOP STAR', logo: 'https://romania.sarantisgroup.com/media/vkonsgxk/rsz_top_star_logo__white_bg_-removebg-preview.png' },
  { name: 'FGV', logo: 'https://www.zucchettilogistics.com/storage/media/immagini/clienti/441/QhPlT3RIleHegIcgwGi8HTLcabsXhPosysCPZu7j.jpg' },
  { name: 'Makepanels', logo: 'https://i.ytimg.com/vi/qxIyOD7ZP7M/maxresdefault.jpg' },
];

export default function CollaboratingBrandsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.brand-logo', {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-euro-dark">
      <div className="content-max-width text-center">
        <span className="label-text">Partners</span>
        <h2 className="font-display text-2xl md:text-3xl text-euro-cream mt-3">
          Collaborating Italian Brands
        </h2>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 mt-12">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="brand-logo grayscale-hover flex items-center justify-center"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-8 md:h-10 w-auto object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
