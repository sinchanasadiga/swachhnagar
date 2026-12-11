import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Leaf, Lock, Mail, ShieldCheck, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as { from?: string } | null)?.from;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both your email address and password.');
      return;
    }

    const res = login(email, password);
    if (!res.ok || !res.user) {
      setError(res.error || 'Login failed.');
      return;
    }

    addToast({
      type: 'success',
      title: `Welcome back, ${res.user.name}`,
      description: `Signed in as ${res.user.role}.`,
    });

    if (from) {
      navigate(from, { replace: true });
    } else {
      navigate(res.user.role === 'admin' ? '/admin' : '/dashboard', {
        replace: true,
      });
    }
  };

  const fillDemo = (role: 'citizen' | 'admin') => {
    setError('');
    if (role === 'citizen') {
      setEmail('citizen@swachhnagar.in');
      setPassword('password123');
    } else {
      setEmail('admin@swachhnagar.in');
      setPassword('admin123');
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-5xl items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid w-full gap-8 lg:grid-cols-12">
        {/* Form Card */}
        <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-slate-900">
                Sign in to Swachh Nagar
              </h1>
              <p className="text-xs text-slate-500">
                Access your Citizen or Municipal Administrator workspace
              </p>
            </div>
          </div>

          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-medium text-slate-700"
              >
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@swachhnagar.in"
                  className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Sign In
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            New to Swachh Nagar?{' '}
            <Link
              to="/register"
              className="font-semibold text-emerald-700 hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>

        {/* Demo Credentials Box */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-emerald-200 bg-emerald-50/60 p-7">
          <div>
            <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              Demo Credentials (localStorage)
            </span>
            <h2 className="mt-3 font-display text-lg font-bold text-slate-900">
              Explore Citizen & Admin Roles
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Authentication runs locally in your browser using demo accounts.
              Click either role below to auto-fill credentials.
            </p>

            <div className="mt-5 space-y-3">
              <div className="rounded-2xl border border-emerald-200/80 bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                    <UserIcon className="h-4 w-4 text-emerald-600" />
                    Citizen Account
                  </span>
                  <button
                    type="button"
                    onClick={() => fillDemo('citizen')}
                    className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                  >
                    Use Citizen
                  </button>
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  Email: <code className="font-semibold">citizen@swachhnagar.in</code>
                </p>
                <p className="text-xs text-slate-600">
                  Password: <code className="font-semibold">password123</code>
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-200/80 bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    Administrator Account
                  </span>
                  <button
                    type="button"
                    onClick={() => fillDemo('admin')}
                    className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                  >
                    Use Admin
                  </button>
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  Email: <code className="font-semibold">admin@swachhnagar.in</code>
                </p>
                <p className="text-xs text-slate-600">
                  Password: <code className="font-semibold">admin123</code>
                </p>
              </div>
            </div>
          </div>

          <p className="mt-6 text-[11px] text-slate-500">
            Note: No external auth server is connected in this frontend demo.
          </p>
        </div>
      </div>
    </div>
  );
};
