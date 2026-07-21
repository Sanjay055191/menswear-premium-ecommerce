import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ProductWithCategory } from '../lib/supabase';
import ProductCard from './ProductCard';

type Props = {
  products: ProductWithCategory[];
};

export default function FeaturedProducts({ products }: Props) {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-accent-600 dark:text-accent-400 text-sm tracking-widest uppercase font-medium mb-3">
              The Edit
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-light text-ink-900 dark:text-ink-50 text-balance">
              Featured pieces
            </h2>
          </div>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink-700 dark:text-ink-200 hover:text-accent-500 transition-colors"
          >
            View all
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 sm:gap-x-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
