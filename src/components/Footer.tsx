import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook } from 'lucide-react';

const footerLinks = {
  Shop: [
    { label: 'New Arrivals', to: '/shop' },
    { label: 'Outerwear', to: '/shop/outerwear' },
    { label: 'Knitwear', to: '/shop/knitwear' },
    { label: 'Footwear', to: '/shop/shoes' },
  ],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Sustainability', to: '/about' },
    { label: 'Careers', to: '/about' },
    { label: 'Press', to: '/about' },
  ],
  Support: [
    { label: 'Shipping', to: '/about' },
    { label: 'Returns', to: '/about' },
    { label: 'Size Guide', to: '/about' },
    { label: 'Contact', to: '/about' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-ink-200">
      <div className="container-x py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-8">
          <div className="col-span-2 md:col-span-2">
            <Link to="/" className="font-display text-2xl font-semibold text-white">
              Trend<span className="text-accent-500">Wear</span>
            </Link>
            <p className="mt-4 text-sm text-ink-400 leading-relaxed max-w-xs">
              Considered menswear in natural materials, designed to be worn well and made to last.
            </p>
            <div className="flex items-center gap-4 mt-6">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-ink-400 hover:text-accent-500 transition-colors"
                  aria-label="Social link"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-xs uppercase tracking-widest text-white font-medium mb-4">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-ink-400 hover:text-accent-500 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-ink-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-500">
            &copy; {new Date().getFullYear()} TrendWear. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-ink-500 hover:text-ink-300 transition-colors">Privacy</a>
            <a href="#" className="text-xs text-ink-500 hover:text-ink-300 transition-colors">Terms</a>
            <a href="#" className="text-xs text-ink-500 hover:text-ink-300 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
