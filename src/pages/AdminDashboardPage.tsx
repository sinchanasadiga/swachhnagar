import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  Search,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useIssues } from '../context/IssueContext';
import { useToast } from '../context/ToastContext';
import { StatCard } from '../components/common/StatCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { CategoryBadge } from '../components/common/CategoryBadge';
import { ISSUE_CATEGORIES, CATEGORY_DEPARTMENT_MAP, formatDate } from '../utils/formatters';
import { Issue, IssueCategory, IssueStatus } from '../types';

export const AdminDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { issues, stats, updateIssueStatus } = useIssues();
  const { addToast } = useToast();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | IssueStatus>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | IssueCategory>('All');
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [nextStatus, setNextStatus] = useState<IssueStatus>('In Progress');
  const [adminNote, setAdminNote] = useState('');
  const [department, setDepartment] = useState('');

  const filteredIssues = useMemo(() => {
    const q = search.trim().toLowerCase();
    return issues.filter((issue) => {
      const matchesQ =
        !q ||
        issue.id.toLowerCase().includes(q) ||
        issue.title.toLowerCase().includes(q) ||
        issue.reporterName.toLowerCase().includes(q) ||
        issue.location.ward.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === 'All' || issue.status === statusFilter;
      const matchesCat =
        categoryFilter === 'All' || issue.category === categoryFilter;
      return matchesQ && matchesStatus && matchesCat;
    });
  }, [issues, search, statusFilter, categoryFilter]);

  const categoryBreakdown = useMemo(() => {
    return ISSUE_CATEGORIES.map((cat) => {
      const catIssues = issues.filter((i) => i.category === cat);
      return {
        category: cat,
        total: catIssues.length,
        resolved: catIssues.filter((i) => i.status === 'Resolved').length,
      };
    });
  }, [issues]);

  const recentComplaints = useMemo(() => issues.slice(0, 4), [issues]);

  const openManageModal = (issue: Issue) => {
    setSelectedIssue(issue);
    setNextStatus(issue.status);
    setDepartment(issue.assignedDepartment);
    setAdminNote('');
  };

  const handleStatusSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedIssue || !user) return;
    updateIssueStatus(
      selectedIssue.id,
      nextStatus,
      adminNote,
      user.name,
      department
    );
    addToast({
      type: 'success',
      title: `${selectedIssue.id} updated to ${nextStatus}`,
      description: 'Citizen timeline and analytics updated.',
    });
    setSelectedIssue(null);
  };

  const quickStatusChange = (issue: Issue, status: IssueStatus) => {
    if (!user) return;
    updateIssueStatus(
      issue.id,
      status,
      `Quick status update to ${status} via Municipal Admin Console.`,
      user.name
    );
    addToast({
      type: 'success',
      title: `${issue.id} marked ${status}`,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
            <ShieldCheck className="h-3.5 w-3.5" />
            Municipal Administrator Console
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Civic Grievance Operations
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Monitor incoming ward complaints, assign departments, and update resolution statuses.
          </p>
        </div>

        <Link
          to="/analytics"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50"
        >
          <BarChart3 className="h-4 w-4 text-emerald-600" />
          Open Full Analytics
        </Link>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Complaints"
          value={stats.total}
          icon={<FileText className="h-5 w-5" />}
          accent="slate"
        />
        <StatCard
          label="Pending (Reported)"
          value={stats.reported}
          helper="Needs triage & assignment"
          icon={<Clock className="h-5 w-5" />}
          accent="amber"
        />
        <StatCard
          label="In Progress"
          value={stats.inProgress}
          helper="Assigned to field crews"
          icon={<TrendingUp className="h-5 w-5" />}
          accent="sky"
        />
        <StatCard
          label="Resolved Complaints"
          value={stats.resolved}
          helper={`${stats.resolutionRate}% closure rate`}
          icon={<CheckCircle2 className="h-5 w-5" />}
          accent="emerald"
        />
      </div>

      {/* Category Breakdown + Recent Complaints */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-base font-bold text-slate-900">
            Category-Wise Workload
          </h2>
          <div className="mt-4 space-y-3">
            {categoryBreakdown.map((item) => {
              const pct =
                stats.total > 0 ? Math.round((item.total / stats.total) * 100) : 0;
              return (
                <div key={item.category}>
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-slate-700">{item.category}</span>
                    <span className="text-slate-500">
                      {item.resolved}/{item.total} resolved ({pct}% share)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-emerald-600"
                      style={{ width: `${Math.max(pct, item.total > 0 ? 6 : 0)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-base font-bold text-slate-900">
            Recent Incoming Complaints
          </h2>
          <div className="mt-4 space-y-3">
            {recentComplaints.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-slate-500">
                      {item.id}
                    </span>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="mt-1 truncate text-xs font-bold text-slate-900">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {item.location.ward} • {formatDate(item.createdAt)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openManageModal(item)}
                  className="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-50"
                >
                  Update
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Complaint Management Table */}
      <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="border-b border-slate-200 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Complaint Management Table
            </h2>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search ID, title, reporter..."
                  className="rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>

              <select
                aria-label="Filter table by category"
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value as 'All' | IssueCategory)
                }
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 focus:border-emerald-500 focus:outline-none"
              >
                <option value="All">All Categories</option>
                {ISSUE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter table by status"
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as 'All' | IssueStatus)
                }
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 focus:border-emerald-500 focus:outline-none"
              >
                <option value="All">All Statuses</option>
                <option value="Reported">Reported</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">ID & Complaint</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Ward & Reporter</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Quick Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredIssues.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-sm text-slate-500">
                    No complaints match your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredIssues.map((issue) => (
                  <tr key={issue.id} className="hover:bg-slate-50/80">
                    <td className="px-5 py-4 max-w-xs">
                      <p className="text-xs font-bold text-slate-500">{issue.id}</p>
                      <p className="mt-0.5 font-semibold text-slate-900 line-clamp-1">
                        {issue.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {issue.upvotes} upvotes • {formatDate(issue.createdAt)}
                      </p>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <CategoryBadge category={issue.category} />
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600">
                      <p className="font-medium text-slate-800">{issue.location.ward}</p>
                      <p>{issue.reporterName}</p>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <StatusBadge status={issue.status} />
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <select
                        aria-label={`Change status for ${issue.id}`}
                        value={issue.status}
                        onChange={(e) =>
                          quickStatusChange(issue, e.target.value as IssueStatus)
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-emerald-500 focus:outline-none"
                      >
                        <option value="Reported">Reported</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openManageModal(issue)}
                          className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                        >
                          Manage
                        </button>
                        <Link
                          to={`/issues/${issue.id}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manage Complaint Modal */}
      {selectedIssue && (
        <div className="fixed inset-0 !mt-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-emerald-700">
                  {selectedIssue.id} • {selectedIssue.category}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                  {selectedIssue.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIssue(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {selectedIssue.imageUrl && (
              <img
                src={selectedIssue.imageUrl}
                alt={selectedIssue.title}
                className="mt-4 h-36 w-full rounded-2xl object-cover border border-slate-200"
              />
            )}

            <p className="mt-3 text-xs text-slate-600 line-clamp-3">
              {selectedIssue.description}
            </p>

            <form onSubmit={handleStatusSave} className="mt-5 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Update Status
                  </label>
                  <select
                    value={nextStatus}
                    onChange={(e) => setNextStatus(e.target.value as IssueStatus)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="Reported">Reported</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Assigned Department
                  </label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  >
                    {Object.values(CATEGORY_DEPARTMENT_MAP).map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Official Resolution / Action Remark
                </label>
                <textarea
                  rows={3}
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  placeholder="Enter field inspection note, team dispatch ID, or resolution summary..."
                  className="mt-1 w-full rounded-xl border border-slate-300 p-3 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedIssue(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Save Status Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
