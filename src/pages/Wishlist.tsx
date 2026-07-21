import { Link } from 'react-router-dom';
import { ChevronLeft, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../lib/api';

export default function Wishlist() {
  const { items, remove, clear } = useWishlist();
  const { add } = useCart();

  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <div className="container-x">
        <div className="flex items-center gap-3 text-sm text-ink-500 dark:text-ink-300 mb-8">
          <Link to="/shop" className="hover:text-accent-500 transition-colors">
            <ChevronLeft size={16} />
            Back to Shop
          </Link>
          <span className="text-ink-400">|</span>
          <span className="font-semibold text-ink-900 dark:text-ink-50">My Wishlist</span>
        </div>

        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl lg:text-5xl font-light text-ink-900 dark:text-ink-50">
              Wishlist
            </h1>
            <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">
              {items.length > 0 ? `${items.length} item${items.length === 1 ? '' : 's'} saved` : 'Your wishlist is empty.'}
            </p>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clear}
              className="inline-flex items-center justify-center rounded border border-ink-200 dark:border-ink-700 px-4 py-2 text-sm text-ink-700 dark:text-ink-200 transition-colors hover:border-accent-500 hover:text-accent-500"
            >
              <Trash2 size={16} className="mr-2" />
              Clear Wishlist
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="rounded border border-ink-200 dark:border-ink-800 bg-white/70 dark:bg-ink-950/70 p-16 text-center">
            <p className="text-ink-700 dark:text-ink-100 text-lg mb-4">Your wishlist is empty.</p>
            <p className="text-sm text-ink-500 dark:text-ink-400 mb-6">
              Save your favorite products and access them later.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center rounded bg-accent-500 text-white px-4 py-3 text-sm font-medium hover:bg-accent-600 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row gap-4 rounded border border-ink-200 dark:border-ink-800 bg-white/80 dark:bg-ink-950/80 p-5"
              >
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-full sm:w-40 h-48 object-cover rounded"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <Link
                      to={`/product/${item.slug}`}
                      className="font-display text-xl text-ink-900 dark:text-ink-50 hover:text-accent-500 transition-colors"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-3 text-sm text-ink-500 dark:text-ink-400">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => add(item)}
                      className="inline-flex items-center justify-center rounded bg-ink-900 dark:bg-white text-white dark:text-ink-900 px-4 py-2 text-sm font-medium transition-colors hover:bg-accent-500 hover:text-white"
                    >
                      <ShoppingBag size={16} className="mr-2" />
                      Move to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(item.id)}
                      className="inline-flex items-center justify-center rounded border border-ink-200 dark:border-ink-700 px-4 py-2 text-sm text-ink-700 dark:text-ink-200 transition-colors hover:border-accent-500 hover:text-accent-500"
                    >
                      Remove from Wishlist
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
