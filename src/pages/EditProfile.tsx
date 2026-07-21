import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Save, Sparkles, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import ProfileSidebar from '../components/ProfileSidebar';

type ProfileFormState = {
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  newsletter: boolean;
  darkMode: boolean;
};

const emptyForm = (email: string): ProfileFormState => ({
  fullName: '',
  email,
  phone: '',
  dob: '',
  gender: 'Prefer not to say',
  address: '',
  city: '',
  state: '',
  zip: '',
  country: 'India',
  newsletter: true,
  darkMode: false,
});

export default function EditProfile() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [formData, setFormData] = useState<ProfileFormState>(() => emptyForm(user?.email ?? ''));
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof ProfileFormState, string>>>({});

  useEffect(() => {
    if (!user) return;
    setFormData((previous) => ({
      ...previous,
      fullName: user.user_metadata?.full_name || previous.fullName || '',
      email: user.email || previous.email || '',
      phone: user.user_metadata?.phone || previous.phone || '',
      dob: user.user_metadata?.dob || previous.dob || '',
      gender: user.user_metadata?.gender || previous.gender || 'Prefer not to say',
      address: user.user_metadata?.address || previous.address || '',
      city: user.user_metadata?.city || previous.city || '',
      state: user.user_metadata?.state || previous.state || '',
      zip: user.user_metadata?.zip || previous.zip || '',
      country: user.user_metadata?.country || previous.country || 'India',
      newsletter: user.user_metadata?.newsletter ?? previous.newsletter,
      darkMode: theme === 'dark',
    }));
  }, [theme, user]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = event.target;
    const isCheckbox = type === 'checkbox';
    const nextValue = isCheckbox
      ? (event.target as HTMLInputElement).checked
      : value;

    setFormData((previous) => ({
      ...previous,
      [name]: nextValue,
    }));
  };

  const validate = () => {
    const nextErrors: Partial<Record<keyof ProfileFormState, string>> = {};

    if (!formData.fullName.trim()) nextErrors.fullName = 'Full name is required';
    if (!formData.phone.trim()) nextErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) nextErrors.address = 'Address is required';
    if (!formData.city.trim()) nextErrors.city = 'City is required';
    if (!formData.state.trim()) nextErrors.state = 'State is required';
    if (!formData.zip.trim()) nextErrors.zip = 'ZIP code is required';
    if (!formData.country.trim()) nextErrors.country = 'Country is required';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setIsSaving(true);
    setIsSaved(false);

    window.setTimeout(() => {
      setIsSaving(false);
      setIsSaved(true);
      if (formData.darkMode && theme !== 'dark') toggleTheme();
      if (!formData.darkMode && theme === 'dark') toggleTheme();
    }, 1000);
  };

  const summary = useMemo(() => {
    if (!user?.email) return 'Complete your profile';
    return `${user.email}`;
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white px-4 py-20 text-ink-900 transition-colors duration-300 dark:bg-ink-950 dark:text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-center rounded-[2rem] border border-ink-200 bg-ink-50 p-10 shadow-sm dark:border-ink-800 dark:bg-ink-900/60">
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 animate-spin rounded-full border-2 border-gold-500 border-t-transparent" />
            <p className="text-sm uppercase tracking-[0.35em] text-ink-500 dark:text-ink-400">
              Loading profile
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
            Sign in to edit your TrendWear profile.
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
              Edit profile
            </p>
            <h1 className="mt-2 text-3xl font-semibold">Personal details</h1>
            <p className="mt-2 text-sm text-ink-600 dark:text-ink-400">{summary}</p>
          </div>
          <Link
            to="/profile/dashboard"
            className="inline-flex items-center gap-2 rounded-full border border-ink-300 px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:border-gold-500 hover:text-gold-600 dark:border-ink-700 dark:text-ink-300 dark:hover:border-gold-400 dark:hover:text-gold-400"
          >
            <ArrowLeft size={16} />
            Back to dashboard
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <section className="rounded-[2rem] border border-ink-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 dark:border-ink-800 dark:bg-ink-950/70 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-full bg-gold-500/10 p-2 text-gold-600 dark:text-gold-400">
                <UserRound size={18} />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Personal information</h2>
                <p className="text-sm text-ink-600 dark:text-ink-400">
                  Keep your profile polished and up to date.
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
                  className="mt-2 w-full rounded-2xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                />
                {errors.fullName && <p className="mt-2 text-sm text-red-500">{errors.fullName}</p>}
              </label>

              <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
                Email
                <input
                  name="email"
                  value={formData.email}
                  readOnly
                  className="mt-2 w-full cursor-not-allowed rounded-2xl border border-ink-200 bg-ink-50 px-4 py-3 text-sm text-ink-500 dark:border-ink-800 dark:bg-ink-900/80 dark:text-ink-400"
                />
              </label>

              <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
                Phone Number
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-2xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                />
                {errors.phone && <p className="mt-2 text-sm text-red-500">{errors.phone}</p>}
              </label>

              <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
                Date of Birth
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-2xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                />
              </label>

              <label className="text-sm font-medium text-ink-700 dark:text-ink-300 md:col-span-2">
                Gender
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-2xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Non-binary</option>
                  <option>Prefer not to say</option>
                </select>
              </label>
            </div>
          </section>

          <section className="rounded-[2rem] border border-ink-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 dark:border-ink-800 dark:bg-ink-950/70 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-full bg-gold-500/10 p-2 text-gold-600 dark:text-gold-400">
                <Sparkles size={18} />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Address information</h2>
                <p className="text-sm text-ink-600 dark:text-ink-400">
                  Delivery preferences stay private and secure.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm font-medium text-ink-700 dark:text-ink-300 md:col-span-2">
                Address
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  className="mt-2 w-full rounded-2xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                />
                {errors.address && <p className="mt-2 text-sm text-red-500">{errors.address}</p>}
              </label>

              <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
                City
                <input
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-2xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                />
                {errors.city && <p className="mt-2 text-sm text-red-500">{errors.city}</p>}
              </label>

              <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
                State
                <input
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-2xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                />
                {errors.state && <p className="mt-2 text-sm text-red-500">{errors.state}</p>}
              </label>

              <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
                ZIP Code
                <input
                  name="zip"
                  value={formData.zip}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-2xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                />
                {errors.zip && <p className="mt-2 text-sm text-red-500">{errors.zip}</p>}
              </label>

              <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
                Country
                <input
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-2xl border border-ink-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500 dark:border-ink-700 dark:bg-ink-900"
                />
                {errors.country && <p className="mt-2 text-sm text-red-500">{errors.country}</p>}
              </label>
            </div>
          </section>

          <section className="min-w-0 rounded-[2rem] border border-ink-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 dark:border-ink-800 dark:bg-ink-950/70 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-full bg-gold-500/10 p-2 text-gold-600 dark:text-gold-400">
                <CheckCircle2 size={18} />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Account settings</h2>
                <p className="text-sm text-ink-600 dark:text-ink-400">
                  Fine-tune your preferences for a bespoke experience.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="flex items-center justify-between rounded-2xl border border-ink-200 bg-ink-50 px-4 py-4 dark:border-ink-800 dark:bg-ink-900/80">
                <div>
                  <p className="font-medium text-ink-900 dark:text-white">Newsletter subscription</p>
                  <p className="text-sm text-ink-600 dark:text-ink-400">Receive exclusive launches and offers.</p>
                </div>
                <input
                  type="checkbox"
                  name="newsletter"
                  checked={formData.newsletter}
                  onChange={handleChange}
                  className="h-5 w-5 rounded border-ink-300 text-gold-600 focus:ring-gold-500"
                />
              </label>

              <label className="flex items-center justify-between rounded-2xl border border-ink-200 bg-ink-50 px-4 py-4 dark:border-ink-800 dark:bg-ink-900/80">
                <div>
                  <p className="font-medium text-ink-900 dark:text-white">Dark mode preference</p>
                  <p className="text-sm text-ink-600 dark:text-ink-400">Use the richer dark interface by default.</p>
                </div>
                <input
                  type="checkbox"
                  name="darkMode"
                  checked={formData.darkMode}
                  onChange={handleChange}
                  className="h-5 w-5 rounded border-ink-300 text-gold-600 focus:ring-gold-500"
                />
              </label>
            </div>
          </section>

          {isSaved && (
            <div className="rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-800 dark:bg-green-500/10 dark:text-green-300">
              Your profile updates have been saved successfully.
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => navigate('/profile/dashboard')}
              className="rounded-full border border-ink-300 px-5 py-3 text-sm font-semibold text-ink-700 transition-colors hover:border-gold-500 hover:text-gold-600 dark:border-ink-700 dark:text-ink-300 dark:hover:border-gold-400 dark:hover:text-gold-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-800 disabled:cursor-not-allowed disabled:bg-ink-700 dark:bg-white dark:text-ink-900 dark:hover:bg-ink-100"
            >
              <Save size={16} />
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
