import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const categories = [
  {
    title: 'Hobs',
    subtitle: 'Gas & Induction Cooktops',
    image: 'https://www.smeg.com/binaries/content/gallery/smeg/products/1024_c92gpx2_6.jpg/1024_c92gpx2_6.jpg/brx:squareMobile',
  },
  {
    title: 'Refrigerators',
    subtitle: 'Iconic Retro & Built-in Fridges',
    image: 'https://smegstore.us/cdn/shop/files/FAB32URPB3.jpg?v=1760031573',
  },
  {
    title: 'Microwave Ovens',
    subtitle: 'Built-in & Countertop',
    image: 'https://www.smeg.com/binaries/content/gallery/smeg/products/1024_c92gpx2_6.jpg/1024_c92gpx2_6.jpg/brx:squareMobile',
  },
  {
    title: 'Dishwashers',
    subtitle: 'Integrated Solutions',
    image: 'https://www.smeg.com/binaries/content/gallery/smeg-unitedstates/main_stu2fabcr2.jpg/main_stu2fabcr2.jpg/brx:squareMobile',
  },
  {
    title: 'Freezers',
    subtitle: 'Freestanding & Built-in',
    image: 'https://smegstore.us/cdn/shop/files/FAB32ULPG3.jpg?v=1760031562',
  },
  {
    title: 'Range Hoods',
    subtitle: 'Chimney & Island Styles',
    image: 'https://smegshop.ca/cdn/shop/collections/SMEG__0000s_0020_Hoods.png?v=1774666495&width=1200',
  },
  {
    title: 'Coffee Machines',
    subtitle: 'Barista-quality at Home',
    image: 'https://www.thespruceeats.com/thmb/0s_VEQB6JZtlqB4MBokyhbMf1ws=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Smeg-Espresso-Machine_HeroSquare-b1c681e9e0a6451e8fbd5229793bd930.jpg',
  },
  {
    title: 'Ovens',
    subtitle: 'Electric & Steam Ovens',
    image: 'https://www.smeg.com/binaries/content/gallery/smeg-southafrica/lifestyle-image-bank/gas-appliances_top.jpg/gas-appliances_top.jpg/brx:postcardDeskLarge',
  },
];

export default function AppliancesPage() {
  const gridRef = useRef<HTMLDivElement>(null);
  const smegRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.category-card', {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%',
        },
      });

      gsap.from(smegRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: smegRef.current,
          start: 'top 85%',
        },
      });
    },
    { scope: gridRef }
  );

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-euro-dark">
        <div className="relative z-10 text-center px-4">
          <span className="label-text">SMEG in Sri Lanka</span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-euro-cream mt-4">
            Appliances
          </h1>
          <p className="text-euro-gray mt-4 text-lg">
            Exclusive distributor of SMEG appliances in Sri Lanka
          </p>
        </div>
      </section>

      {/* Appliance Categories */}
      <section className="section-padding bg-euro-dark-alt">
        <div className="content-max-width">
          <div
            ref={gridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {categories.map((item, index) => (
              <div
                key={index}
                className="category-card group bg-euro-surface rounded-lg overflow-hidden hover:bg-[#222226] transition-colors duration-400"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl md:text-2xl text-euro-cream">
                    {item.title}
                  </h3>
                  <p className="text-sm text-euro-gray mt-2">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SMEG Partnership */}
      <section ref={smegRef} className="section-padding bg-euro-dark">
        <div className="content-max-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-euro-cream leading-tight">
                SMEG in Sri Lanka
              </h2>
              <p className="text-euro-gray mt-6 leading-relaxed">
                Euro Pantry Systems is proud to be the exclusive distributor of
                SMEG appliances in Sri Lanka. SMEG, the prestigious Italian
                brand known worldwide for its iconic 50's Retro Style aesthetic,
                brings technology with style to Sri Lankan homes. From
                refrigerators to coffee machines, every SMEG product combines
                cutting-edge technology with timeless design.
              </p>
              <a
                href="https://www.smeg.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-euro-gold mt-6 text-sm font-medium uppercase tracking-wider hover:gap-4 transition-all duration-300"
              >
                Explore SMEG Products
              </a>
            </div>
            <div className="flex items-center justify-center">
              <img
                src="https://1000logos.net/wp-content/uploads/2020/10/Smeg-Logo.jpg"
                alt="SMEG Logo"
                className="max-w-xs w-full opacity-80"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
