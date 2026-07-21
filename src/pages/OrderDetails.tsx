import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, CreditCard, PackageCheck, ShoppingBag, Sparkles } from 'lucide-react';
import ProfileSidebar from '../components/ProfileSidebar';

type OrderStatus = 'Delivered' | 'Processing' | 'Shipped';

type OrderItem = {
  id: string;
  name: string;
  image_url: string;
  quantity: number;
  price: number;
  size?: string;
};

type OrderDetailsData = {
  id: string;
  date: string;
  status: OrderStatus;
  paymentMethod: string;
  customer: {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
};
  items: OrderItem[];
};



const formatPrice = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

const statusClasses: Record<OrderStatus, string> = {
  Delivered: 'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-300',
  Processing: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
  Shipped: 'bg-sky-100 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300',
};

export default function OrderDetails() {
  const { orderId } = useParams();
  const [order, setOrder] = useState<OrderDetailsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const timer = window.setTimeout(() => {
    const orders = JSON.parse(
      localStorage.getItem('trendwear-orders') || '[]'
    );

    const foundOrder = orders.find(
      (order: any) => order.id === orderId
    );

    setOrder(foundOrder || null);
    setLoading(false);
  }, 700);

  return () => window.clearTimeout(timer);
}, [orderId]);

  const subtotal = useMemo(
    () => order?.items.reduce((sum, item) => sum + item.price * item.quantity, 0) ?? 0,
    [order]
  );
  const shipping = subtotal > 0 ? 150 : 0;
  const tax = subtotal * 0.18;
  const grandTotal = subtotal + shipping + tax;

  if (loading) {
    return (
      <div className="min-h-screen bg-white px-4 py-20 text-ink-900 transition-colors duration-300 dark:bg-ink-950 dark:text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-center rounded-[2rem] border border-ink-200 bg-ink-50 p-10 shadow-sm dark:border-ink-800 dark:bg-ink-900/60">
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 animate-spin rounded-full border-2 border-gold-500 border-t-transparent" />
            <p className="text-sm uppercase tracking-[0.35em] text-ink-500 dark:text-ink-400">
              Loading details
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-white px-4 py-20 text-ink-900 transition-colors duration-300 dark:bg-ink-950 dark:text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-ink-200 bg-ink-50 p-10 text-center shadow-sm dark:border-ink-800 dark:bg-ink-900/60">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-500/10 text-gold-600 dark:text-gold-400">
            <PackageCheck size={28} />
          </div>
          <h1 className="mt-6 text-3xl font-semibold">Order not found</h1>
          <p className="mt-3 text-ink-600 dark:text-ink-400">
            The requested order could not be loaded. Return to your order history and try again.
          </p>
          <Link
            to="/profile/orders"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-ink-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-ink-800 dark:bg-white dark:text-ink-900 dark:hover:bg-ink-100"
          >
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white px-4 py-20 text-ink-900 transition-colors duration-300 dark:bg-ink-950 dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-none">
        <div className="flex flex-col gap-8 lg:flex-row">
          <ProfileSidebar />

          <main className="flex-1 min-w-0">
            <div className="space-y-6">
              <div className="min-w-0 flex flex-col gap-4 rounded-[2rem] border border-ink-200 bg-ink-50 p-6 shadow-sm dark:border-ink-800 dark:bg-ink-900/60 lg:flex-row lg:items-center lg:justify-between lg:p-8">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-gold-600 dark:text-gold-400">
                    Order details
                  </p>
                  <h1 className="mt-2 text-3xl font-semibold">{order.id}</h1>
                  <p className="mt-2 text-sm text-ink-600 dark:text-ink-400">Placed on {order.date}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`rounded-full px-3 py-1 text-sm font-medium ${statusClasses[order.status]}`}>
                    {order.status}
                  </span>
                  <Link
                    to="/profile/orders"
                    className="inline-flex items-center gap-2 rounded-full border border-ink-300 px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:border-gold-500 hover:text-gold-600 dark:border-ink-700 dark:text-ink-300 dark:hover:border-gold-400 dark:hover:text-gold-400"
                  >
                    <ArrowLeft size={16} />
                    Back to Orders
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.15fr_0.85fr]">
                <div className="space-y-6">
                  <section className="min-w-0 rounded-[2rem] border border-ink-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 dark:border-ink-800 dark:bg-ink-950/70 sm:p-8">
                    <div className="mb-6 flex items-center gap-3">
                      <div className="rounded-full bg-gold-500/10 p-2 text-gold-600 dark:text-gold-400">
                        <BadgeCheck size={18} />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold">Customer information</h2>
                        <p className="text-sm text-ink-600 dark:text-ink-400">Secure delivery details for your order.</p>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-2xl border border-ink-200 bg-ink-50 p-4 dark:border-ink-800 dark:bg-ink-900/80">
                        <p className="text-sm text-ink-500 dark:text-ink-400">Name</p>
                        <p className="mt-1 font-semibold text-ink-900 dark:text-white">{order.customer.fullName}</p>
                      </div>
                      <div className="rounded-2xl border border-ink-200 bg-ink-50 p-4 dark:border-ink-800 dark:bg-ink-900/80">
                        <p className="text-sm text-ink-500 dark:text-ink-400">Phone</p>
                        <p className="mt-1 font-semibold text-ink-900 dark:text-white">{order.customer.phone}</p>
                      </div>
                      <div className="rounded-2xl border border-ink-200 bg-ink-50 p-4 dark:border-ink-800 dark:bg-ink-900/80 md:col-span-2">
                        <p className="text-sm text-ink-500 dark:text-ink-400">Payment method</p>
                        <div className="mt-2 flex items-center gap-2 font-semibold text-ink-900 dark:text-white">
                          <CreditCard size={16} className="text-gold-600 dark:text-gold-400" />
                          {order.paymentMethod}
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="min-w-0 rounded-[2rem] border border-ink-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 dark:border-ink-800 dark:bg-ink-950/70 sm:p-8">
                    <div className="mb-6 flex items-center gap-3">
                      <div className="rounded-full bg-gold-500/10 p-2 text-gold-600 dark:text-gold-400">
                        <Sparkles size={18} />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold">Shipping address</h2>
                        <p className="text-sm text-ink-600 dark:text-ink-400">Delivered to your preferred address.</p>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-ink-200 bg-ink-50 p-4 dark:border-ink-800 dark:bg-ink-900/80">
                      <p className="text-sm text-ink-500 dark:text-ink-400">Address</p>
                      <p className="mt-2 font-medium text-ink-900 dark:text-white">
                        {order.customer.address}, {order.customer.city}, {order.customer.state}, {order.customer.zip}, {order.customer.country}
                      </p>
                    </div>
                  </section>

                  <section className="min-w-0 rounded-[2rem] border border-ink-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 dark:border-ink-800 dark:bg-ink-950/70 sm:p-8">
                    <div className="mb-6 flex items-center gap-3">
                      <div className="rounded-full bg-gold-500/10 p-2 text-gold-600 dark:text-gold-400">
                        <ShoppingBag size={18} />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold">Order items</h2>
                        <p className="text-sm text-ink-600 dark:text-ink-400">Your curated pieces for this order.</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex flex-col gap-4 rounded-2xl border border-ink-200 bg-ink-50 p-4 dark:border-ink-800 dark:bg-ink-900/80 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-center gap-4">
                            <img src={item.image_url} alt={item.name} className="h-16 w-16 rounded-2xl object-cover" />
                            <div>
                              <p className="font-semibold text-ink-900 dark:text-white">{item.name}</p>
                              <p className="mt-1 text-sm text-ink-600 dark:text-ink-400">Qty {item.quantity}</p>
                            </div>
                          </div>
                          <div className="text-sm font-semibold text-ink-900 dark:text-white">
                            {formatPrice(item.price * item.quantity)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                <aside className="min-w-0 rounded-[2rem] border border-ink-200 bg-ink-50 p-6 shadow-sm dark:border-ink-800 dark:bg-ink-900/60">
                  <h2 className="text-xl font-semibold">Order summary</h2>
                  <div className="mt-6 space-y-3 border-b border-ink-200 pb-6 dark:border-ink-800">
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
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-lg font-semibold text-ink-900 dark:text-white">Grand total</span>
                    <span className="text-2xl font-semibold text-gold-600 dark:text-gold-400">{formatPrice(grandTotal)}</span>
                  </div>

                  <div className="mt-8 space-y-3">
                    <Link
                      to="/shop"
                      className="flex w-full items-center justify-center rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-800 dark:bg-white dark:text-ink-900 dark:hover:bg-ink-100"
                    >
                      Continue Shopping
                    </Link>
                    <Link
                      to="/profile/orders"
                      className="flex w-full items-center justify-center rounded-full border border-ink-300 px-5 py-3 text-sm font-semibold text-ink-700 transition-colors hover:border-gold-500 hover:text-gold-600 dark:border-ink-700 dark:text-ink-300 dark:hover:border-gold-400 dark:hover:text-gold-400"
                    >
                      Back to Orders
                    </Link>
                  </div>
                </aside>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
