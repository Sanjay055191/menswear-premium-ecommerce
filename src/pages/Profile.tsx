import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <div className="container-x max-w-3xl mx-auto">
        <div className="rounded-3xl border border-ink-200 dark:border-ink-800 bg-white/90 dark:bg-ink-950/80 p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="font-display text-4xl font-light text-ink-900 dark:text-ink-50 mb-2">Profile</h1>
              <p className="text-sm text-ink-500 dark:text-ink-400">
                Manage your account details and view your login information.
              </p>
            </div>
            <Link
              to="/wishlist"
              className="inline-flex items-center justify-center rounded-2xl border border-ink-200 dark:border-ink-800 px-4 py-3 text-sm text-ink-700 dark:text-ink-200 hover:border-accent-500 hover:text-accent-500 transition-colors"
            >
              View Wishlist
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-ink-100 dark:bg-ink-900 p-5">
              <p className="text-xs uppercase tracking-widest text-ink-500 dark:text-ink-400 font-medium mb-2">Email</p>
              <p className="text-sm text-ink-900 dark:text-ink-50">{user?.email ?? 'Not available'}</p>
            </div>
            <div className="rounded-3xl bg-ink-100 dark:bg-ink-900 p-5">
              <p className="text-xs uppercase tracking-widest text-ink-500 dark:text-ink-400 font-medium mb-2">User ID</p>
              <p className="text-sm text-ink-900 dark:text-ink-50">{user?.id ?? 'Not available'}</p>
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-ink-200 dark:border-ink-800 bg-white/70 dark:bg-ink-950/70 p-6">
            <h2 className="text-xl font-semibold text-ink-900 dark:text-ink-50 mb-4">Account overview</h2>
            <p className="text-sm text-ink-600 dark:text-ink-300">
              Logged in users can access wishlist and profile pages. Your session will persist across page refreshes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
