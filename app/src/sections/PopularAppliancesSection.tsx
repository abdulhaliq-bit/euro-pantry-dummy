import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '@/components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const appliances = [
  {
    title: 'Hobs',
    subtitle: 'Gas & induction cooktops',
    image: 'https://www.smeg.com/binaries/content/gallery/smeg/products/1024_c92gpx2_6.jpg/1024_c92gpx2_6.jpg/brx:squareMobile',
  },
  {
    title: 'Refrigerators',
    subtitle: 'Iconic retro & built-in',
    image: 'https://smegstore.us/cdn/shop/files/FAB32URPB3.jpg?v=1760031573',
  },
  {
    title: 'Microwave Ovens',
    subtitle: 'Built-in & countertop',
    image: 'https://www.smeg.com/binaries/content/gallery/smeg/products/1024_c92gpx2_6.jpg/1024_c92gpx2_6.jpg/brx:squareMobile',
  },
  {
    title: 'Dishwashers',
    subtitle: 'Integrated solutions',
    image: 'https://www.smeg.com/binaries/content/gallery/smeg-unitedstates/main_stu2fabcr2.jpg/main_stu2fabcr2.jpg/brx:squareMobile',
  },
  {
    title: 'Freezers',
    subtitle: 'Freestanding & built-in',
    image: 'https://smegstore.us/cdn/shop/files/FAB32ULPG3.jpg?v=1760031562',
  },
  {
    title: 'Range Hoods',
    subtitle: 'Chimney & island styles',
    image: 'https://smegshop.ca/cdn/shop/collections/SMEG__0000s_0020_Hoods.png?v=1774666495&width=1200',
  },
  {
    title: 'Coffee Machines',
    subtitle: 'Barista-quality at home',
    image: 'https://www.thespruceeats.com/thmb/0s_VEQB6JZtlqB4MBokyhbMf1ws=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Smeg-Espresso-Machine_HeroSquare-b1c681e9e0a6451e8fbd5229793bd930.jpg',
  },
  {
    title: 'Ovens',
    subtitle: 'Electric & steam ovens',
    image: 'https://www.smeg.com/binaries/content/gallery/smeg-southafrica/lifestyle-image-bank/gas-appliances_top.jpg/gas-appliances_top.jpg/brx:postcardDeskLarge',
  },
];

export default function PopularAppliancesSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.appliance-card', {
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
    },
    { scope: gridRef }
  );

  return (
    <section className="section-padding bg-euro-dark-alt">
      <div className="content-max-width">
        <SectionHeader
          label="Our Collection"
          headline="Popular Appliances"
        />

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
        >
          {appliances.map((item, index) => (
            <div
              key={index}
              className="appliance-card group bg-euro-surface rounded-lg overflow-hidden hover:bg-[#222226] transition-colors duration-400"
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
  );
}
