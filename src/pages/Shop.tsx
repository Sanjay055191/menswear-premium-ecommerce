import { useEffect, useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import ProductFilters, { type SortOption } from '../components/ProductFilters';
import { fetchCategories, fetchProducts, filterProductsByQuery, formatPrice } from '../lib/api';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import type { Category, ProductWithCategory } from '../lib/supabase';

export default function Shop() {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [products, setProducts] = useState<ProductWithCategory[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const activeCategory = categories.find((c) => c.slug === categorySlug);
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState<SortOption>('featured');
  const selectedCategory = category || categorySlug || '';
  const [searchQuery, setSearchQuery] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const debouncedSearchQuery = useDebouncedValue(searchQuery, 250);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        if (categories.length === 0) {
          const cats = await fetchCategories();
          if (cancelled) return;
          setCategories(cats);
        }
        const prods = await fetchProducts(categorySlug);
        if (cancelled) return;
        setProducts(prods);
      } catch {
        if (!cancelled) setError('Unable to load products.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categorySlug]);

  const filteredProducts = useMemo(() => {
    const searchFiltered = filterProductsByQuery(products, debouncedSearchQuery);

    const priceFiltered = searchFiltered.filter((product) => {
      const min = Number(minPrice);
      const max = Number(maxPrice);

      if (minPrice && Number.isNaN(min)) return true;
      if (maxPrice && Number.isNaN(max)) return true;

      if (minPrice && product.price < min) return false;
      if (maxPrice && product.price > max) return false;
      return true;
    });

    const categoryFiltered = selectedCategory
      ? priceFiltered.filter((product) => product.category?.slug === selectedCategory)
      : priceFiltered;

    const result = [...categoryFiltered];

    result.sort((a, b) => {
      if (sort === 'featured') {
        return Number(b.is_featured) - Number(a.is_featured);
      }
      if (sort === 'low-high') return a.price - b.price;
      if (sort === 'high-low') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'newest') {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }
      return Number(b.is_featured) - Number(a.is_featured);
    });

    return result;
  }, [debouncedSearchQuery, maxPrice, minPrice, products, selectedCategory, sort]);

  const hasActiveSearch = debouncedSearchQuery.trim().length > 0;
  const hasActiveCategory = Boolean(selectedCategory);
  const hasActivePriceRange = Boolean(minPrice || maxPrice);

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    navigate(value ? `/shop/${value}` : '/shop');
  };

  const resetFilters = () => {
    setSearchQuery('');
    setMinPrice('');
    setMaxPrice('');
    setCategory('');
    setSort('featured');
    navigate('/shop');
  };

  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <div className="container-x">
        <nav className="flex items-center gap-1.5 text-xs text-ink-400 mb-8">
          <Link to="/" className="hover:text-accent-500 transition-colors">Home</Link>
          <ChevronRight size={13} />
          <Link to="/shop" className="hover:text-accent-500 transition-colors">Shop</Link>
          {activeCategory && (
            <>
              <ChevronRight size={13} />
              <span className="text-ink-700 dark:text-ink-200">{activeCategory.name}</span>
            </>
          )}
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h1 className="font-display text-4xl lg:text-5xl font-light text-ink-900 dark:text-ink-50">
              {activeCategory ? activeCategory.name : 'All Products'}
            </h1>
            <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">
              {loading ? 'Loading…' : `${filteredProducts.length} ${filteredProducts.length === 1 ? 'item' : 'items'}`}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products"
                className="w-full bg-transparent border border-ink-200 dark:border-ink-700 text-sm text-ink-900 dark:text-ink-50 pl-9 pr-3 py-2 focus:outline-none focus:border-accent-500"
              />
            </div>
            <div className="relative w-full sm:w-44">
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                aria-label="Filter by category"
                className="w-full appearance-none rounded-xl bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 text-ink-900 dark:text-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-4">
              <label className="text-xs text-ink-500 dark:text-ink-300">Sort</label>
              <select
                value={sort}
                aria-label="Sort products"
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="appearance-none rounded-xl bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 text-ink-900 dark:text-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent-500"
              >
                <option value="featured">Featured</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mb-8 rounded-[2rem] border border-ink-200 bg-white/80 p-4 shadow-sm dark:border-ink-800 dark:bg-ink-950/70 lg:hidden">
          <ProductFilters
            categories={categories}
            category={category}
            onCategoryChange={handleCategoryChange}
            minPrice={minPrice}
            maxPrice={maxPrice}
            onMinPriceChange={setMinPrice}
            onMaxPriceChange={setMaxPrice}
            sort={sort}
            onSortChange={setSort}
            onClearFilters={resetFilters}
            resultCount={filteredProducts.length}
          />
        </div>

        {(hasActiveSearch || hasActiveCategory || hasActivePriceRange) && (
          <div className="flex flex-wrap gap-2 mb-6">
            {hasActiveSearch && (
              <span className="inline-flex items-center rounded-full border border-ink-200 dark:border-ink-700 bg-white/70 dark:bg-ink-950/70 px-3 py-1 text-xs font-medium text-ink-700 dark:text-ink-200">
                Search: {debouncedSearchQuery}
              </span>
            )}
            {hasActiveCategory && (
              <span className="inline-flex items-center rounded-full border border-ink-200 dark:border-ink-700 bg-white/70 dark:bg-ink-950/70 px-3 py-1 text-xs font-medium text-ink-700 dark:text-ink-200">
                Category: {activeCategory?.name}
              </span>
            )}
            {hasActivePriceRange && (
              <span className="inline-flex items-center rounded-full border border-ink-200 dark:border-ink-700 bg-white/70 dark:bg-ink-950/70 px-3 py-1 text-xs font-medium text-ink-700 dark:text-ink-200">
                Price: {minPrice ? formatPrice(Number(minPrice)) : formatPrice(0)} - {maxPrice ? formatPrice(Number(maxPrice)) : 'Any'}
              </span>
            )}
          </div>
        )}

        <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
          <aside className="w-full lg:w-80 lg:shrink-0">
            <div className="hidden lg:block">
              <ProductFilters
                categories={categories}
                category={category}
                onCategoryChange={handleCategoryChange}
                minPrice={minPrice}
                maxPrice={maxPrice}
                onMinPriceChange={setMinPrice}
                onMaxPriceChange={setMaxPrice}
                sort={sort}
                onSortChange={setSort}
                onClearFilters={resetFilters}
                resultCount={filteredProducts.length}
              />
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            {loading ? (
              <div className="py-32 text-center text-ink-400">Loading products…</div>
            ) : error ? (
              <div className="py-32 text-center text-red-500">{error}</div>
            ) : filteredProducts.length === 0 ? (
              <div className="py-32 text-center text-ink-400">
                {hasActiveSearch ? 'No products found for that search.' : 'No products found.'}
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-col gap-3 rounded-[2rem] border border-ink-200 bg-white/80 p-4 shadow-sm dark:border-ink-800 dark:bg-ink-950/70 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-ink-600 dark:text-ink-300">
                    Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
                  </p>
                  {(hasActiveSearch || hasActiveCategory || hasActivePriceRange) && (
                    <div className="flex flex-wrap gap-2">
                      {hasActiveSearch && (
                        <span className="rounded-full border border-ink-200 bg-ink-50 px-3 py-1 text-xs font-medium text-ink-700 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-200">
                          Search: {debouncedSearchQuery}
                        </span>
                      )}
                      {hasActiveCategory && (
                        <span className="rounded-full border border-ink-200 bg-ink-50 px-3 py-1 text-xs font-medium text-ink-700 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-200">
                          Category: {activeCategory?.name || category || categorySlug}
                        </span>
                      )}
                      {hasActivePriceRange && (
                        <span className="rounded-full border border-ink-200 bg-ink-50 px-3 py-1 text-xs font-medium text-ink-700 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-200">
                          Price: {minPrice ? formatPrice(Number(minPrice)) : formatPrice(0)} - {maxPrice ? formatPrice(Number(maxPrice)) : 'Any'}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      highlightQuery={hasActiveSearch ? debouncedSearchQuery : ''}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
