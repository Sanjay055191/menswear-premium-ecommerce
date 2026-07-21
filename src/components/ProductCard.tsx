import { Link } from 'react-router-dom';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import type { ProductWithCategory } from '../lib/supabase';
import { formatPrice } from '../lib/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

type Props = {
  product: ProductWithCategory;
  highlightQuery?: string;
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

export default function ProductCard({ product, highlightQuery = '' }: Props) {
  const { add } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const wishlisted = isWishlisted(product.id);
  const hasDiscount =
    product.compare_at_price && product.compare_at_price > product.price;
  const discountPct = hasDiscount
    ? Math.round(
        (1 - product.price / (product.compare_at_price as number)) * 100
      )
    : 0;

  return (
    <div className="group relative">
      <div className="relative aspect-[3/4] overflow-hidden bg-ink-100 dark:bg-ink-900">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-accent-500 text-white text-[10px] font-semibold tracking-wide uppercase px-2.5 py-1">
            -{discountPct}%
          </span>
        )}
        <button
          type="button"
          onClick={() =>
            toggle({
              id: product.id,
              name: product.name,
              slug: product.slug,
              price: product.price,
              image_url: product.image_url,
              category: product.category?.name,
            })
          }
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className={`absolute top-3 right-3 rounded-full p-2 transition-colors duration-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-accent-500 ${
            wishlisted
              ? 'bg-accent-500 text-white'
              : 'bg-white/90 text-ink-900 dark:bg-ink-950/90 dark:text-ink-50'
          }`}
        >
          <Heart size={16} className={wishlisted ? 'fill-white' : 'fill-none'} />
        </button>
      </div>

      <button
        onClick={() =>
          add({
            id: product.id,
            name: product.name,
            slug: product.slug,
            price: product.price,
            image_url: product.image_url,
          })
        }
        className="absolute bottom-[5.5rem] right-3 bg-ink-900 dark:bg-white text-white dark:text-ink-900 p-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-accent-500 hover:text-white"
        aria-label={`Add ${product.name} to cart`}
      >
        <ShoppingBag size={16} />
      </button>

      <div className="pt-4 pb-1">
        {product.category && (
          <p className="text-[11px] uppercase tracking-widest text-ink-400 mb-1">
            {product.category.name}
          </p>
        )}
        <Link
          to={`/product/${product.slug}`}
          className="font-display text-lg leading-snug text-ink-900 dark:text-ink-50 hover:text-accent-500 transition-colors"
        >
          <HighlightedText text={product.name} query={highlightQuery} />
        </Link>
        <div className="flex items-center gap-1.5 mt-1.5">
          <Star size={12} className="fill-accent-500 text-accent-500" />
          <span className="text-xs text-ink-500 dark:text-ink-300">
            {product.rating.toFixed(1)} ({product.review_count})
          </span>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-sm font-semibold text-ink-900 dark:text-ink-50">
            {formatPrice(product.price)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-ink-400 line-through">
              {formatPrice(product.compare_at_price as number)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
