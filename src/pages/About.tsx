import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck, Truck } from 'lucide-react';

const values = [
  {
    icon: Leaf,
    title: 'Natural Materials',
    text: 'We work with wool, linen, cotton and leather sourced from mills committed to responsible practice.',
  },
  {
    icon: ShieldCheck,
    title: 'Built to Last',
    text: 'Every piece is constructed with intent and reinforced where it matters so it wears in, not out.',
  },
  {
    icon: Truck,
    title: 'Considered Service',
    text: 'Carbon-neutral shipping on every order, and a 30-day return window on all unworn items.',
  },
];

export default function About() {
  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="text-accent-600 dark:text-accent-400 text-sm tracking-widest uppercase font-medium mb-4">
            Our Story
          </p>
          <h1 className="font-display text-4xl lg:text-6xl font-light text-ink-900 dark:text-ink-50 text-balance leading-[1.1]">
            Menswear made with intention
          </h1>
          <p className="mt-6 text-lg text-ink-600 dark:text-ink-300 leading-relaxed">
            TrendWear was founded on a simple belief: that a wardrobe should be composed of a few well-chosen pieces, made to be worn for years rather than seasons.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-2">
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src="https://images.pexels.com/photos/1342609/pexels-photo-1342609.jpeg?auto=compress&cs=tinysrgb&w=1000"
              alt="Atelier"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src="https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=1000"
              alt="Detail"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-10">
          {values.map((v) => (
            <div key={v.title}>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent-500/10 mb-5">
                <v.icon size={20} className="text-accent-500" />
              </div>
              <h3 className="font-display text-xl text-ink-900 dark:text-ink-50 mb-2">
                {v.title}
              </h3>
              <p className="text-sm text-ink-500 dark:text-ink-300 leading-relaxed">
                {v.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center bg-ink-50 dark:bg-ink-900/40 py-20 px-6">
          <h2 className="font-display text-3xl lg:text-4xl font-light text-ink-900 dark:text-ink-50 text-balance">
            Explore the collection
          </h2>
          <Link
            to="/shop"
            className="group mt-8 inline-flex items-center gap-2 bg-ink-900 dark:bg-white text-white dark:text-ink-900 px-8 py-4 text-sm font-medium tracking-wide hover:bg-accent-500 hover:text-white transition-colors"
          >
            Shop Now
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
