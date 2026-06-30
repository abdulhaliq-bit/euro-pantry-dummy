import { Link } from 'react-router-dom';

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Appliances', path: '/appliances' },
  { label: 'Contact', path: '/contact' },
];

const italianPartners = [
  'FBS', 'Vicostone', 'SIGE', 'Aluminia', 'TOP STAR', 'FGV', 'Makepanels',
];

export default function Footer() {
  return (
    <footer className="bg-euro-dark border-t border-euro-border-dark">
      <div className="content-max-width pt-16 md:pt-20 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1 - Logo & About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <div className="absolute inset-0 bg-red-600 rounded-sm rotate-45 scale-75" />
                <div className="absolute inset-1 bg-red-500 rounded-sm" />
              </div>
              <div>
                <span className="font-display text-base text-euro-cream block leading-tight">
                  Euro Pantry Systems
                </span>
                <span className="font-display italic text-[10px] text-euro-gold block leading-tight">
                  Redefined Lifestyle
                </span>
              </div>
            </div>
            <p className="text-sm text-euro-gray leading-relaxed">
              Bespoke kitchen pantry systems & SMEG appliances in Sri Lanka since 1995.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="font-body text-xs font-medium uppercase tracking-[0.1em] text-euro-cream mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-euro-gray hover:text-euro-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Contact */}
          <div>
            <h4 className="font-body text-xs font-medium uppercase tracking-[0.1em] text-euro-cream mb-5">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-euro-gray">
              <li>83/1 Ward Place, Colombo 07</li>
              <li>
                <a
                  href="mailto:info@europantry.lk"
                  className="hover:text-euro-gold transition-colors duration-300"
                >
                  info@europantry.lk
                </a>
              </li>
              <li>
                <a
                  href="tel:+94112683632"
                  className="hover:text-euro-gold transition-colors duration-300"
                >
                  (+94) 11 268 3632
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Italian Partners */}
          <div>
            <h4 className="font-body text-xs font-medium uppercase tracking-[0.1em] text-euro-cream mb-5">
              Italian Partners
            </h4>
            <ul className="space-y-2 text-sm text-euro-gray">
              {italianPartners.map((partner) => (
                <li key={partner}>{partner}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-euro-border-dark text-center">
          <p className="text-xs text-euro-gray">
            &copy; {new Date().getFullYear()} Euro Pantry Systems (Pvt) Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
