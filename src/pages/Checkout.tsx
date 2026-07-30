import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Landmark,
  ShieldCheck,
  Wallet2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice, createOrder } from '../lib/api';
import { useAuth } from '../context/AuthContext';

type PaymentMethod = 'card' | 'upi' | 'cod';

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
};

const initialFormState: FormState = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zip: '',
  country: 'India',
};

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [formData, setFormData] = useState<FormState>(initialFormState);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white px-4 py-16 text-ink-900 transition-colors duration-300 dark:bg-ink-950 dark:text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-ink-200 bg-ink-50 p-10 text-center shadow-sm dark:border-ink-800 dark:bg-ink-900/60">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold-100 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
            <ShieldCheck size={28} />
          </div>
          <h1 className="text-3xl font-semibold">Your bag is empty</h1>
          <p className="mt-3 text-ink-600 dark:text-ink-400">
            Add a signature piece from MensWear before completing checkout.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-ink-800 dark:bg-white dark:text-ink-900 dark:hover:bg-ink-100"
          >
            Browse Collection
            <ArrowLeft size={18} className="rotate-180" />
          </Link>
        </div>
      </div>
    );
  }

  const shipping = 100;
  const tax = subtotal * 0.18;
  const grandTotal = subtotal + shipping + tax;

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsPlacingOrder(true);

    window.setTimeout(async () => {
  if (!user) {
  alert('Please login to place an order.');
  setIsPlacingOrder(false);
  return;
}

try {
  const order = await createOrder({
    userId: user.id,
    totalAmount: grandTotal,
    shippingAddress: {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      zip: formData.zip,
      country: formData.country,
    },
    paymentMethod,
    items: items.map((item) => ({
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    })),
  });

  clear();
  navigate('/order-success', {
  state: {
    orderId: order.id,
  },
});
} catch (error) {
  console.error(error);
  alert('Failed to place order.');
} finally {
  setIsPlacingOrder(false);
}
}, 1500);
  };

  return (
    <div className="min-h-screen bg-white px-4 py-8 text-ink-900 transition-colors duration-300 dark:bg-ink-950 dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-gold-600 dark:text-gold-400">
              MensWear Checkout
            </p>
            <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">
              Complete your order
            </h1>
          </div>
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 rounded-full border border-ink-300 px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:border-gold-500 hover:text-gold-600 dark:border-ink-700 dark:text-ink-300 dark:hover:border-gold-400 dark:hover:text-gold-400"
          >
            <ArrowLeft size={16} />
            Back to Cart
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <form
            id="checkout-form"
            onSubmit={handleSubmit}
            className="space-y-6 rounded-3xl border border-ink-200 bg-ink-50 p-6 shadow-sm dark:border-ink-800 dark:bg-ink-900/60 sm:p-8"
          >
            <section className="rounded-2xl border border-ink-200 bg-white p-5 dark:border-ink-800 dark:bg-ink-950/70">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-full bg-gold-100 p-2 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Customer information</h2>
                  <p className="text-sm text-ink-600 dark:text-ink-400">
                    Your details stay secure with MensWear.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
                  Full Name
                  <input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                    placeholder="Aarav Sharma"
                  />
                </label>
                <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
                  Email
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                    placeholder="you@example.com"
                  />
                </label>
                <label className="text-sm font-medium text-ink-700 dark:text-ink-300 md:col-span-2">
                  Phone Number
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                    placeholder="+91 98765 43210"
                  />
                </label>
              </div>
            </section>

            <section className="rounded-2xl border border-ink-200 bg-white p-5 dark:border-ink-800 dark:bg-ink-950/70">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-full bg-gold-100 p-2 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
                  <Landmark size={18} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Shipping address</h2>
                  <p className="text-sm text-ink-600 dark:text-ink-400">
                    Premium delivery to your doorstep.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm font-medium text-ink-700 dark:text-ink-300 md:col-span-2">
                  Address
                  <input
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                    placeholder="12, Grand Avenue"
                  />
                </label>
                <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
                  City
                  <input
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                    placeholder="Mumbai"
                  />
                </label>
                <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
                  State
                  <input
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                    placeholder="Maharashtra"
                  />
                </label>
                <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
                  ZIP Code
                  <input
                    name="zip"
                    value={formData.zip}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                    placeholder="400001"
                  />
                </label>
                <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
                  Country
                  <input
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                    placeholder="India"
                  />
                </label>
              </div>
            </section>

            <section className="rounded-2xl border border-ink-200 bg-white p-5 dark:border-ink-800 dark:bg-ink-950/70">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-full bg-gold-100 p-2 text-gold-600 dark:bg-gold-500/10 dark:text-gold-400">
                  <CreditCard size={18} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Payment</h2>
                  <p className="text-sm text-ink-600 dark:text-ink-400">
                    Choose your preferred checkout method.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                {[
                  { value: 'card', label: 'Credit Card', icon: CreditCard },
                  { value: 'upi', label: 'UPI', icon: Wallet2 },
                  { value: 'cod', label: 'Cash On Delivery', icon: ShieldCheck },
                ].map((option) => {
                  const Icon = option.icon;
                  const isActive = paymentMethod === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setPaymentMethod(option.value as PaymentMethod)}
                      className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
                        isActive
                          ? 'border-gold-500 bg-gold-50 text-gold-700 dark:border-gold-400 dark:bg-gold-500/10 dark:text-gold-300'
                          : 'border-ink-200 text-ink-700 hover:border-gold-400 dark:border-ink-700 dark:text-ink-300'
                      }`}
                    >
                      <Icon size={16} />
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </section>
          </form>

          <aside className="rounded-3xl border border-ink-200 bg-ink-50 p-6 shadow-sm dark:border-ink-800 dark:bg-ink-900/60">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Order summary</h2>
              <span className="rounded-full bg-gold-100 px-3 py-1 text-sm font-medium text-gold-700 dark:bg-gold-500/10 dark:text-gold-300">
                {items.length} items
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 rounded-2xl border border-ink-200 bg-white p-3 dark:border-ink-800 dark:bg-ink-950/70">
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="h-16 w-16 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink-900 dark:text-white">
                      {item.name}
                    </p>
                    <p className="mt-1 text-sm text-ink-600 dark:text-ink-400">
                      Qty {item.quantity}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-gold-600 dark:text-gold-400">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-3 border-t border-ink-200 pt-6 dark:border-ink-800">
              <div className="flex items-center justify-between text-sm text-ink-600 dark:text-ink-400">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-ink-600 dark:text-ink-400">
                <span>Shipping</span>
                <span>{formatPrice(shipping)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-ink-600 dark:text-ink-400">
                <span>Tax (18%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-ink-200 pt-6 dark:border-ink-800">
              <span className="text-lg font-semibold text-ink-900 dark:text-white">
                Grand total
              </span>
              <span className="text-2xl font-semibold text-gold-600 dark:text-gold-400">
                {formatPrice(grandTotal)}
              </span>
            </div>

            <button
  type="submit"
  form="checkout-form"
  className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-ink-900 px-5 py-3 font-semibold text-white transition-colors hover:bg-ink-800 disabled:cursor-not-allowed disabled:bg-ink-700 dark:bg-white dark:text-ink-900 dark:hover:bg-ink-100"
  disabled={isPlacingOrder}
>
  {isPlacingOrder ? 'Placing order...' : 'Place Order'}
</button>

            <Link
              to="/shop"
              className="mt-3 flex w-full items-center justify-center rounded-full border border-ink-300 px-5 py-3 text-sm font-semibold text-ink-700 transition-colors hover:border-gold-500 hover:text-gold-600 dark:border-ink-700 dark:text-ink-300 dark:hover:border-gold-400 dark:hover:text-gold-400"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
