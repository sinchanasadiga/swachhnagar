import React from 'react';
import { Link } from 'react-router-dom';
import {
  Camera,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  Users,
} from 'lucide-react';
import { useIssues } from '../context/IssueContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { IssueCard } from '../components/issues/IssueCard';
import { StatCard } from '../components/common/StatCard';
import { CardGridSkeleton } from '../components/common/LoadingSkeleton';

export const LandingPage: React.FC = () => {
  const { issues, stats, isLoading } = useIssues();
  const { t } = useLanguage();
  const { user } = useAuth();

  const recentIssues = issues.slice(0, 3);

  const workflowSteps = [
    {
      step: '01',
      title: 'Capture & Pin Location',
      desc: 'Report garbage, potholes, drainage, water, or streetlight issues with photos and exact map coordinates.',
      icon: <Camera className="h-5 w-5 text-emerald-700" />,
    },
    {
      step: '02',
      title: 'Community Verification',
      desc: 'Neighbors upvote urgent problems and add ground-level comments so high-impact spots surface first.',
      icon: <Users className="h-5 w-5 text-emerald-700" />,
    },
    {
      step: '03',
      title: 'Department Routing & Tracking',
      desc: 'Municipal officers assign departments, post field remarks, and move tickets from Reported to Resolved.',
      icon: <ShieldCheck className="h-5 w-5 text-emerald-700" />,
    },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(circle at 85% 15%, rgba(16, 185, 129, 0.14), transparent 40%), radial-gradient(circle at 12% 85%, rgba(5, 150, 105, 0.08), transparent 35%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-800">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {t.hero.badge}
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
                {t.hero.title}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/report"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  {t.hero.ctaReport}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/issues"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  {t.hero.ctaExplore}
                </Link>
                {!user && (
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
                  >
                    {t.hero.ctaLogin}
                  </Link>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-emerald-600" />
                  OpenStreetMap Pinpointing
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-emerald-600" />
                  Transparent Status Timeline
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <TrendingUp className="h-4 w-4 text-emerald-600" />
                  Live Resolution Analytics
                </span>
              </div>
            </div>

            {/* Right summary panel */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                      City Snapshot
                    </p>
                    <h2 className="mt-0.5 text-lg font-bold text-slate-900">
                      Live Civic Resolution Index
                    </h2>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                    {stats.resolutionRate}% Resolved
                  </span>
                </div>

                <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                    style={{ width: `${stats.resolutionRate}%` }}
                  />
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-xs text-slate-500">{t.stats.totalReported}</p>
                    <p className="mt-1 text-2xl font-bold text-slate-900">
                      {stats.total}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                    <p className="text-xs text-emerald-800">{t.stats.resolved}</p>
                    <p className="mt-1 text-2xl font-bold text-emerald-700">
                      {stats.resolved}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-4">
                    <p className="text-xs text-sky-800">{t.stats.inProgress}</p>
                    <p className="mt-1 text-2xl font-bold text-sky-700">
                      {stats.inProgress}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
                    <p className="text-xs text-amber-800">{t.stats.pending}</p>
                    <p className="mt-1 text-2xl font-bold text-amber-700">
                      {stats.reported}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs">
                  <span className="text-slate-600">
                    Want to inspect hotspots geographically?
                  </span>
                  <Link
                    to="/map"
                    className="font-semibold text-emerald-700 hover:underline"
                  >
                    Open Map →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label={t.stats.totalReported}
            value={stats.total}
            helper="Active & archived civic reports"
            icon={<FileText className="h-5 w-5" />}
            accent="slate"
          />
          <StatCard
            label={t.stats.pending}
            value={stats.reported}
            helper="Awaiting municipal assignment"
            icon={<Clock className="h-5 w-5" />}
            accent="amber"
          />
          <StatCard
            label={t.stats.inProgress}
            value={stats.inProgress}
            helper="Field teams actively working"
            icon={<TrendingUp className="h-5 w-5" />}
            accent="sky"
          />
          <StatCard
            label={t.stats.resolved}
            value={stats.resolved}
            helper={`${stats.resolutionRate}% overall closure rate`}
            icon={<CheckCircle2 className="h-5 w-5" />}
            accent="emerald"
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Simple 3-Step Process
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {t.sections.howItWorks}
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {workflowSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 border border-emerald-100">
                  {item.icon}
                </div>
                <span className="font-display text-sm font-bold text-slate-300">
                  {item.step}
                </span>
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Civic Complaints */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Latest Reports
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              {t.sections.recentComplaints}
            </h2>
          </div>
          <Link
            to="/issues"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            {t.sections.viewAllIssues}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8">
          {isLoading ? (
            <CardGridSkeleton count={3} />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recentIssues.map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
