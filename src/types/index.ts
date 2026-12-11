export type UserRole = 'citizen' | 'admin';

export type IssueStatus = 'Reported' | 'In Progress' | 'Resolved';

export type IssueCategory =
  | 'Garbage Collection'
  | 'Road Damage'
  | 'Drainage Problems'
  | 'Water Supply'
  | 'Streetlights'
  | 'Public Sanitation'
  | 'Other Issues';

export type IssueSeverity = 'Low' | 'Medium' | 'High';

export type LanguageCode = 'en' | 'hi' | 'bn';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  ward: string;
  phone: string;
  joinedAt: string;
  department?: string;
}

export interface IssueLocation {
  address: string;
  ward: string;
  lat: number;
  lng: number;
}

export interface IssueComment {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  text: string;
  createdAt: string;
}

export interface StatusHistoryEntry {
  status: IssueStatus;
  note: string;
  updatedBy: string;
  timestamp: string;
}

export interface Issue {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  severity: IssueSeverity;
  status: IssueStatus;
  imageUrl?: string;
  location: IssueLocation;
  reporterId: string;
  reporterName: string;
  assignedDepartment: string;
  upvotes: number;
  upvotedBy: string[];
  comments: IssueComment[];
  statusHistory: StatusHistoryEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  description?: string;
}

export interface ActivityItem {
  id: string;
  issueId: string;
  issueTitle: string;
  type: 'created' | 'status_change' | 'comment' | 'upvote';
  message: string;
  timestamp: string;
}
