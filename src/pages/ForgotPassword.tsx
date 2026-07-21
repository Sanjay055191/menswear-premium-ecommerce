import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      await resetPassword(email);
      setMessage('Password reset instructions have been sent to your email.');
    } catch (err) {
      setError((err as Error).message || 'Unable to send password reset email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <div className="container-x max-w-xl mx-auto">
        <div className="rounded-3xl border border-ink-200 dark:border-ink-800 bg-white/90 dark:bg-ink-950/80 p-8 shadow-xl">
          <h1 className="font-display text-4xl font-light text-ink-900 dark:text-ink-50 mb-4">Forgot Password</h1>
          <p className="text-sm text-ink-500 dark:text-ink-400 mb-6">
            Enter your email address, and we’ll send you instructions to reset your password.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-sm text-ink-500 dark:text-ink-400">
              Email address
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-2 w-full rounded-2xl border border-ink-200 dark:border-ink-700 bg-transparent px-4 py-3 text-sm text-ink-900 dark:text-ink-50 focus:outline-none focus:border-accent-500"
              />
            </label>

            {error && <p className="text-sm text-red-500">{error}</p>}
            {message && <p className="text-sm text-emerald-600">{message}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-ink-900 dark:bg-white text-white dark:text-ink-900 py-3 text-sm font-medium hover:bg-accent-500 hover:text-white transition-colors disabled:opacity-50"
            >
              {loading ? 'Sending…' : 'Send reset email'}
            </button>
          </form>

          <p className="mt-6 text-sm text-ink-500 dark:text-ink-400">
            Remembered your password?{' '}
            <Link to="/login" className="text-accent-500 hover:text-accent-400 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
