import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowBigUp,
  ArrowRight,
  MapPin,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { useIssues } from '../context/IssueContext';
import { useLanguage } from '../context/LanguageContext';
import { ISSUE_CATEGORIES } from '../utils/formatters';
import { Issue, IssueCategory, IssueStatus } from '../types';
import { LeafletMap } from '../components/map/LeafletMap';
import { StatusBadge } from '../components/common/StatusBadge';
import { CategoryBadge } from '../components/common/CategoryBadge';
import { formatDate } from '../utils/formatters';

export const MapExplorerPage: React.FC = () => {
  const { issues } = useIssues();
  const { t } = useLanguage();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | IssueStatus>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | IssueCategory>('All');
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(
    issues[0] ?? null
  );

  const visibleIssues = useMemo(() => {
    const q = search.trim().toLowerCase();
    return issues.filter((issue) => {
      const matchesQ =
        !q ||
        issue.title.toLowerCase().includes(q) ||
        issue.location.address.toLowerCase().includes(q) ||
        issue.location.ward.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === 'All' || issue.status === statusFilter;
      const matchesCat =
        categoryFilter === 'All' || issue.category === categoryFilter;
      return matchesQ && matchesStatus && matchesCat;
    });
  }, [issues, search, statusFilter, categoryFilter]);

  const activeIssue =
    visibleIssues.find((i) => i.id === selectedIssue?.id) ??
    visibleIssues[0] ??
    null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Interactive Civic Issues Map
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Explore reported municipal complaints geographically across wards via OpenStreetMap.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-600" />
            Reported
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-600" />
            In Progress
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
            Resolved
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by street, ward, or issue..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>

        <select
          aria-label="Filter map by category"
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(e.target.value as 'All' | IssueCategory)
          }
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 focus:border-emerald-500 focus:bg-white focus:outline-none"
        >
          <option value="All">{t.common.allCategories}</option>
          {ISSUE_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {t.categories[cat]}
            </option>
          ))}
        </select>

        <div className="relative flex items-center">
          <SlidersHorizontal className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <select
            aria-label="Filter map by status"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'All' | IssueStatus)
            }
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-700 focus:border-emerald-500 focus:bg-white focus:outline-none"
          >
            <option value="All">{t.common.allStatuses}</option>
            <option value="Reported">Reported</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* Map + Details Drawer */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <LeafletMap
            issues={visibleIssues}
            selectedIssueId={activeIssue?.id ?? null}
            onSelectIssue={(issue) => setSelectedIssue(issue)}
            heightClass="h-[520px]"
          />
        </div>

        <div className="lg:col-span-4 flex flex-col gap-4">
          {/* Selected Issue Inspector */}
          {activeIssue ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[11px] font-bold text-white">
                  {activeIssue.id}
                </span>
                <StatusBadge status={activeIssue.status} />
              </div>

              {activeIssue.imageUrl && (
                <img
                  src={activeIssue.imageUrl}
                  alt={activeIssue.title}
                  className="mt-3 h-36 w-full rounded-xl object-cover"
                />
              )}

              <div className="mt-3">
                <CategoryBadge category={activeIssue.category} />
              </div>

              <h2 className="mt-2.5 font-display text-base font-bold text-slate-900">
                {activeIssue.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-3">
                {activeIssue.description}
              </p>

              <div className="mt-3 space-y-1 text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span className="truncate">{activeIssue.location.address}</span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span>{formatDate(activeIssue.createdAt)}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                    <ArrowBigUp className="h-4 w-4 text-emerald-600" />
                    {activeIssue.upvotes}
                  </span>
                </div>
              </div>

              <Link
                to={`/issues/${activeIssue.id}`}
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                Open Full Complaint
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              No markers match the active filters.
            </div>
          )}

          {/* Compact List of Matching Pins */}
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Pinned Complaints ({visibleIssues.length})
            </h3>
            <div className="mt-3 max-h-56 space-y-2 overflow-y-auto pr-1">
              {visibleIssues.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIssue(item)}
                  className={`w-full rounded-xl border p-2.5 text-left transition ${
                    activeIssue?.id === item.id
                      ? 'border-emerald-500 bg-emerald-50/70'
                      : 'border-slate-100 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-slate-500">
                      {item.id}
                    </span>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="mt-1 truncate text-xs font-semibold text-slate-900">
                    {item.title}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    {item.location.ward}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
