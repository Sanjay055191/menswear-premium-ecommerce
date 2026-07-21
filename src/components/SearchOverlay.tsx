import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, Loader2 } from 'lucide-react';
import { fetchProducts, filterProductsByQuery, formatPrice } from '../lib/api';
import type { ProductWithCategory } from '../lib/supabase';
import { useDebouncedValue } from '../hooks/useDebouncedValue';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
  onQueryChange?: (value: string) => void;
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function HighlightedText({ text, query }: { text: string; query: string }) {
  const trimmed = query.trim();

  if (!trimmed) {
    return <>{text}</>;
  }

  const parts = text.split(new RegExp(`(${escapeRegExp(trimmed)})`, 'ig'));

  return (
    <>
      {parts.map((part, index) => {
        const isMatch = part.toLowerCase() === trimmed.toLowerCase();
        return isMatch ? (
          <mark
            key={`${part}-${index}`}
            className="rounded-sm bg-accent-500/15 px-0.5 text-ink-900 dark:text-ink-50"
          >
            {part}
          </mark>
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        );
      })}
    </>
  );
}

export default function SearchOverlay({
  isOpen,
  onClose,
  initialQuery = '',
  onQueryChange,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(initialQuery);
  const debouncedQuery = useDebouncedValue(query, 300);
  const [results, setResults] = useState<ProductWithCategory[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reset = useCallback(() => {
    setQuery('');
    setResults([]);
    setLoading(false);
    setError(null);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      reset();
      return;
    }
    setQuery(initialQuery);
    inputRef.current?.focus();
  }, [isOpen, initialQuery, reset]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    if (!trimmed) {
      setResults([]);
      setLoading(false);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    (async () => {
      try {
        const products = await fetchProducts();
        if (cancelled) return;
        const filtered = filterProductsByQuery(products, trimmed);
        if (cancelled) return;
        setResults(filtered);
      } catch (err) {
        if (cancelled) return;
        console.error('Search error:', err);
        setError('Unable to search. Please try again.');
        setResults([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  const hasQuery = query.trim().length > 0;
  const showEmpty = hasQuery && !loading && !error && results.length === 0;

  const handleResultClick = () => {
    onClose();
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    onQueryChange?.(value);
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-[60] bg-ink-950/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden={isOpen ? false : true}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search products"
        className={`fixed inset-x-0 top-0 z-[70] transition-all duration-300 ${
          isOpen
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="bg-white dark:bg-ink-950 border-b border-ink-200 dark:border-ink-800 shadow-xl">
          <div className="container-x py-4">
            <div className="flex items-center gap-3">
              <Search
                size={20}
                className="shrink-0 text-ink-400"
                aria-hidden
              />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search by name, category, brand, or description…"
                className="flex-1 bg-transparent text-ink-900 dark:text-ink-50 placeholder:text-ink-400 text-sm focus:outline-none"
                autoComplete="off"
                spellCheck={false}
              />
              <button
                onClick={onClose}
                className="shrink-0 text-ink-500 hover:text-ink-900 dark:hover:text-ink-50 transition-colors p-1"
                aria-label="Close search"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-ink-950 max-h-[calc(100vh-4.5rem)] overflow-y-auto no-scrollbar border-b border-ink-200 dark:border-ink-800 shadow-lg">
          <div className="container-x py-6">
            {!hasQuery && (
              <p className="text-sm text-ink-400 text-center py-8">
                Start typing to search products by name, category, brand, or description.
              </p>
            )}

            {loading && hasQuery && (
              <div className="flex items-center justify-center gap-2 py-12 text-ink-400">
                <Loader2 size={18} className="animate-spin" />
                <span className="text-sm">Searching…</span>
              </div>
            )}

            {error && (
              <p className="text-sm text-red-500 text-center py-12">{error}</p>
            )}

            {showEmpty && (
              <p className="text-sm text-ink-400 text-center py-12">
                No products found.
              </p>
            )}

            {!loading && !error && results.length > 0 && (
              <>
                <p className="text-xs uppercase tracking-widest text-ink-500 dark:text-ink-400 font-medium mb-5">
                  {results.length} {results.length === 1 ? 'result' : 'results'}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                  {results.map((product) => (
                    <li key={product.id}>
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={handleResultClick}
                        className="group flex gap-4 p-3 -mx-3 hover:bg-ink-50 dark:hover:bg-ink-900/50 transition-colors"
                      >
                        <div className="w-16 h-20 shrink-0 overflow-hidden bg-ink-100 dark:bg-ink-900">
                          <img
                            src={product.image_url}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          {product.category && (
                            <p className="text-[10px] uppercase tracking-widest text-ink-400 mb-0.5">
                              {product.category.name}
                            </p>
                          )}
                          <p className="font-display text-base text-ink-900 dark:text-ink-50 group-hover:text-accent-500 transition-colors truncate">
                            <HighlightedText text={product.name} query={query} />
                          </p>
                          {product.brand && (
                            <p className="text-xs text-ink-500 dark:text-ink-300 mt-0.5 truncate">
                              <HighlightedText text={product.brand} query={query} />
                            </p>
                          )}
                          <p className="text-sm font-semibold text-ink-700 dark:text-ink-200 mt-1.5">
                            {formatPrice(product.price)}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
