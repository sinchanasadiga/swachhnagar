import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  ArrowBigUp,
  MessageSquare,
  ArrowRight,
} from 'lucide-react';
import { Issue } from '../../types';
import { formatDate } from '../../utils/formatters';
import { StatusBadge } from '../common/StatusBadge';
import { CategoryBadge } from '../common/CategoryBadge';
import { useAuth } from '../../context/AuthContext';
import { useIssues } from '../../context/IssueContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';

interface IssueCardProps {
  issue: Issue;
}

export const IssueCard: React.FC<IssueCardProps> = ({ issue }) => {
  const { user } = useAuth();
  const { toggleUpvote } = useIssues();
  const { addToast } = useToast();
  const { t } = useLanguage();

  const actorId = user?.id ?? 'guest-browser';
  const hasUpvoted = issue.upvotedBy.includes(actorId);

  const handleUpvote = (e: React.MouseEvent) => {
    e.preventDefault();
    const added = toggleUpvote(issue.id, actorId);
    addToast({
      type: added ? 'success' : 'info',
      title: added ? 'Upvoted complaint' : 'Upvote removed',
      description: issue.title,
    });
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link to={`/issues/${issue.id}`} className="relative block h-44 overflow-hidden bg-slate-100">
        {issue.imageUrl && (
          <img
            src={issue.imageUrl}
            alt={issue.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-md bg-slate-900/75 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur">
            {issue.id}
          </span>
        </div>
        <div className="absolute right-3 top-3">
          <StatusBadge status={issue.status} />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <CategoryBadge category={issue.category} />
          <span
            className={`text-[11px] font-semibold uppercase tracking-wide ${
              issue.severity === 'High'
                ? 'text-red-600'
                : issue.severity === 'Medium'
                ? 'text-amber-600'
                : 'text-slate-500'
            }`}
          >
            {issue.severity} Priority
          </span>
        </div>

        <Link
          to={`/issues/${issue.id}`}
          className="mt-3 block text-base font-bold text-slate-900 line-clamp-2 group-hover:text-emerald-700 transition-colors"
        >
          {issue.title}
        </Link>

        <p className="mt-2 text-sm text-slate-600 line-clamp-2 flex-1">
          {issue.description}
        </p>

        <div className="mt-4 space-y-1.5 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <span className="truncate">{issue.location.address}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span>{formatDate(issue.createdAt)}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleUpvote}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                hasUpvoted
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
              title={hasUpvoted ? t.common.upvoted : t.common.upvote}
            >
              <ArrowBigUp
                className={`h-4 w-4 ${hasUpvoted ? 'fill-emerald-600 text-emerald-600' : ''}`}
              />
              <span>{issue.upvotes}</span>
            </button>

            <Link
              to={`/issues/${issue.id}`}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-800"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>{issue.comments.length}</span>
            </Link>
          </div>

          <Link
            to={`/issues/${issue.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
          >
            {t.common.viewDetails}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};
