import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, Menu, X, Search, Moon, Sun, User, LogOut } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import SearchOverlay from './SearchOverlay';

const navLinks = [
  { label: 'New In', to: '/shop' },
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/#categories' },
  { label: 'About', to: '/about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { count, open } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { user, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  return (
    <>
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/85 dark:bg-ink-950/85 backdrop-blur-lg border-b border-ink-200/60 dark:border-ink-800/60 py-3'
            : 'bg-transparent border-b border-transparent py-5'
        }`}
      >
      <nav className="container-x flex items-center justify-between">
        <button
          className="lg:hidden text-ink-900 dark:text-ink-50"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Link
          to="/"
          className="font-display text-2xl font-semibold tracking-tight text-ink-900 dark:text-ink-50"
        >
          Trend<span className="text-accent-500">Wear</span>
        </Link>

        <div className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors hover:text-accent-500 ${
                  isActive && link.to.startsWith('/shop')
                    ? 'text-accent-500'
                    : 'text-ink-700 dark:text-ink-200'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={() => setSearchOpen(true)}
            className="text-ink-700 dark:text-ink-200 hover:text-accent-500 transition-colors"
            aria-label="Search"
          >
            <Search size={20} />
          </button>
          <button
            onClick={toggleTheme}
            className="text-ink-700 dark:text-ink-200 hover:text-accent-500 transition-colors"
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Link
            to="/wishlist"
            className="relative text-ink-700 dark:text-ink-200 hover:text-accent-500 transition-colors"
            aria-label="Open wishlist"
          >
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent-500 text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>
          <button
            onClick={open}
            className="relative text-ink-700 dark:text-ink-200 hover:text-accent-500 transition-colors"
            aria-label="Open cart"
          >
            <ShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent-500 text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
          {user ? (
            <div className="hidden sm:flex items-center gap-3 sm:gap-4">
              <Link
                to="/profile/dashboard"
                className="text-ink-700 dark:text-ink-200 hover:text-accent-500 transition-colors"
                aria-label="Open profile"
              >
                <User size={20} />
              </Link>
              <button
                onClick={() => void logout()}
                className="text-ink-700 dark:text-ink-200 hover:text-accent-500 transition-colors"
                aria-label="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-sm font-medium text-ink-700 dark:text-ink-200 hover:text-accent-500 transition-colors"
            >
              Login
            </Link>
          )}
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden bg-white dark:bg-ink-950 border-t border-ink-200 dark:border-ink-800 animate-fade-in">
          <div className="container-x py-5 flex flex-col gap-1">
            <button
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              className="py-3 text-base font-medium text-ink-800 dark:text-ink-100 border-b border-ink-100 dark:border-ink-900 flex items-center gap-2"
            >
              <Search size={18} />
              Search
            </button>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="py-3 text-base font-medium text-ink-800 dark:text-ink-100 border-b border-ink-100 dark:border-ink-900 last:border-0"
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <div className="flex flex-col gap-2 pt-4">
                <Link
                  to="/profile/dashboard"
                  className="py-3 text-base font-medium text-ink-800 dark:text-ink-100 border-b border-ink-100 dark:border-ink-900"
                >
                  Profile
                </Link>
                <button
                  onClick={() => {
                    void logout();
                    setMobileOpen(false);
                  }}
                  className="py-3 text-left text-base font-medium text-ink-800 dark:text-ink-100"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="py-3 text-base font-medium text-ink-800 dark:text-ink-100"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
      </header>
    </>
  );
}



