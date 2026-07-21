import { Link, useNavigate } from 'react-router-dom';
import {
  BadgeCheck,
  Heart,
  LogOut,
  Package,
  ShoppingBag,
  Sparkles,
  UserRound,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProfileSidebar from '../components/ProfileSidebar';

const quickActions = [
  {
    title: 'My Orders',
    description: 'Track deliveries and recent purchases',
    href: '/profile/orders',
    icon: Package,
  },
  {
    title: 'Wishlist',
    description: 'Review your saved luxury picks',
    href: '/wishlist',
    icon: Heart,
  },
  {
    title: 'Edit Profile',
    description: 'Update account details',
    href: '/profile/edit',
    icon: UserRound,
  },
] as const;

export default function ProfileDashboard() {
  const navigate = useNavigate();
  const { user, loading, logout } = useAuth();
  const { count: cartCount } = useCart();
  const { count: wishlistCount } = useWishlist();

  const initials = (user?.user_metadata?.full_name || user?.email || 'TW')
    .split(' ')
    .map((part: string) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch {
      navigate('/');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white px-4 py-20 text-ink-900 transition-colors duration-300 dark:bg-ink-950 dark:text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-center rounded-[2rem] border border-ink-200 bg-ink-50 p-10 shadow-sm dark:border-ink-800 dark:bg-ink-900/60">
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 animate-spin rounded-full border-2 border-gold-500 border-t-transparent" />
            <p className="text-sm uppercase tracking-[0.35em] text-ink-500 dark:text-ink-400">
              Loading dashboard
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-white px-4 py-20 text-ink-900 transition-colors duration-300 dark:bg-ink-950 dark:text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-ink-200 bg-ink-50 p-10 text-center shadow-sm dark:border-ink-800 dark:bg-ink-900/60">
          <h1 className="text-3xl font-semibold">Access restricted</h1>
          <p className="mt-3 text-ink-600 dark:text-ink-400">
            Sign in to view your TrendWear dashboard and personal preferences.
          </p>
          <Link
            to="/login"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-ink-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-ink-800 dark:bg-white dark:text-ink-900 dark:hover:bg-ink-100"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const stats = [
    { title: 'Total Orders', value: '03', icon: Package },
    { title: 'Wishlist Items', value: wishlistCount.toString(), icon: Heart },
    { title: 'Cart Items', value: cartCount.toString(), icon: ShoppingBag },
    { title: 'Account Status', value: 'Verified', icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-white px-4 py-20 text-ink-900 transition-colors duration-300 dark:bg-ink-950 dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-none">
        <div className="flex flex-col gap-8 lg:flex-row">
          <ProfileSidebar />

          <main className="flex-1 min-w-0">
            <div className="space-y-8">
              <section className="min-w-0 overflow-hidden rounded-[2rem] border border-ink-200 bg-ink-50 shadow-sm dark:border-ink-800 dark:bg-ink-900/60">
                <div className="grid grid-cols-1 gap-8 p-8 lg:grid-cols-2 lg:p-10">
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gold-500 to-amber-400 text-xl font-semibold text-ink-950 shadow-lg">
                {initials}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-3xl font-semibold">
                    {user.user_metadata?.full_name || user.email || 'TrendWear Member'}
                  </h1>
                  <span className="inline-flex items-center gap-1 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-sm font-medium text-gold-700 dark:text-gold-300">
                    <BadgeCheck size={14} />
                    Member
                  </span>
                </div>
                <p className="mt-2 text-ink-600 dark:text-ink-400">{user.email}</p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-2 text-sm text-ink-700 dark:border-ink-700 dark:bg-ink-950/70 dark:text-ink-300">
                  <Sparkles size={16} className="text-gold-500" />
                  Account status: Active & secure
                </div>
              </div>
            </div>

            <div className="min-w-0 rounded-[1.5rem] border border-ink-200 bg-white p-6 shadow-sm dark:border-ink-800 dark:bg-ink-950/70">
              <p className="text-sm uppercase tracking-[0.35em] text-ink-500 dark:text-ink-400">
                Welcome back
              </p>
              <p className="mt-3 text-lg font-medium text-ink-900 dark:text-white">
                Your private lounge for orders, saved styles, and account preferences.
              </p>
              <div className="mt-6 rounded-2xl border border-ink-200 bg-ink-50 p-4 text-sm text-ink-600 dark:border-ink-800 dark:bg-ink-900/80 dark:text-ink-400">
                {wishlistCount === 0 && cartCount === 0 ? (
                  <p>Start building your signature wardrobe with a few luxury essentials.</p>
                ) : (
                  <p>
                    You currently have {cartCount} item{cartCount === 1 ? '' : 's'} in your cart and {wishlistCount} saved item{wishlistCount === 1 ? '' : 's'} in your wishlist.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.title}
                className="min-w-0 rounded-[1.5rem] border border-ink-200 bg-white p-5 shadow-sm transition-transform duration-200 hover:-translate-y-1 dark:border-ink-800 dark:bg-ink-950/70"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-ink-600 dark:text-ink-400">{stat.title}</p>
                  <div className="rounded-full bg-gold-500/10 p-2 text-gold-600 dark:text-gold-400">
                    <Icon size={16} />
                  </div>
                </div>
                <p className="mt-6 text-3xl font-semibold text-ink-900 dark:text-white">{stat.value}</p>
              </div>
            );
          })}
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.title}
                to={action.href}
                className="group min-w-0 rounded-[1.5rem] border border-ink-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-gold-500 dark:border-ink-800 dark:bg-ink-950/70"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-100 text-ink-800 transition-colors group-hover:bg-gold-500/10 group-hover:text-gold-600 dark:bg-ink-900 dark:text-ink-200 dark:group-hover:bg-gold-500/10 dark:group-hover:text-gold-400">
                  <Icon size={18} />
                </div>
                <h2 className="mt-5 text-lg font-semibold text-ink-900 dark:text-white">
                  {action.title}
                </h2>
                <p className="mt-2 text-sm text-ink-600 dark:text-ink-400">
                  {action.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gold-600 transition-colors group-hover:gap-3 dark:text-gold-400">
                  Open
                  <ArrowRight size={16} />
                </div>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => {
              void handleLogout();
            }}
            className="group min-w-0 rounded-[1.5rem] border border-ink-200 bg-white p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-red-400 dark:border-ink-800 dark:bg-ink-950/70"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400">
              <LogOut size={18} />
            </div>
            <h2 className="mt-5 text-lg font-semibold text-ink-900 dark:text-white">Logout</h2>
            <p className="mt-2 text-sm text-ink-600 dark:text-ink-400">
              End your TrendWear session securely
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-red-600 transition-colors group-hover:gap-3 dark:text-red-400">
              Sign out
              <ArrowRight size={16} />
            </div>
          </button>
            </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
