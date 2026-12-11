import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowBigUp,
  Building2,
  Calendar,
  CheckCircle2,
  MapPin,
  MessageSquare,
  Send,
  ShieldCheck,
  User as UserIcon,
} from 'lucide-react';
import { useIssues } from '../context/IssueContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { CategoryBadge } from '../components/common/CategoryBadge';
import { LeafletMap } from '../components/map/LeafletMap';
import { formatDateTime, formatRelativeTime } from '../utils/formatters';
import { IssueStatus } from '../types';

const STATUS_STEPS: IssueStatus[] = ['Reported', 'In Progress', 'Resolved'];

export const IssueDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getIssueById, toggleUpvote, addComment } = useIssues();
  const { user } = useAuth();
  const { addToast } = useToast();

  const [commentText, setCommentText] = useState('');

  const issue = id ? getIssueById(id) : undefined;

  if (!issue) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          Complaint Not Found
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          The requested issue ID ({id}) could not be located.
        </p>
        <Link
          to="/issues"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Public Issues
        </Link>
      </div>
    );
  }

  const actorId = user?.id ?? 'guest-browser';
  const hasUpvoted = issue.upvotedBy.includes(actorId);
  const currentStepIdx = STATUS_STEPS.indexOf(issue.status);

  const handleUpvote = () => {
    const added = toggleUpvote(issue.id, actorId);
    addToast({
      type: added ? 'success' : 'info',
      title: added ? 'Upvoted issue' : 'Upvote removed',
    });
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      addToast({
        type: 'warning',
        title: 'Sign in required',
        description: 'Please log in to post a comment on this complaint.',
      });
      return;
    }
    if (!commentText.trim()) return;
    addComment(issue.id, commentText, user);
    setCommentText('');
    addToast({
      type: 'success',
      title: 'Comment posted',
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/issues"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all civic issues
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-12">
        {/* Main Column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            {issue.imageUrl && (
              <div className="h-64 sm:h-80 w-full bg-slate-100">
                <img
                  src={issue.imageUrl}
                  alt={issue.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                    {issue.id}
                  </span>
                  <CategoryBadge category={issue.category} />
                </div>
                <StatusBadge status={issue.status} size="md" />
              </div>

              <h1 className="mt-4 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                {issue.title}
              </h1>

              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-base">
                {issue.description}
              </p>

              <div className="mt-6 grid gap-3 rounded-2xl bg-slate-50 p-4 sm:grid-cols-2 text-xs text-slate-600">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-800">
                      {issue.location.address}
                    </p>
                    <p>{issue.location.ward}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Building2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-800">
                      {issue.assignedDepartment}
                    </p>
                    <p>Priority: {issue.severity}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <UserIcon className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>Reported by {issue.reporterName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>Logged {formatDateTime(issue.createdAt)}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={handleUpvote}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                    hasUpvoted
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <ArrowBigUp
                    className={`h-5 w-5 ${
                      hasUpvoted ? 'fill-emerald-600 text-emerald-600' : ''
                    }`}
                  />
                  <span>
                    {hasUpvoted ? 'Upvoted' : 'Upvote Priority'} ({issue.upvotes})
                  </span>
                </button>

                <span className="text-xs text-slate-500">
                  Last updated {formatRelativeTime(issue.updatedAt)}
                </span>
              </div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-emerald-600" />
              <h2 className="font-display text-lg font-bold text-slate-900">
                Citizen & Officer Discussion ({issue.comments.length})
              </h2>
            </div>

            <form onSubmit={handleCommentSubmit} className="mt-4">
              <textarea
                rows={3}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder={
                  user
                    ? 'Share an update, observation, or landmark detail...'
                    : 'Sign in to join the conversation on this issue...'
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
              <div className="mt-2.5 flex items-center justify-between">
                {!user ? (
                  <Link
                    to="/login"
                    className="text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    Log in to comment →
                  </Link>
                ) : (
                  <span className="text-xs text-slate-500">
                    Commenting as <strong>{user.name}</strong> ({user.role})
                  </span>
                )}
                <button
                  type="submit"
                  disabled={!commentText.trim()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  Post Comment
                </button>
              </div>
            </form>

            <div className="mt-6 space-y-4">
              {issue.comments.length === 0 ? (
                <p className="rounded-xl bg-slate-50 p-4 text-center text-xs text-slate-500">
                  No comments yet. Be the first resident to add context.
                </p>
              ) : (
                issue.comments.map((cmt) => (
                  <div
                    key={cmt.id}
                    className={`rounded-2xl border p-4 ${
                      cmt.authorRole === 'admin'
                        ? 'border-emerald-200 bg-emerald-50/50'
                        : 'border-slate-200 bg-slate-50/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900">
                          {cmt.authorName}
                        </span>
                        {cmt.authorRole === 'admin' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800">
                            <ShieldCheck className="h-3 w-3" />
                            Municipal Official
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-slate-400">
                        {formatDateTime(cmt.createdAt)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">{cmt.text}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Progress, Timeline & Location Map */}
        <div className="lg:col-span-4 space-y-6">
          {/* Status Progress */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-display text-base font-bold text-slate-900">
              Resolution Progress
            </h2>

            <div className="mt-5 flex items-center justify-between">
              {STATUS_STEPS.map((step, idx) => {
                const completed = idx <= currentStepIdx;
                return (
                  <div key={step} className="flex flex-1 flex-col items-center text-center">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold ${
                        completed
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-white text-slate-400'
                      }`}
                    >
                      {completed ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                    </div>
                    <span
                      className={`mt-1.5 text-[11px] font-semibold ${
                        completed ? 'text-emerald-800' : 'text-slate-400'
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Audit Timeline
              </h3>
              <ol className="space-y-4">
                {[...issue.statusHistory].reverse().map((entry, idx) => (
                  <li key={idx} className="relative pl-5 border-l-2 border-emerald-200">
                    <span className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-emerald-600" />
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        {entry.status}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {formatRelativeTime(entry.timestamp)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{entry.note}</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      By {entry.updatedBy}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Geo-Location Map */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-display text-base font-bold text-slate-900">
              Issue Location
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Coordinates: {issue.location.lat.toFixed(4)},{' '}
              {issue.location.lng.toFixed(4)}
            </p>
            <div className="mt-3">
              <LeafletMap
                issues={[issue]}
                selectedIssueId={issue.id}
                autoOpenPopup={false}
                center={[issue.location.lat, issue.location.lng]}
                zoom={15}
                heightClass="h-64"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
