import { Link } from 'react-router-dom';
import type { Category } from '../lib/supabase';

type Props = {
  categories: Category[];
};

export default function Categories({ categories }: Props) {
  return (
    <section id="categories" className="py-20 lg:py-28 bg-ink-50 dark:bg-ink-900/40">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-accent-600 dark:text-accent-400 text-sm tracking-widest uppercase font-medium mb-3">
            Browse by
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-light text-ink-900 dark:text-ink-50 text-balance">
            Curated categories
          </h2>
          <p className="mt-4 text-ink-500 dark:text-ink-300 leading-relaxed">
            Each collection is built around a single idea: that considered design and honest materials never go out of style.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((category, idx) => (
            <Link
              key={category.id}
              to={`/shop/${category.slug}`}
              className={`group relative overflow-hidden bg-ink-100 dark:bg-ink-900 ${
                idx === 0 ? 'md:col-span-2 md:row-span-2 aspect-square md:aspect-auto' : 'aspect-[4/5]'
              }`}
            >
              <img
                src={category.image_url}
                alt={category.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                <h3 className={`font-display font-light text-white ${idx === 0 ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'}`}>
                  {category.name}
                </h3>
                {idx === 0 && category.description && (
                  <p className="mt-2 text-sm text-white/80 max-w-md leading-relaxed">
                    {category.description}
                  </p>
                )}
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs tracking-widest uppercase text-white/90 font-medium">
                  Explore
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
