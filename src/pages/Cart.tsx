import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/api';

export default function Cart() {
  const { items, subtotal, updateQuantity, remove } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-ink-950 py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
        <div className="max-w-3xl mx-auto">
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-ink-900 dark:text-white mb-4">
              Your shopping bag is empty
            </h1>
            <p className="text-ink-600 dark:text-ink-400 mb-8">
              Add some luxury fashion pieces to get started
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-3 bg-ink-900 dark:bg-white text-white dark:text-ink-900 font-semibold rounded-lg hover:bg-ink-800 dark:hover:bg-ink-100 transition-colors"
            >
              Continue Shopping
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const shipping = subtotal > 5000 ? 0 : 100;
  const tax = subtotal * 0.18;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen bg-white dark:bg-ink-950 py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-ink-900 dark:text-white mb-8">
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 bg-ink-50 dark:bg-ink-900/50 rounded-lg border border-ink-200 dark:border-ink-800 transition-colors"
                >
                  {/* Product Image */}
                  <Link to={`/product/${item.slug}`} className="flex-shrink-0">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg hover:opacity-80 transition-opacity"
                    />
                  </Link>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.slug}`}
                      className="block text-lg font-semibold text-ink-900 dark:text-white hover:text-gold-500 dark:hover:text-gold-400 transition-colors truncate"
                    >
                      {item.name}
                    </Link>
                    <p className="text-ink-600 dark:text-ink-400 mt-1">
                      {formatPrice(item.price)}
                    </p>
                    <p className="text-ink-600 dark:text-ink-400 mt-2">
                      Item total: <span className="font-semibold text-ink-900 dark:text-white">{formatPrice(item.price * item.quantity)}</span>
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 mt-4">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="p-1.5 rounded bg-white dark:bg-ink-800 border border-ink-300 dark:border-ink-700 hover:bg-ink-100 dark:hover:bg-ink-700 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={18} className="text-ink-900 dark:text-white" />
                      </button>
                      <span className="w-12 text-center font-semibold text-ink-900 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="p-1.5 rounded bg-white dark:bg-ink-800 border border-ink-300 dark:border-ink-700 hover:bg-ink-100 dark:hover:bg-ink-700 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={18} className="text-ink-900 dark:text-white" />
                      </button>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => remove(item.id)}
                    className="flex-shrink-0 p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 size={20} className="text-red-500" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 p-6 bg-ink-50 dark:bg-ink-900/50 rounded-lg border border-ink-200 dark:border-ink-800 transition-colors">
              <h2 className="text-2xl font-bold text-ink-900 dark:text-white mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-ink-200 dark:border-ink-700">
                <div className="flex justify-between text-ink-700 dark:text-ink-300">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-ink-700 dark:text-ink-300">
                  <span>Shipping</span>
                  <span>
                    {shipping === 0 ? (
                      <span className="text-green-600 dark:text-green-400 font-semibold">
                        Free
                      </span>
                    ) : (
                      formatPrice(shipping)
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-ink-700 dark:text-ink-300">
                  <span>Tax (18%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-8">
                <span className="text-xl font-bold text-ink-900 dark:text-white">
                  Total
                </span>
                <span className="text-2xl font-bold text-gold-500 dark:text-gold-400">
                  {formatPrice(total)}
                </span>
              </div>

              <div className="space-y-3">
                <Link
                  to="/checkout"
                  className="flex w-full py-3 px-4 bg-ink-900 dark:bg-white text-white dark:text-ink-900 font-semibold rounded-lg hover:bg-ink-800 dark:hover:bg-ink-100 transition-colors justify-center items-center gap-2"
                >
                  Proceed To Checkout
                  <ArrowRight size={20} />
                </Link>
                <Link
                  to="/shop"
                  className="block w-full py-3 px-4 border-2 border-ink-900 dark:border-white text-ink-900 dark:text-white font-semibold rounded-lg hover:bg-ink-50 dark:hover:bg-ink-900 transition-colors text-center"
                >
                  Continue Shopping
                </Link>
              </div>

              {subtotal > 5000 && (
                <div className="mt-4 p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
                  <p className="text-sm text-green-700 dark:text-green-400">
                    🎉 Free shipping on orders over ₹5,000!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
