import { useState } from 'react';
import { Filter, SlidersHorizontal, X } from 'lucide-react';
import type { Category } from '../lib/supabase';

export type SortOption =
  | 'featured'
  | 'low-high'
  | 'high-low'
  | 'rating'
  | 'newest';

type ProductFiltersProps = {
  categories: Category[];
  category: string;
  onCategoryChange: (value: string) => void;
  minPrice: string;
  maxPrice: string;
  onMinPriceChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;
  sort: SortOption;
  onSortChange: (value: SortOption) => void;
  onClearFilters: () => void;
  resultCount: number;
};

export default function ProductFilters({
  categories,
  category,
  onCategoryChange,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  sort,
  onSortChange,
  onClearFilters,
  resultCount,
}: ProductFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const hasActiveFilters = Boolean(category || minPrice || maxPrice || sort !== 'featured');

  const controls = (
    <div className="space-y-4">
      <div className="rounded-[1.25rem] border border-ink-200/70 bg-ink-50/80 p-4 dark:border-ink-800 dark:bg-ink-900/60">
        <div className="flex items-center justify-between">
          <p className="text-[11px] uppercase tracking-[0.35em] text-gold-600 dark:text-gold-400">
            Results
          </p>
          <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-ink-700 shadow-sm dark:bg-ink-950 dark:text-ink-200">
            {resultCount}
          </span>
        </div>
        <p className="mt-2 text-sm text-ink-600 dark:text-ink-400">
          Showing {resultCount} {resultCount === 1 ? 'product' : 'products'}
        </p>
      </div>

      <div className="space-y-3">
        <label className="block text-xs font-semibold uppercase tracking-[0.25em] text-ink-500 dark:text-ink-400">
          Category
          <select
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
            className="mt-2 w-full rounded-2xl appearance-none border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-900 text-ink-900 dark:text-white px-3 py-2.5 outline-none transition focus:ring-2 focus:ring-accent-500"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </label>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <label className="block text-xs font-semibold uppercase tracking-[0.25em] text-ink-500 dark:text-ink-400">
            Min Price (₹)
            <input
              type="number"
              min="0"
              value={minPrice}
              onChange={(event) => onMinPriceChange(event.target.value)}
              placeholder="0"
              className="mt-2 w-full rounded-2xl border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-900 outline-none transition focus:border-accent-500 dark:border-ink-700 dark:bg-ink-950 dark:text-ink-50"
            />
          </label>

          <label className="block text-xs font-semibold uppercase tracking-[0.25em] text-ink-500 dark:text-ink-400">
            Max Price (₹)
            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(event) => onMaxPriceChange(event.target.value)}
              placeholder="5000"
              className="mt-2 w-full rounded-2xl border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-900 outline-none transition focus:border-accent-500 dark:border-ink-700 dark:bg-ink-950 dark:text-ink-50"
            />
          </label>
        </div>

        <label className="block text-xs font-semibold uppercase tracking-[0.25em] text-ink-500 dark:text-ink-400">
          Sort By
          <select
            value={sort}
            onChange={(event) => onSortChange(event.target.value as SortOption)}
            className="mt-2 w-full rounded-2xl appearance-none border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-900 text-ink-900 dark:text-white px-3 py-2.5 outline-none transition focus:ring-2 focus:ring-accent-500"
          >
            <option value="featured">Featured</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest</option>
          </select>
        </label>
      </div>

      <button
        type="button"
        onClick={onClearFilters}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink-200 px-4 py-2.5 text-sm font-semibold text-ink-700 transition-colors hover:border-accent-500 hover:text-accent-500 dark:border-ink-700 dark:text-ink-200"
      >
        <SlidersHorizontal size={16} />
        Clear Filters
      </button>

      {hasActiveFilters && (
        <p className="text-xs text-ink-500 dark:text-ink-400">
          Active filters are applied to the current collection.
        </p>
      )}
    </div>
  );

  return (
    <div className="rounded-[2rem] border border-ink-200 bg-white/80 p-4 shadow-sm backdrop-blur-sm dark:border-ink-800 dark:bg-ink-950/70 lg:sticky lg:top-28 lg:p-5">
      <div className="mb-4 flex items-center justify-between lg:mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.35em] text-gold-600 dark:text-gold-400">
            Filters
          </p>
          <h3 className="mt-1 text-lg font-semibold text-ink-900 dark:text-white">
            Refine the edit
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-ink-200 px-3 py-2 text-sm font-semibold text-ink-700 transition-colors hover:border-accent-500 hover:text-accent-500 dark:border-ink-700 dark:text-ink-200 lg:hidden"
        >
          <Filter size={16} />
          Filters
        </button>
      </div>

      <div className="hidden lg:block">{controls}</div>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-ink-950/70 px-4 py-6 backdrop-blur-sm lg:hidden">
          <div className="ml-auto flex h-full max-w-sm flex-col rounded-[2rem] border border-ink-200 bg-white p-4 shadow-xl dark:border-ink-800 dark:bg-ink-950">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.35em] text-gold-600 dark:text-gold-400">
                  Filters
                </p>
                <h3 className="mt-1 text-lg font-semibold text-ink-900 dark:text-white">
                  Refine the edit
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full border border-ink-200 p-2 text-ink-700 transition-colors hover:border-accent-500 hover:text-accent-500 dark:border-ink-700 dark:text-ink-200"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">{controls}</div>
          </div>
        </div>
      )}
    </div>
  );
}
