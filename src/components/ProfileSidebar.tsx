import { NavLink, useNavigate } from 'react-router-dom';
import { Heart, LayoutDashboard, LogOut, Package, UserCog } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = [
  {
    title: 'Dashboard',
    to: '/profile/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Orders',
    to: '/profile/orders',
    icon: Package,
  },
  {
    title: 'Wishlist',
    to: '/wishlist',
    icon: Heart,
  },
  {
    title: 'Edit Profile',
    to: '/profile/edit',
    icon: UserCog,
  },
] as const;

export default function ProfileSidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      // Ignore and redirect to login for a graceful sign-out experience.
    } finally {
      navigate('/login');
    }
  };

  return (
    <aside className="w-full max-w-none flex-shrink-0 rounded-[2rem] border border-ink-200 bg-ink-50/90 p-4 shadow-sm backdrop-blur-sm transition-all duration-300 dark:border-ink-800 dark:bg-ink-900/70 lg:w-[280px] lg:max-w-[280px] lg:self-start lg:p-5">
      <div className="mb-4 rounded-[1.25rem] border border-ink-200 bg-white/80 p-4 shadow-sm dark:border-ink-800 dark:bg-ink-950/70">
        <p className="text-xs uppercase tracking-[0.35em] text-gold-600 dark:text-gold-400">
          Account
        </p>
        <h2 className="mt-2 text-lg font-semibold text-ink-900 dark:text-white">
          Profile Navigation
        </h2>
        <p className="mt-2 text-sm text-ink-600 dark:text-ink-400">
          Manage your wardrobe, orders, and details from one elegant lounge.
        </p>
      </div>

      <nav className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.title}
              to={item.to}
              className={({ isActive }) =>
                `flex min-w-[140px] items-center gap-3 rounded-[1rem] px-4 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-500/10 lg:min-w-0 ${
                  isActive
                    ? 'bg-accent-500 text-white shadow-lg shadow-accent-500/20'
                    : 'text-ink-700 hover:text-accent-500 dark:text-ink-200 dark:hover:text-accent-400'
                }`
              }
            >
              <Icon size={18} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}

        <button
          type="button"
          onClick={() => {
            void handleLogout();
          }}
          className="flex min-w-[140px] items-center gap-3 rounded-[1rem] px-4 py-3 text-sm font-medium text-ink-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-500/10 hover:text-red-600 dark:text-ink-200 dark:hover:bg-red-500/10 dark:hover:text-red-400 lg:min-w-0"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </nav>
    </aside>
  );
}
