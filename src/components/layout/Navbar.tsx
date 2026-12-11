import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Leaf,
  Menu,
  X,
  Globe,
  LogOut,
  User as UserIcon,
  ShieldCheck,
  PlusCircle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { LANGUAGE_OPTIONS } from '../../data/translations';
import { LanguageCode } from '../../types';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    addToast({
      type: 'info',
      title: 'Signed out',
      description: 'You have been logged out of Swachh Nagar.',
    });
    navigate('/');
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const next = e.target.value as LanguageCode;
    setLanguage(next);
    const label = LANGUAGE_OPTIONS.find((l) => l.code === next)?.label ?? next;
    addToast({
      type: 'info',
      title: `Language switched to ${label}`,
    });
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-emerald-50 text-emerald-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm transition-transform group-hover:scale-105">
            <Leaf className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-base font-bold tracking-tight text-slate-900">
              {t.brandName}
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-slate-500">
              {t.brandTagline}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1">
          <NavLink to="/" end className={navLinkClass}>
            {t.nav.home}
          </NavLink>
          <NavLink to="/issues" className={navLinkClass}>
            {t.nav.issues}
          </NavLink>
          <NavLink to="/map" className={navLinkClass}>
            {t.nav.map}
          </NavLink>
          <NavLink to="/analytics" className={navLinkClass}>
            {t.nav.analytics}
          </NavLink>
          {user?.role === 'citizen' && (
            <NavLink to="/dashboard" className={navLinkClass}>
              {t.nav.dashboard}
            </NavLink>
          )}
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={navLinkClass}>
              {t.nav.admin}
            </NavLink>
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Language switcher */}
          <div className="relative flex items-center">
            <Globe className="pointer-events-none absolute left-2.5 h-4 w-4 text-slate-400" />
            <select
              aria-label="Select interface language"
              value={language}
              onChange={handleLanguageChange}
              className="rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-2.5 text-xs font-medium text-slate-700 focus:border-emerald-500 focus:outline-none"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <Link
            to="/report"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            <PlusCircle className="h-4 w-4" />
            {t.nav.report}
          </Link>

          {user ? (
            <div className="flex items-center gap-2 pl-1 border-l border-slate-200">
              <Link
                to={user.role === 'admin' ? '/admin' : '/dashboard'}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                {user.role === 'admin' ? (
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                ) : (
                  <UserIcon className="h-4 w-4 text-emerald-600" />
                )}
                <span className="max-w-[110px] truncate">{user.name}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-red-600"
                title={t.nav.logout}
                aria-label={t.nav.logout}
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {t.nav.login}
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            to="/report"
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            Report
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col space-y-1">
            <NavLink
              to="/"
              end
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              {t.nav.home}
            </NavLink>
            <NavLink
              to="/issues"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              {t.nav.issues}
            </NavLink>
            <NavLink
              to="/map"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              {t.nav.map}
            </NavLink>
            <NavLink
              to="/analytics"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              {t.nav.analytics}
            </NavLink>
            <NavLink
              to="/report"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              {t.nav.report}
            </NavLink>
            {user?.role === 'citizen' && (
              <NavLink
                to="/dashboard"
                className={navLinkClass}
                onClick={() => setMobileOpen(false)}
              >
                {t.nav.dashboard}
              </NavLink>
            )}
            {user?.role === 'admin' && (
              <NavLink
                to="/admin"
                className={navLinkClass}
                onClick={() => setMobileOpen(false)}
              >
                {t.nav.admin}
              </NavLink>
            )}
          </div>

          <div className="mt-4 border-t border-slate-200 pt-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Language</span>
              <select
                value={language}
                onChange={handleLanguageChange}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {user ? (
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-500 capitalize">
                    {user.role} • {user.ward}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  {t.nav.logout}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-slate-200 py-2 text-center text-sm font-semibold text-slate-700"
                >
                  {t.nav.login}
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-emerald-600 py-2 text-center text-sm font-semibold text-white"
                >
                  {t.nav.register}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
