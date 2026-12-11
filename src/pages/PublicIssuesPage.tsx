import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Search, SlidersHorizontal, X } from 'lucide-react';
import { useIssues } from '../context/IssueContext';
import { useLanguage } from '../context/LanguageContext';
import { ISSUE_CATEGORIES } from '../utils/formatters';
import { IssueCategory, IssueStatus } from '../types';
import { IssueCard } from '../components/issues/IssueCard';
import { EmptyState } from '../components/common/EmptyState';
import { CardGridSkeleton } from '../components/common/LoadingSkeleton';

export const PublicIssuesPage: React.FC = () => {
  const { issues, isLoading } = useIssues();
  const { t } = useLanguage();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | IssueCategory>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | IssueStatus>('All');
  const [sortBy, setSortBy] = useState<'newest' | 'upvotes' | 'oldest'>('newest');

  const filteredIssues = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = issues.filter((issue) => {
      const matchesQuery =
        !query ||
        issue.title.toLowerCase().includes(query) ||
        issue.description.toLowerCase().includes(query) ||
        issue.location.address.toLowerCase().includes(query) ||
        issue.location.ward.toLowerCase().includes(query) ||
        issue.id.toLowerCase().includes(query);

      const matchesCategory =
        categoryFilter === 'All' || issue.category === categoryFilter;

      const matchesStatus =
        statusFilter === 'All' || issue.status === statusFilter;

      return matchesQuery && matchesCategory && matchesStatus;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'upvotes') return b.upvotes - a.upvotes;
      if (sortBy === 'oldest') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [issues, search, categoryFilter, statusFilter, sortBy]);

  const hasActiveFilters =
    search !== '' || categoryFilter !== 'All' || statusFilter !== 'All';

  const clearFilters = () => {
    setSearch('');
    setCategoryFilter('All');
    setStatusFilter('All');
    setSortBy('newest');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Public Civic Issues Feed
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Browse, search, and upvote neighborhood complaints reported across city wards.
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

      {/* Filters & Search */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.common.searchPlaceholder}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value as 'All' | IssueCategory)
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 focus:border-emerald-500 focus:bg-white focus:outline-none"
            >
              <option value="All">{t.common.allCategories}</option>
              {ISSUE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {t.categories[cat]}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'All' | IssueStatus)
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 focus:border-emerald-500 focus:bg-white focus:outline-none"
            >
              <option value="All">{t.common.allStatuses}</option>
              <option value="Reported">{t.statuses.Reported}</option>
              <option value="In Progress">{t.statuses['In Progress']}</option>
              <option value="Resolved">{t.statuses.Resolved}</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <div className="relative flex items-center">
              <SlidersHorizontal className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
              <select
                aria-label="Sort complaints"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'newest' | 'upvotes' | 'oldest')
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-700 focus:border-emerald-500 focus:bg-white focus:outline-none"
              >
                <option value="newest">Newest First</option>
                <option value="upvotes">Most Upvoted</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Showing <strong className="text-slate-800">{filteredIssues.length}</strong> of{' '}
            {issues.length} civic complaints
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-medium text-emerald-700 hover:bg-emerald-50"
            >
              <X className="h-3.5 w-3.5" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="mt-8">
        {isLoading ? (
          <CardGridSkeleton count={6} />
        ) : filteredIssues.length === 0 ? (
          <EmptyState
            title="No matching civic issues found"
            description="Try adjusting your search keywords or clearing the category/status filters."
            action={
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Reset Filters
              </button>
            }
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredIssues.map((issue) => (
              <IssueCard key={issue.id} issue={issue} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
