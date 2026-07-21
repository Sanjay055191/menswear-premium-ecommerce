import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center container-x text-center pt-24">
      <p className="font-display text-7xl lg:text-8xl font-light text-ink-900 dark:text-ink-50">
        404
      </p>
      <p className="mt-4 text-ink-500 dark:text-ink-300">
        This page could not be found.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent-500 hover:text-accent-600 transition-colors"
      >
        Return home
      </Link>
    </div>
  );
}
