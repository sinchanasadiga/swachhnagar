import React from 'react';
import { CheckCircle2, Clock, CircleDot } from 'lucide-react';
import { IssueStatus } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface StatusBadgeProps {
  status: IssueStatus;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'sm',
}) => {
  const { t } = useLanguage();

  const config: Record<
    IssueStatus,
    { classes: string; icon: React.ReactNode }
  > = {
    Reported: {
      classes: 'bg-amber-50 text-amber-800 border-amber-200',
      icon: <CircleDot className="h-3.5 w-3.5 text-amber-600" />,
    },
    'In Progress': {
      classes: 'bg-sky-50 text-sky-800 border-sky-200',
      icon: <Clock className="h-3.5 w-3.5 text-sky-600" />,
    },
    Resolved: {
      classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      icon: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />,
    },
  };

  const current = config[status];
  const sizeClass =
    size === 'md' ? 'px-3 py-1 text-xs font-semibold' : 'px-2.5 py-0.5 text-xs font-medium';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${current.classes} ${sizeClass}`}
    >
      {current.icon}
      {t.statuses[status]}
    </span>
  );
};
