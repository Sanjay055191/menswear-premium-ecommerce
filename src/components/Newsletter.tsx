import { useState } from 'react';
import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { subscribeNewsletter } from '../lib/api';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    try {
      await subscribeNewsletter(email);
      setStatus('success');
      setMessage('You are subscribed. Welcome to TrendWear.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('This email is already subscribed or could not be added.');
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-ink-900 dark:bg-ink-950">
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent-500/10 mb-6">
            <Mail size={22} className="text-accent-500" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-light text-white text-balance">
            Join the list
          </h2>
          <p className="mt-4 text-ink-200 leading-relaxed">
            Private previews, early access to new arrivals, and styling notes delivered occasionally. No noise.
          </p>

          {status === 'success' ? (
            <div className="mt-9 inline-flex items-center gap-2 text-accent-400">
              <CheckCircle2 size={20} />
              <span className="text-sm font-medium">{message}</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-9 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 bg-white/5 border border-white/15 text-white placeholder:text-ink-400 px-5 py-3.5 text-sm focus:outline-none focus:border-accent-500 transition-colors"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="group inline-flex items-center justify-center gap-2 bg-accent-500 text-white px-7 py-3.5 text-sm font-medium tracking-wide hover:bg-accent-600 transition-colors disabled:opacity-60"
              >
                {status === 'loading' ? 'Subscribing' : 'Subscribe'}
                {status !== 'loading' && (
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                )}
              </button>
            </form>
          )}

          {status === 'error' && (
            <p className="mt-4 text-sm text-red-400">{message}</p>
          )}
          <p className="mt-4 text-xs text-ink-400">
            By subscribing, you agree to our privacy policy.
          </p>
        </div>
      </div>
    </section>
  );
}
