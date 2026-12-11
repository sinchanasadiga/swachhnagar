import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Camera,
  CheckCircle2,
  Crosshair,
  MapPin,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useIssues } from '../context/IssueContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';
import { ISSUE_CATEGORIES } from '../utils/formatters';
import { processImageUpload } from '../utils/imageUtils';
import { IssueCategory, IssueSeverity } from '../types';
import { LeafletMap } from '../components/map/LeafletMap';

const WARDS = [
  'Ward 04 – Central',
  'Ward 06 – Majestic',
  'Ward 08 – MG Road',
  'Ward 12 – Indiranagar',
  'Ward 15 – Koramangala',
  'Ward 18 – Jayanagar',
];

export const ReportIssuePage: React.FC = () => {
  const { user } = useAuth();
  const { createIssue } = useIssues();
  const { addToast } = useToast();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<IssueCategory>('Garbage Collection');
  const [severity, setSeverity] = useState<IssueSeverity>('Medium');
  const [address, setAddress] = useState('');
  const [ward, setWard] = useState(user?.ward || WARDS[3]);
  const [coords, setCoords] = useState<{ lat: number; lng: number }>({
    lat: 12.9716,
    lng: 77.5946,
  });
  const [imagePreview, setImagePreview] = useState<string>('');
  const [detectingGps, setDetectingGps] = useState(false);
  const [error, setError] = useState('');

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await processImageUpload(file);
      setImagePreview(dataUrl);
      addToast({
        type: 'success',
        title: 'Photo attached',
        description: `${file.name} ready for submission.`,
      });
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Image upload failed',
        description: err instanceof Error ? err.message : 'Invalid file',
      });
    }
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      addToast({
        type: 'warning',
        title: 'Geolocation unavailable',
        description: 'Click on the map or enter your address manually.',
      });
      return;
    }

    setDetectingGps(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = {
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
        };
        setCoords(next);
        if (!address.trim()) {
          setAddress(`GPS Pin (${next.lat}, ${next.lng})`);
        }
        setDetectingGps(false);
        addToast({
          type: 'success',
          title: 'Location detected',
          description: `Pinned at ${next.lat}, ${next.lng}`,
        });
      },
      () => {
        setDetectingGps(false);
        addToast({
          type: 'info',
          title: 'GPS permission declined',
          description: 'You can click directly on the map to pin the location.',
        });
      },
      { timeout: 6000 }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!user) {
      addToast({
        type: 'warning',
        title: 'Please sign in first',
        description: 'Sign in with a Citizen account to file a complaint.',
      });
      navigate('/login', { state: { from: '/report' } });
      return;
    }

    if (title.trim().length < 6) {
      setError('Please provide a descriptive issue title (at least 6 characters).');
      return;
    }
    if (description.trim().length < 15) {
      setError('Please describe the civic problem in detail (at least 15 characters).');
      return;
    }
    if (!address.trim()) {
      setError('Please enter a street address or landmark.');
      return;
    }

    const created = createIssue({
      title,
      description,
      category,
      severity,
      imageUrl: imagePreview || undefined,
      location: {
        address: address.trim(),
        ward,
        lat: coords.lat,
        lng: coords.lng,
      },
      reporter: user,
    });

    addToast({
      type: 'success',
      title: `Complaint ${created.id} submitted`,
      description: `Routed to ${created.assignedDepartment}.`,
    });

    navigate(`/issues/${created.id}`);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Report a Civic Issue
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Submit localized infrastructure or sanitation problems for municipal action.
          </p>
        </div>

        {!user && (
          <Link
            to="/login"
            state={{ from: '/report' }}
            className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100"
          >
            Sign in required to submit →
          </Link>
        )}
      </div>

      {error && (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Left Form Fields */}
        <div className="lg:col-span-7 space-y-5 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div>
            <label
              htmlFor="issue-title"
              className="block text-sm font-semibold text-slate-800"
            >
              Issue Title *
            </label>
            <input
              id="issue-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Uncollected garbage pile outside Market Gate"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="issue-category"
                className="block text-sm font-semibold text-slate-800"
              >
                Issue Category *
              </label>
              <select
                id="issue-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as IssueCategory)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              >
                {ISSUE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {t.categories[cat]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="issue-severity"
                className="block text-sm font-semibold text-slate-800"
              >
                Urgency Level
              </label>
              <select
                id="issue-severity"
                value={severity}
                onChange={(e) => setSeverity(e.target.value as IssueSeverity)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              >
                <option value="Low">Low — Minor inconvenience</option>
                <option value="Medium">Medium — Needs scheduled repair</option>
                <option value="High">High — Safety / health hazard</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="issue-description"
              className="block text-sm font-semibold text-slate-800"
            >
              Detailed Description *
            </label>
            <textarea
              id="issue-description"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe how long the issue has persisted, exact landmarks, and impact on residents or commuters..."
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          {/* Photo Upload & Preview */}
          <div>
            <label className="block text-sm font-semibold text-slate-800">
              Evidence Photo (Optional)
            </label>
            {imagePreview ? (
              <div className="mt-2 relative overflow-hidden rounded-2xl border border-slate-200">
                <img
                  src={imagePreview}
                  alt="Complaint preview"
                  className="h-52 w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setImagePreview('')}
                  className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg bg-slate-900/80 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            ) : (
              <label className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center transition hover:border-emerald-500 hover:bg-emerald-50/40">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm">
                  <UploadCloud className="h-5 w-5 text-emerald-600" />
                </div>
                <p className="mt-2.5 text-sm font-semibold text-slate-700">
                  Click to upload a photo
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  PNG, JPG or WEBP • Stored locally for demo preview
                </p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        {/* Right Location Picker */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-emerald-600" />
                <h2 className="font-display text-base font-bold text-slate-900">
                  Location Selection
                </h2>
              </div>
              <button
                type="button"
                onClick={handleDetectLocation}
                disabled={detectingGps}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-60"
              >
                <Crosshair className="h-3.5 w-3.5" />
                {detectingGps ? 'Detecting...' : 'Use GPS'}
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Click anywhere on the map below to reposition the complaint pin, or
              enter coordinates & address manually.
            </p>

            <LeafletMap
              pickerPosition={coords}
              onPickLocation={(picked) => setCoords(picked)}
              center={[coords.lat, coords.lng]}
              zoom={13}
              heightClass="h-56"
            />

            <div>
              <label
                htmlFor="issue-address"
                className="block text-xs font-semibold text-slate-700"
              >
                Street Address / Landmark *
              </label>
              <input
                id="issue-address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g., 12th Main Road, Near Metro Pillar 44"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="issue-ward"
                className="block text-xs font-semibold text-slate-700"
              >
                Municipal Ward
              </label>
              <select
                id="issue-ward"
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              >
                {WARDS.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-500">
                  Latitude
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={coords.lat}
                  onChange={(e) =>
                    setCoords((prev) => ({
                      ...prev,
                      lat: Number(e.target.value) || 0,
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-500">
                  Longitude
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={coords.lng}
                  onChange={(e) =>
                    setCoords((prev) => ({
                      ...prev,
                      lng: Number(e.target.value) || 0,
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-4 w-4" />
              {t.common.submit}
            </button>
            <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
              <Camera className="h-3.5 w-3.5" />
              Department routing is assigned automatically by category.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};
