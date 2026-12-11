import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  Phone,
  PlusCircle,
  Save,
  User as UserIcon,
  Activity,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useIssues } from '../context/IssueContext';
import { useToast } from '../context/ToastContext';
import { StatCard } from '../components/common/StatCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { CategoryBadge } from '../components/common/CategoryBadge';
import { EmptyState } from '../components/common/EmptyState';
import { formatDate, formatRelativeTime } from '../utils/formatters';
import { IssueStatus } from '../types';

export const CitizenDashboardPage: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const { issues } = useIssues();
  const { addToast } = useToast();

  const [statusFilter, setStatusFilter] = useState<'All' | IssueStatus>('All');
  const [name, setName] = useState(user?.name || '');
  const [ward, setWard] = useState(user?.ward || '');
  const [phone, setPhone] = useState(user?.phone || '');

  const myIssues = useMemo(() => {
    if (!user) return [];
    return issues.filter((i) => i.reporterId === user.id);
  }, [issues, user]);

  const filteredIssues = useMemo(() => {
    if (statusFilter === 'All') return myIssues;
    return myIssues.filter((i) => i.status === statusFilter);
  }, [myIssues, statusFilter]);

  const counts = useMemo(() => {
    const resolved = myIssues.filter((i) => i.status === 'Resolved').length;
    const inProgress = myIssues.filter((i) => i.status === 'In Progress').length;
    const pending = myIssues.filter((i) => i.status === 'Reported').length;
    return {
      total: myIssues.length,
      resolved,
      pending: pending + inProgress,
      inProgress,
    };
  }, [myIssues]);

  const recentActivity = useMemo(() => {
    const items = myIssues.flatMap((issue) =>
      issue.statusHistory.map((h) => ({
        issueId: issue.id,
        title: issue.title,
        status: h.status,
        note: h.note,
        updatedBy: h.updatedBy,
        timestamp: h.timestamp,
      }))
    );
    return items
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
      .slice(0, 6);
  }, [myIssues]);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      addToast({
        type: 'error',
        title: 'Invalid name',
        description: 'Name must be at least 2 characters.',
      });
      return;
    }
    updateProfile({
      name: name.trim(),
      ward: ward.trim(),
      phone: phone.trim(),
    });
    addToast({
      type: 'success',
      title: 'Profile updated',
      description: 'Your citizen profile details have been saved.',
    });
  };

  if (!user) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Citizen Workspace
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Welcome, {user.name}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track your submitted complaints, view municipal updates, and manage your profile.
          </p>
        </div>
        <Link
          to="/report"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
        >
          <PlusCircle className="h-4 w-4" />
          Report New Issue
        </Link>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="My Total Complaints"
          value={counts.total}
          icon={<FileText className="h-5 w-5" />}
          accent="slate"
        />
        <StatCard
          label="Pending & Active"
          value={counts.pending}
          helper={`${counts.inProgress} currently in progress`}
          icon={<Clock className="h-5 w-5" />}
          accent="amber"
        />
        <StatCard
          label="Resolved Complaints"
          value={counts.resolved}
          icon={<CheckCircle2 className="h-5 w-5" />}
          accent="emerald"
        />
        <StatCard
          label="Assigned Ward"
          value={user.ward.split('–')[0].trim()}
          helper={user.ward}
          icon={<MapPin className="h-5 w-5" />}
          accent="sky"
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Complaint History */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Personal Complaint History
            </h2>
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1">
              {(['All', 'Reported', 'In Progress', 'Resolved'] as const).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      statusFilter === st
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {st}
                  </button>
                )
              )}
            </div>
          </div>

          {filteredIssues.length === 0 ? (
            <EmptyState
              title="No complaints in this view"
              description="You haven't reported any issues matching this filter yet."
              action={
                <Link
                  to="/report"
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white"
                >
                  Report an Issue
                </Link>
              }
            />
          ) : (
            <div className="space-y-3">
              {filteredIssues.map((issue) => (
                <div
                  key={issue.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-slate-500">
                        {issue.id}
                      </span>
                      <CategoryBadge category={issue.category} />
                      <StatusBadge status={issue.status} />
                    </div>
                    <Link
                      to={`/issues/${issue.id}`}
                      className="block truncate text-base font-bold text-slate-900 hover:text-emerald-700"
                    >
                      {issue.title}
                    </Link>
                    <p className="text-xs text-slate-500">
                      {issue.location.address} • Logged {formatDate(issue.createdAt)} •{' '}
                      {issue.upvotes} upvotes
                    </p>
                  </div>

                  <Link
                    to={`/issues/${issue.id}`}
                    className="shrink-0 rounded-xl border border-slate-200 px-3.5 py-2 text-center text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Track Status →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Sidebar: Recent Activity + Profile */}
        <div className="lg:col-span-4 space-y-6">
          {/* Recent Activity */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-emerald-600" />
              <h2 className="font-display text-base font-bold text-slate-900">
                Recent Activity
              </h2>
            </div>

            {recentActivity.length === 0 ? (
              <p className="mt-4 text-xs text-slate-500">
                Activity updates will appear here once you submit complaints.
              </p>
            ) : (
              <ul className="mt-4 space-y-4">
                {recentActivity.map((act, idx) => (
                  <li
                    key={`${act.issueId}-${idx}`}
                    className="border-l-2 border-emerald-200 pl-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={`/issues/${act.issueId}`}
                        className="text-xs font-bold text-emerald-700 hover:underline"
                      >
                        {act.issueId} • {act.status}
                      </Link>
                      <span className="text-[11px] text-slate-400">
                        {formatRelativeTime(act.timestamp)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-700 line-clamp-2">
                      {act.note}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Profile Editor */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 font-display text-base font-bold text-emerald-800">
                {user.name
                  .split(' ')
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  Citizen Profile
                </h2>
                <p className="text-xs text-slate-500">{user.email}</p>
              </div>
            </div>

            <form onSubmit={handleProfileSave} className="mt-5 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Full Name
                </label>
                <div className="relative mt-1">
                  <UserIcon className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Ward / Locality
                </label>
                <div className="relative mt-1">
                  <MapPin className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={ward}
                    onChange={(e) => setWard(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Phone Number
                </label>
                <div className="relative mt-1">
                  <Phone className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <Save className="h-3.5 w-3.5" />
                Save Profile
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
