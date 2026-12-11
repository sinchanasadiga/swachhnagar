import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Issue, IssueStatus } from '../../types';

interface LeafletMapProps {
  issues?: Issue[];
  selectedIssueId?: string | null;
  onSelectIssue?: (issue: Issue) => void;
  pickerPosition?: { lat: number; lng: number } | null;
  onPickLocation?: (coords: { lat: number; lng: number }) => void;
  center?: [number, number];
  zoom?: number;
  heightClass?: string;
  autoOpenPopup?: boolean;
}

const STATUS_COLOR: Record<IssueStatus, string> = {
  Reported: '#d97706',
  'In Progress': '#0284c7',
  Resolved: '#059669',
};

function createPinIcon(color: string, isSelected = false) {
  const size = isSelected ? 36 : 30;
  const ring = isSelected
    ? `<circle cx="15" cy="14" r="13" fill="${color}" opacity="0.22"/>`
    : '';
  const html = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 30 34">
      ${ring}
      <path d="M15 2 C8.9 2 4 6.9 4 13 C4 20.8 15 32 15 32 C15 32 26 20.8 26 13 C26 6.9 21.1 2 15 2 Z" fill="${color}" stroke="#ffffff" stroke-width="2"/>
      <circle cx="15" cy="13" r="4.2" fill="#ffffff"/>
    </svg>
  `;
  return L.divIcon({
    className: 'custom-civic-marker',
    html,
    iconSize: [size, size],
    iconAnchor: [size / 2, size - 2],
    popupAnchor: [0, -size + 4],
  });
}

export const LeafletMap: React.FC<LeafletMapProps> = ({
  issues = [],
  selectedIssueId,
  onSelectIssue,
  pickerPosition,
  onPickLocation,
  center = [12.9716, 77.5946],
  zoom = 12,
  heightClass = 'h-[480px]',
  autoOpenPopup = true,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center,
      zoom,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = layerGroup;

    const resizeTimer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      window.clearTimeout(resizeTimer);
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  // Handle interactive click-to-pick mode
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !onPickLocation) return;

    const handleClick = (e: L.LeafletMouseEvent) => {
      onPickLocation({
        lat: Number(e.latlng.lat.toFixed(5)),
        lng: Number(e.latlng.lng.toFixed(5)),
      });
    };

    map.on('click', handleClick);
    return () => {
      map.off('click', handleClick);
    };
  }, [onPickLocation]);

  // Render markers whenever issues, selection, or pickerPosition changes
  useEffect(() => {
    const map = mapRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    if (pickerPosition) {
      const marker = L.marker([pickerPosition.lat, pickerPosition.lng], {
        icon: createPinIcon('#059669', true),
      });
      marker.addTo(layerGroup);
      map.panTo([pickerPosition.lat, pickerPosition.lng], { animate: true });
      return;
    }

    const bounds: L.LatLngTuple[] = [];

    issues.forEach((issue) => {
      const isSelected = issue.id === selectedIssueId;
      const color = STATUS_COLOR[issue.status];
      const marker = L.marker([issue.location.lat, issue.location.lng], {
        icon: createPinIcon(color, isSelected),
      });

      const safeTitle = issue.title
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      const safeAddress = issue.location.address
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      const popupContent = `
        <div style="font-family: Inter, sans-serif; padding: 12px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
            <span style="font-size:11px; font-weight:700; color:#475569;">${issue.id}</span>
            <span style="font-size:11px; font-weight:600; color:${color}; background:#f8fafc; border:1px solid #e2e8f0; border-radius:999px; padding:2px 8px;">${issue.status}</span>
          </div>
          <p style="font-size:13px; font-weight:700; color:#0f172a; margin:0 0 4px 0; line-height:1.35;">${safeTitle}</p>
          <p style="font-size:11px; color:#64748b; margin:0 0 8px 0;">${issue.category} • ${safeAddress}</p>
          <a href="/issues/${issue.id}" style="display:inline-block; font-size:12px; font-weight:600; color:#059669; text-decoration:none;">View full complaint →</a>
        </div>
      `;

      marker.bindPopup(popupContent);

      marker.on('click', () => {
        if (onSelectIssue) {
          onSelectIssue(issue);
        }
      });

      marker.addTo(layerGroup);
      bounds.push([issue.location.lat, issue.location.lng]);

      if (isSelected) {
        map.setView([issue.location.lat, issue.location.lng], Math.max(map.getZoom(), 14), {
          animate: true,
        });
        if (autoOpenPopup) {
          marker.openPopup();
        }
      }
    });

    if (bounds.length > 1 && !selectedIssueId) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 14 });
    } else if (bounds.length === 1 && !selectedIssueId) {
      map.setView(bounds[0], 14);
    }
  }, [issues, selectedIssueId, pickerPosition, onSelectIssue, autoOpenPopup]);

  return (
    <div
      ref={containerRef}
      className={`w-full rounded-2xl border border-slate-200 bg-slate-100 overflow-hidden ${heightClass}`}
    />
  );
};
