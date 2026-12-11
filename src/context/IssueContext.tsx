import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_ISSUES } from '../data/mockData';
import {
  Issue,
  IssueCategory,
  IssueLocation,
  IssueSeverity,
  IssueStatus,
  User,
} from '../types';
import {
  CATEGORY_DEPARTMENT_MAP,
  createCivicIllustration,
} from '../utils/formatters';

const ISSUES_STORAGE_KEY = 'swachh_nagar_issues';

interface CreateIssueInput {
  title: string;
  description: string;
  category: IssueCategory;
  severity: IssueSeverity;
  imageUrl?: string;
  location: IssueLocation;
  reporter: User;
}

interface IssueContextValue {
  issues: Issue[];
  isLoading: boolean;
  stats: {
    total: number;
    reported: number;
    inProgress: number;
    resolved: number;
    resolutionRate: number;
  };
  createIssue: (input: CreateIssueInput) => Issue;
  toggleUpvote: (issueId: string, actorId: string) => boolean;
  addComment: (issueId: string, text: string, author: User) => void;
  updateIssueStatus: (
    issueId: string,
    status: IssueStatus,
    note: string,
    adminName: string,
    assignedDepartment?: string
  ) => void;
  getIssueById: (id: string) => Issue | undefined;
  resetDemoData: () => void;
}

const IssueContext = createContext<IssueContextValue | undefined>(undefined);

function loadStoredIssues(): Issue[] {
  try {
    const raw = localStorage.getItem(ISSUES_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(ISSUES_STORAGE_KEY, JSON.stringify(INITIAL_ISSUES));
      return INITIAL_ISSUES;
    }
    const parsed = JSON.parse(raw) as Issue[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_ISSUES;
  } catch {
    return INITIAL_ISSUES;
  }
}

export const IssueProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [issues, setIssues] = useState<Issue[]>(loadStoredIssues);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 220);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(ISSUES_STORAGE_KEY, JSON.stringify(issues));
    } catch {
      // Ignore storage quota issues gracefully if large base64 photos accumulate
    }
  }, [issues]);

  const stats = useMemo(() => {
    const total = issues.length;
    const reported = issues.filter((i) => i.status === 'Reported').length;
    const inProgress = issues.filter((i) => i.status === 'In Progress').length;
    const resolved = issues.filter((i) => i.status === 'Resolved').length;
    const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0;
    return { total, reported, inProgress, resolved, resolutionRate };
  }, [issues]);

  const createIssue = (input: CreateIssueInput): Issue => {
    const now = new Date().toISOString();
    const nextNumber = 100 + issues.length + 1;
    const id = `SN-2026-${nextNumber}`;
    const department = CATEGORY_DEPARTMENT_MAP[input.category];

    const newIssue: Issue = {
      id,
      title: input.title.trim(),
      description: input.description.trim(),
      category: input.category,
      severity: input.severity,
      status: 'Reported',
      imageUrl:
        input.imageUrl ||
        createCivicIllustration(input.category, input.title.trim().slice(0, 32)),
      location: input.location,
      reporterId: input.reporter.id,
      reporterName: input.reporter.name,
      assignedDepartment: department,
      upvotes: 1,
      upvotedBy: [input.reporter.id],
      comments: [],
      statusHistory: [
        {
          status: 'Reported',
          note: 'Complaint registered by citizen via Swachh Nagar portal.',
          updatedBy: input.reporter.name,
          timestamp: now,
        },
      ],
      createdAt: now,
      updatedAt: now,
    };

    setIssues((prev) => [newIssue, ...prev]);
    return newIssue;
  };

  const toggleUpvote = (issueId: string, actorId: string): boolean => {
    let added = false;
    setIssues((prev) =>
      prev.map((issue) => {
        if (issue.id !== issueId) return issue;
        const alreadyUpvoted = issue.upvotedBy.includes(actorId);
        added = !alreadyUpvoted;
        return {
          ...issue,
          upvotes: alreadyUpvoted
            ? Math.max(0, issue.upvotes - 1)
            : issue.upvotes + 1,
          upvotedBy: alreadyUpvoted
            ? issue.upvotedBy.filter((id) => id !== actorId)
            : [...issue.upvotedBy, actorId],
        };
      })
    );
    return added;
  };

  const addComment = (issueId: string, text: string, author: User) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = new Date().toISOString();
    setIssues((prev) =>
      prev.map((issue) => {
        if (issue.id !== issueId) return issue;
        return {
          ...issue,
          updatedAt: now,
          comments: [
            ...issue.comments,
            {
              id: `cmt-${Date.now()}`,
              authorId: author.id,
              authorName: author.name,
              authorRole: author.role,
              text: trimmed,
              createdAt: now,
            },
          ],
        };
      })
    );
  };

  const updateIssueStatus = (
    issueId: string,
    status: IssueStatus,
    note: string,
    adminName: string,
    assignedDepartment?: string
  ) => {
    const now = new Date().toISOString();
    setIssues((prev) =>
      prev.map((issue) => {
        if (issue.id !== issueId) return issue;
        const remark =
          note.trim() || `Status updated to ${status} by municipal authority.`;
        return {
          ...issue,
          status,
          assignedDepartment: assignedDepartment || issue.assignedDepartment,
          updatedAt: now,
          statusHistory: [
            ...issue.statusHistory,
            {
              status,
              note: remark,
              updatedBy: adminName,
              timestamp: now,
            },
          ],
        };
      })
    );
  };

  const getIssueById = (id: string) => issues.find((issue) => issue.id === id);

  const resetDemoData = () => {
    localStorage.setItem(ISSUES_STORAGE_KEY, JSON.stringify(INITIAL_ISSUES));
    setIssues(INITIAL_ISSUES);
  };

  return (
    <IssueContext.Provider
      value={{
        issues,
        isLoading,
        stats,
        createIssue,
        toggleUpvote,
        addComment,
        updateIssueStatus,
        getIssueById,
        resetDemoData,
      }}
    >
      {children}
    </IssueContext.Provider>
  );
};

export function useIssues() {
  const ctx = useContext(IssueContext);
  if (!ctx) throw new Error('useIssues must be used within IssueProvider');
  return ctx;
}
