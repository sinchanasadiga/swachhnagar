import React from 'react';
import {
  Trash2,
  Construction,
  Waves,
  Droplets,
  Lightbulb,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import { IssueCategory } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface CategoryBadgeProps {
  category: IssueCategory;
}

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({ category }) => {
  const { t } = useLanguage();

  const iconMap: Record<IssueCategory, React.ReactNode> = {
    'Garbage Collection': <Trash2 className="h-3.5 w-3.5 text-emerald-700" />,
    'Road Damage': <Construction className="h-3.5 w-3.5 text-orange-600" />,
    'Drainage Problems': <Waves className="h-3.5 w-3.5 text-blue-600" />,
    'Water Supply': <Droplets className="h-3.5 w-3.5 text-cyan-600" />,
    Streetlights: <Lightbulb className="h-3.5 w-3.5 text-yellow-600" />,
    'Public Sanitation': <Sparkles className="h-3.5 w-3.5 text-teal-600" />,
    'Other Issues': <HelpCircle className="h-3.5 w-3.5 text-slate-600" />,
  };

  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
      {iconMap[category]}
      {t.categories[category]}
    </span>
  );
};
