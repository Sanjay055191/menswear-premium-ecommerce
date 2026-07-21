import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1300550/pexels-photo-1300550.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Men's fashion editorial"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/85 via-ink-950/55 to-ink-950/20 dark:from-ink-950/95 dark:via-ink-950/70 dark:to-ink-950/30" />
      </div>

      <div className="container-x relative z-10 pt-24 pb-16">
        <div className="max-w-2xl">
          <p className="text-accent-400 text-sm tracking-widest uppercase font-medium mb-5 animate-fade-up opacity-0" style={{ animationDelay: '0.1s' }}>
            Autumn / Winter 2026
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.05] text-white text-balance animate-fade-up opacity-0" style={{ animationDelay: '0.2s' }}>
            Refined essentials for the modern man
          </h1>
          <p className="mt-7 text-lg text-ink-100/90 max-w-lg leading-relaxed animate-fade-up opacity-0" style={{ animationDelay: '0.35s' }}>
            Thoughtfully designed menswear crafted from natural materials, made to last and built to wear.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-4 animate-fade-up opacity-0" style={{ animationDelay: '0.5s' }}>
            <Link
              to="/shop"
              className="group inline-flex items-center justify-center gap-2 bg-white text-ink-950 px-8 py-4 text-sm font-medium tracking-wide hover:bg-accent-500 hover:text-white transition-colors duration-300"
            >
              Shop the Collection
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/#categories"
              className="inline-flex items-center justify-center border border-white/40 text-white px-8 py-4 text-sm font-medium tracking-wide hover:bg-white/10 transition-colors duration-300"
            >
              Explore Categories
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-white/70">
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-white/40 animate-pulse" />
      </div>
    </section>
  );
}
