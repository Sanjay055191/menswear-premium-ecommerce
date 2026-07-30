import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight, UserRound } from 'lucide-react';

export default function OrderSuccess() {
  const { state } = useLocation();

const orderNumber = state?.orderId
  ? `TRD-${state.orderId.slice(0, 8).toUpperCase()}`
  : "N/A";

  return (
    <div className="min-h-screen bg-white px-4 py-16 text-ink-900 transition-colors duration-300 dark:bg-ink-950 dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center">
        <div className="w-full rounded-[2rem] border border-ink-200 bg-ink-50 p-8 shadow-sm dark:border-ink-800 dark:bg-ink-900/60 sm:p-10 lg:p-14">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400">
            <CheckCircle2 size={40} />
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-gold-600 dark:text-gold-400">
              MensWear
            </p>
            <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Order placed successfully
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-ink-600 dark:text-ink-400 sm:text-lg">
              Thank you for choosing MensWear. Your luxury essentials are being prepared for dispatch with care.
            </p>
          </div>

          <div className="mt-8 grid gap-4 rounded-3xl border border-ink-200 bg-white p-6 text-left dark:border-ink-800 dark:bg-ink-950/70 sm:grid-cols-2">
            <div>
              <p className="text-sm text-ink-500 dark:text-ink-400">Order number</p>
              <p className="mt-1 text-lg font-semibold">{orderNumber}</p>
            </div>
            <div>
              <p className="text-sm text-ink-500 dark:text-ink-400">Estimated delivery</p>
              <p className="mt-1 text-lg font-semibold">3–5 days</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-ink-800 dark:bg-white dark:text-ink-900 dark:hover:bg-ink-100"
            >
              Continue Shopping
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/profile"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-300 px-6 py-3 font-semibold text-ink-700 transition-colors hover:border-gold-500 hover:text-gold-600 dark:border-ink-700 dark:text-ink-300 dark:hover:border-gold-400 dark:hover:text-gold-400"
            >
              <UserRound size={18} />
              View Profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
