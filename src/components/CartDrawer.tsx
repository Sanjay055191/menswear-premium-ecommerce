import { Link } from 'react-router-dom';
import { X, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/api';

export default function CartDrawer() {
  const { items, isOpen, close, updateQuantity, subtotal, count } = useCart();

  return (
    <>
      <div
        className={`fixed inset-0 z-[60] bg-ink-950/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={close}
      />
      <aside
        className={`fixed top-0 right-0 bottom-0 z-[70] w-full max-w-md bg-white dark:bg-ink-950 flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-ink-100 dark:border-ink-800">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} className="text-ink-700 dark:text-ink-200" />
            <h3 className="font-display text-lg text-ink-900 dark:text-ink-50">
              Your Bag ({count})
            </h3>
          </div>
          <button
            onClick={close}
            className="text-ink-500 hover:text-ink-900 dark:hover:text-ink-50 transition-colors"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8">
            <ShoppingBag size={40} className="text-ink-300 dark:text-ink-700" />
            <p className="text-ink-500 dark:text-ink-300 text-center">
              Your bag is empty.
            </p>
            <Link
              to="/shop"
              onClick={close}
              className="text-sm font-medium text-accent-500 hover:text-accent-600 transition-colors"
            >
              Start shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-5 space-y-5 no-scrollbar">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="w-20 h-24 object-cover bg-ink-100 dark:bg-ink-900"
                  />
                  <div className="flex-1">
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={close}
                      className="text-sm font-medium text-ink-900 dark:text-ink-50 hover:text-accent-500 transition-colors leading-snug"
                    >
                      {item.name}
                    </Link>
                    <div className="mt-1 space-y-1">
  <p className="text-sm text-ink-500 dark:text-ink-300">
    {formatPrice(item.price)}
  </p>

  {item.size && (
    <p className="text-xs text-ink-400 dark:text-ink-500">
      Size: <span className="font-medium">{item.size}</span>
    </p>
  )}
</div>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center border border-ink-200 dark:border-ink-700">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 text-ink-600 dark:text-ink-300 hover:text-accent-500"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="px-3 text-sm text-ink-900 dark:text-ink-50 min-w-[2ch] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 text-ink-600 dark:text-ink-300 hover:text-accent-500"
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <button
                        onClick={() => updateQuantity(item.id, 0)}
                        className="text-xs text-ink-400 hover:text-red-500 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-ink-900 dark:text-ink-50">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-ink-100 dark:border-ink-800 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-ink-500 dark:text-ink-300">Subtotal</span>
                <span className="text-lg font-semibold text-ink-900 dark:text-ink-50">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="text-xs text-ink-400">
                Shipping and taxes calculated at checkout.
              </p>
              <Link
              to="/checkout"
              onClick={close}
              className="w-full bg-ink-900 dark:bg-white text-white dark:text-ink-900 py-4 text-sm font-medium tracking-wide hover:bg-accent-500 hover:text-white dark:hover:text-white transition-colors inline-flex items-center justify-center gap-2">
              Checkout
              <ArrowRight size={16} />
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
