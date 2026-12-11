import { IssueCategory } from '../types';

export const ISSUE_CATEGORIES: IssueCategory[] = [
  'Garbage Collection',
  'Road Damage',
  'Drainage Problems',
  'Water Supply',
  'Streetlights',
  'Public Sanitation',
  'Other Issues',
];

export const CATEGORY_DEPARTMENT_MAP: Record<IssueCategory, string> = {
  'Garbage Collection': 'Solid Waste Management Dept.',
  'Road Damage': 'Public Works & Roads Dept.',
  'Drainage Problems': 'Stormwater & Sewerage Dept.',
  'Water Supply': 'Municipal Water Board',
  Streetlights: 'Urban Electrical & Lighting',
  'Public Sanitation': 'Public Health & Sanitation',
  'Other Issues': 'General Municipal Cell',
};

export function createCivicIllustration(
  category: IssueCategory,
  subtitle: string
): string {
  const palette: Record<
    IssueCategory,
    { bg: string; accent: string; soft: string; badge: string }
  > = {
    'Garbage Collection': {
      bg: '#ecfdf5',
      accent: '#059669',
      soft: '#a7f3d0',
      badge: 'SOLID WASTE',
    },
    'Road Damage': {
      bg: '#fff7ed',
      accent: '#d97706',
      soft: '#fde68a',
      badge: 'ROAD WORKS',
    },
    'Drainage Problems': {
      bg: '#eff6ff',
      accent: '#2563eb',
      soft: '#bfdbfe',
      badge: 'DRAINAGE',
    },
    'Water Supply': {
      bg: '#ecfeff',
      accent: '#0891b2',
      soft: '#a5f3fc',
      badge: 'WATER SUPPLY',
    },
    Streetlights: {
      bg: '#fefce8',
      accent: '#ca8a04',
      soft: '#fef08a',
      badge: 'STREET LIGHTING',
    },
    'Public Sanitation': {
      bg: '#f0fdf4',
      accent: '#15803d',
      soft: '#bbf7d0',
      badge: 'SANITATION',
    },
    'Other Issues': {
      bg: '#f8fafc',
      accent: '#475569',
      soft: '#cbd5e1',
      badge: 'CIVIC REPORT',
    },
  };

  const theme = palette[category];
  const safeSub = subtitle.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
      <rect width="800" height="450" fill="${theme.bg}"/>
      <circle cx="690" cy="95" r="120" fill="${theme.soft}" opacity="0.55"/>
      <circle cx="110" cy="390" r="150" fill="${theme.soft}" opacity="0.45"/>
      <rect x="64" y="64" width="672" height="322" rx="22" fill="#ffffff" stroke="${theme.soft}" stroke-width="2"/>
      <rect x="96" y="102" width="164" height="32" rx="16" fill="${theme.bg}"/>
      <text x="178" y="123" font-family="Inter, Arial, sans-serif" font-size="13" font-weight="700" fill="${theme.accent}" text-anchor="middle">${theme.badge}</text>
      <path d="M110 285 L220 205 L315 262 L410 175 L520 285 Z" fill="${theme.soft}" opacity="0.7"/>
      <rect x="96" y="305" width="430" height="14" rx="7" fill="#e2e8f0"/>
      <rect x="96" y="330" width="290" height="10" rx="5" fill="#f1f5f9"/>
      <circle cx="625" cy="215" r="56" fill="${theme.bg}" stroke="${theme.accent}" stroke-width="3"/>
      <path d="M625 182 C606 182 592 196 592 214 C592 237 625 262 625 262 C625 262 658 237 658 214 C658 196 644 182 625 182 Z" fill="${theme.accent}" opacity="0.9"/>
      <circle cx="625" cy="213" r="11" fill="#ffffff"/>
      <text x="96" y="170" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="700" fill="#0f172a">${safeSub}</text>
      <text x="96" y="198" font-family="Inter, Arial, sans-serif" font-size="14" fill="#64748b">Geo-tagged Citizen Field Evidence</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatRelativeTime(iso: string): string {
  const d = new Date(iso);
  const diffMs = Date.now() - d.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(iso);
}
