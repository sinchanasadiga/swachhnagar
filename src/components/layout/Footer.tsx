import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, RotateCcw } from 'lucide-react';
import { useIssues } from '../../context/IssueContext';
import { useToast } from '../../context/ToastContext';

export const Footer: React.FC = () => {
  const { resetDemoData } = useIssues();
  const { addToast } = useToast();

  const handleReset = () => {
    resetDemoData();
    addToast({
      type: 'info',
      title: 'Demo dataset restored',
      description: 'Sample civic complaints have been reset to defaults.',
    });
  };

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <Leaf className="h-4 w-4" />
              </div>
              <span className="font-display text-base font-bold text-slate-900">
                Swachh Nagar
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm text-slate-600">
              A civic-tech issue reporting platform empowering residents and
              municipal departments to document, prioritize, and resolve
              neighborhood problems transparently.
            </p>
            <p className="mt-3 text-xs text-slate-400">
              Frontend demonstration mode using browser localStorage persistence
              and OpenStreetMap tiles.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Citizen Portal
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/issues" className="hover:text-emerald-700">
                  Public Issues Feed
                </Link>
              </li>
              <li>
                <Link to="/report" className="hover:text-emerald-700">
                  Report an Issue
                </Link>
              </li>
              <li>
                <Link to="/map" className="hover:text-emerald-700">
                  Interactive Issue Map
                </Link>
              </li>
              <li>
                <Link to="/analytics" className="hover:text-emerald-700">
                  Municipal Analytics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Accounts & Demo
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/login" className="hover:text-emerald-700">
                  Citizen / Admin Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-emerald-700">
                  Create Citizen Account
                </Link>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Sample Data
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Swachh Nagar Civic Platform.</p>
          <p>Built with React, TypeScript, Tailwind CSS, Leaflet & Recharts.</p>
        </div>
      </div>
    </footer>
  );
};
