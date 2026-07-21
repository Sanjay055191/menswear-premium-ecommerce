import { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import FeaturedProducts from '../components/FeaturedProducts';
import Categories from '../components/Categories';
import Newsletter from '../components/Newsletter';
import {
  fetchCategories,
  fetchFeaturedProducts,
} from '../lib/api';
import type { Category, ProductWithCategory } from '../lib/supabase';

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<ProductWithCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [cats, prods] = await Promise.all([
          fetchCategories(),
          fetchFeaturedProducts(),
        ]);
        if (cancelled) return;
        setCategories(cats);
        setProducts(prods);
      } catch {
        if (!cancelled) setError('Unable to load content. Please try again.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <Hero />
      {loading ? (
        <div className="py-32 text-center text-ink-400">Loading the collection…</div>
      ) : error ? (
        <div className="py-32 text-center text-red-500">{error}</div>
      ) : (
        <>
          <FeaturedProducts products={products} />
          {categories.length > 0 && <Categories categories={categories} />}
        </>
      )}
      <Newsletter />
    </>
  );
}
